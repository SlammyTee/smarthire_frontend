"use client";

import { useEffect, useState } from "react";
import apiService from "@/app/services/apiService";
import { toast } from "sonner";

import {
  FaArrowUp,
  FaBriefcase,
  FaClipboardList,
  FaLock,
  FaPlus,
  FaUsers,
  FaInbox,
} from "react-icons/fa";

type DashboardTabProps = {
  stats: {
    title: string;
    value: number | string;
    icon: React.ReactNode;
  }[];

  jobs: {
    id: string | number;
    title: string;
    applicants_count: number;
    description: string;
    skills: string[];
    requirements: string[];
    created_at: string;
    applicants: {
      id: string | number;
      name: string;
      job_title: string;
      score?: number;
    }[];
  }[];

  jobCount: number | string;

  onViewJob: (job: any) => void;
  onJobCreated: (newJob: any) => void;
};

export default function DashboardTab({
  stats,
  jobs: initialJobs,
  jobCount,
  onViewJob,
  onJobCreated,
}: DashboardTabProps) {
  const jobs = initialJobs;

  // CREATE JOB STATES
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [skillsInput, setSkillsInput] = useState("");

  // PASSWORD STATES
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);

  // GENERAL STATES
  const [loading, setLoading] = useState(false);

  // CHECK PASSWORD FLAG
  useEffect(() => {
    const mustChangePassword = JSON.parse(
      localStorage.getItem("must_change_password") || "false"
    );

    if (mustChangePassword) {
      setShowPasswordModal(true);
    }
  }, []);

  // CHANGE PASSWORD
  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) {
      toast.error("All password fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setPasswordLoading(true);

      const response = await apiService.postWithToken(
        "/api/auth/change-password/",
        {
          new_password: newPassword,
          confirm_password: confirmPassword,
        }
      );

      if (response.success) {
        toast.success("Password updated successfully", {
          style: {
            borderRadius: "10px",
            background: "#16a34a",
            color: "#fff",
          },
        });

        localStorage.setItem("must_change_password", "false");

        setShowPasswordModal(false);

        setNewPassword("");
        setConfirmPassword("");
      }
    } catch (error) {
      toast.error("Failed to update password", {
        style: {
          borderRadius: "10px",
          background: "#dc2626",
          color: "#fff",
        },
      });
    } finally {
      setPasswordLoading(false);
    }
  };

  // CREATE JOB
  const createJob = async () => {
    if (!title || !description) {
      toast.error("Title and description are required");
      return;
    }

    try {
      setLoading(true);

      const skillsArray = skillsInput
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

      const requirementsArray = requirements
        .split("\n")
        .map((r) => r.trim())
        .filter((r) => r.length > 0);

      const res = await apiService.postWithToken(
        "/api/jobs/create-job/",
        {
          title,
          description,
          requirements: requirementsArray,
          skills: skillsArray,
        }
      );

      if (res.success) {
        onJobCreated(res.data);

        toast.success("Job created successfully", {
          style: {
            borderRadius: "10px",
            background: "#16a34a",
            color: "#fff",
          },
        });

        // RESET FORM
        setTitle("");
        setDescription("");
        setRequirements("");
        setSkillsInput("");
      }
    } catch (error) {
      toast.error("Failed to create job", {
        style: {
          borderRadius: "10px",
          background: "#dc2626",
          color: "#fff",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* PASSWORD MODAL */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
            
            {/* HEADER */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl mb-4">
                <FaLock />
              </div>

              <h2 className="text-2xl font-bold">
                Change Password
              </h2>

              <p className="text-sm text-blue-100 mt-2">
                You must update your password before accessing the HR dashboard.
              </p>
            </div>

            {/* BODY */}
            <div className="p-6 space-y-5">
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  New Password
                </label>

                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Confirm Password
                </label>

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Confirm password"
                />
              </div>

              <button
                onClick={handleChangePassword}
                disabled={passwordLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold hover:opacity-90 transition"
              >
                {passwordLoading
                  ? "Updating Password..."
                  : "Update Password"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <div
        className={`space-y-8 ${
          showPasswordModal ? "blur-sm pointer-events-none" : ""
        }`}
      >
        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative overflow-hidden bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-blue-50 rounded-full -mr-10 -mt-10"></div>

              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    {stat.title}
                  </p>

                  <h3 className="text-3xl font-bold text-gray-800 mt-1">
                    {stat.value}
                  </h3>

                  <div className="flex items-center gap-1 mt-3 text-green-600 text-sm font-medium">
                    <FaArrowUp className="text-xs" />
                    Active
                  </div>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 text-2xl shadow-sm">
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MAIN GRID */}
        <div className="grid xl:grid-cols-5 gap-8">
          
          {/* CREATE JOB */}
          <div className="xl:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            
            {/* HEADER */}
            <div className="p-6 border-b border-gray-100 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 text-xl">
                <FaPlus />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Create New Job
                </h2>

                <p className="text-sm text-gray-500">
                  Publish and manage job openings
                </p>
              </div>
            </div>

            {/* FORM */}
            <div className="p-6 space-y-5">
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Job Title
                </label>

                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. Senior Frontend Developer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Job Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Describe the role and responsibilities..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Requirements
                </label>

                <textarea
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  rows={3}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Each requirement on a new line"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Skills
                </label>

                <input
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="React, Django, TypeScript..."
                />
              </div>

              <button
                onClick={createJob}
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:opacity-90 transition"
              >
                {loading ? "Creating Job..." : "Create Job"}
              </button>
            </div>
          </div>

          {/* RECENT JOBS */}
          <div className="xl:col-span-3 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            
            {/* HEADER */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 text-xl">
                  <FaBriefcase />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Recent Jobs
                  </h2>

                  <p className="text-sm text-gray-500">
                    Manage published jobs and applicants
                  </p>
                </div>
              </div>

              <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold">
                {jobCount} Jobs
              </span>
            </div>

            {/* JOB LIST */}
            {jobs.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="p-6 hover:bg-gray-50 transition"
                  >
                    <div className="flex items-start justify-between gap-4">
                      
                      <div className="flex gap-4">
                          <div className="w-14 h-14 min-w-[56px] min-h-[56px] rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
    
                            <FaClipboardList className="w-6 h-6" />
    
                          </div>

                        <div>
                          <h3 className="font-semibold text-lg text-gray-800">
                            {job.title}
                          </h3>

                          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                            {job.description}
                          </p>

                          <div className="flex items-center gap-2 mt-4">
                            <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-semibold flex items-center gap-1">
                              <FaUsers className="text-[10px]" />
                              {job.applicants_count} Applicants
                            </span>

                            <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                              {job.skills.length} Skills
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => onViewJob(job)}
                        className="px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-5">
                  <FaInbox className="text-4xl text-gray-400" />
                </div>

                <h3 className="text-2xl font-bold text-gray-700">
                  No Jobs Available
                </h3>

                <p className="text-gray-500 text-sm mt-3 max-w-md">
                  Create your first job posting to start receiving applications
                  from candidates.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}