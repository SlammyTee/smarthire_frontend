"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FaBriefcase,
  FaUsers,
  FaClipboardList,
  FaChartBar,
  FaCog,
  FaCalendarCheck,
  FaBars,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";

import DashboardTab from "@/app/components/hr_tabs/DashboardTab";
import JobsTab from "@/app/components/hr_tabs/JobsTab";
import ApplicantsTab from "@/app/components/hr_tabs/ApplicantsTab";
import SettingsTab from "@/app/components/hr_tabs/SettingsTab";
import RankingsTab from "@/app/components/hr_tabs/RankingsTab";
import ScheduleInterviewTab from "@/app/components/hr_tabs/ScheduleInterview";

import apiService from "@/app/services/apiService";
import { toast } from "sonner";
import AuthGate from "@/app/components/AuthGate";

type Job = {
  id: number | string;
  title: string;
  description: string;
  requirements: string[];
  skills: string[];
  created_at: string;
  applicants_count: number;

  applicants: {
    id: string | number;
    name: string;
    job_title: string;
    score?: number;
  }[];
};

type Applicant = {
  id: string;
  name: string;
  email: string;
  job_title: string;
  score?: number;
  status?: "Pending" | "Shortlisted" | "Rejected";
};

export default function HRDashboard() {

  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<
    | "Dashboard"
    | "Jobs"
    | "Applicants"
    | "Settings"
    | "Rankings"
    | "Schedule Interview"
  >("Dashboard");

  const [jobs, setJobs] = useState<Job[]>([]);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const [selectedJobForApplicants, setSelectedJobForApplicants] =
    useState<string | null>(null);

  // SIDEBAR TABS
  const tabs = [
    { name: "Dashboard", icon: <FaChartBar /> },
    { name: "Jobs", icon: <FaBriefcase /> },
    { name: "Applicants", icon: <FaUsers /> },
    { name: "Rankings", icon: <FaClipboardList /> },
    { name: "Schedule Interview", icon: <FaCalendarCheck /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  // FETCH STATS
  const fetchStats = async () => {
    try {

      const response = await apiService.getWithToken(
        "/api/jobs/hr-dashboard-stats/"
      );

      setStats([
        {
          title: "Total Jobs",
          value: response.total_jobs,
          icon: <FaBriefcase />,
        },

        {
          title: "Applicants",
          value: response.total_applications,
          icon: <FaUsers />,
        },

        {
          title: "Active Listings",
          value: response.active_jobs,
          icon: <FaClipboardList />,
        },
      ]);

    } catch (error) {

      console.error("Error fetching stats:", error);

    }
  };

  // FETCH JOBS
  const fetchJobs = async () => {

    try {

      const response = await apiService.getWithToken(
        "/api/jobs/jobs-with-applicants/"
      );

      const formattedJobs = response.data.map((job: any) => ({
        id: job.id,
        title: job.title,
        description: job.description,
        requirements: job.requirements || [],
        skills: job.skills || [],
        created_at: job.created_at,
        applicants_count: job.applicants_count,

        applicants: (job.applications || []).map(
          (applicant: any) => ({
            id: applicant.id,
            name: applicant.user.fullname,
            job_title: applicant.job_title,
            score: applicant.score,
          })
        ),
      }));

      setJobs(formattedJobs);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  };

  // FETCH APPLICANTS
  const fetchApplicants = async () => {

    try {

      const response = await apiService.getWithToken(
        "/api/jobs/get-applicants/"
      );

      const formattedApplicants = response.map((app: any) => ({
        id: app.id,
        name: app.name,
        email: app.email,
        job_title: app.job_title,
        score: app.score,
        status: app.status,
      }));

      setApplicants(formattedApplicants);

    } catch (error) {

      console.error("Error fetching applicants:", error);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchJobs();
    fetchStats();
    fetchApplicants();

  }, []);

  const handleLogout = () => {
    router.push("/auth/login");
  };

  const handleJobCreated = (newJob: Job) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  const handleApplicantDeleted = (
    id: string | number
  ) => {

    const confirmDelete = confirm(
      "Delete this application?"
    );

    if (!confirmDelete) return;

    setApplicants((prev) =>
      prev.filter((app) => app.id !== id)
    );

    if (selectedJob) {
      setSelectedJob({
        ...selectedJob,
        applicants_count:
          selectedJob.applicants_count - 1,
      });
    }
  };

  const handleViewApplicants = (job: Job) => {
    setSelectedJobForApplicants(job.title);
    setActiveTab("Applicants");
  };

  const handleViewRankings = (job: Job) => {
    setSelectedJob(job);
    setActiveTab("Rankings");
  };

  const handleApplicantUpdated = (
    id: string | number,
    status: "Shortlisted" | "Rejected"
  ) => {

    setApplicants((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status } : app
      )
    );
  };

  const handleJobDeleted = async (job: Job) => {

    const confirmDelete = confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    const response =
      await apiService.deleteWithToken(
        `/api/jobs/job/${job.id}/delete/`
      );

    if (response.success) {

      toast.success("Job deleted successfully", {
        style: {
          borderRadius: "10px",
          background: "#16a34a",
          color: "#fff",
        },
      });

      setJobs((prev) =>
        prev.filter((j) => j.id !== job.id)
      );
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="text-gray-600 text-lg font-medium">
          Loading dashboard...
        </div>
      </div>
    );
  }

  return (
    <AuthGate allowedRoles={["hr"]}>
      <div className="min-h-screen bg-gray-100 flex">

        {/* MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* SIDEBAR */}
        <aside
          className={`
            fixed top-0 left-0 z-50 h-full w-72 bg-gray-900 text-white
            transform transition-transform duration-300
            md:translate-x-0
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >

          {/* SIDEBAR HEADER */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800">

            <div>
              <h2 className="text-2xl font-bold">
                SmartHire
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                Recruiter Portal
              </p>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-white text-xl"
            >
              <FaTimes />
            </button>
          </div>

          {/* NAVIGATION */}
          <nav className="p-4 space-y-2">

            {tabs.map((tab) => (

              <button
                key={tab.name}
                onClick={() => {
                  setActiveTab(tab.name as any);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200

                  ${
                    activeTab === tab.name
                      ? "bg-blue-600 shadow-lg"
                      : "hover:bg-gray-800"
                  }
                `}
              >

                <span className="text-lg">
                  {tab.icon}
                </span>

                <span className="font-medium">
                  {tab.name}
                </span>

              </button>
            ))}

          </nav>

          {/* LOGOUT */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 transition py-3 rounded-2xl font-semibold"
            >
              <FaSignOutAlt />
              Logout
            </button>

          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="flex-1 md:ml-72">

          {/* TOP HEADER */}
          <header
            className="
              sticky top-0 z-30
             bg-white/90 backdrop-blur
              border-b border-gray-200
              px-4 md:px-8 py-4
            "
          >

            <div className="flex items-center justify-between">

              {/* LEFT */}
              <div className="flex items-center gap-4">

                <button
                  onClick={() =>
                    setSidebarOpen(true)
                  }
                  className="
                    md:hidden
                    w-11 h-11
                    rounded-xl
                   bg-gray-100
                    flex items-center justify-center
                   text-gray-700
                  "
                >
                  <FaBars />
                </button>

                <div>

                  <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                    {activeTab}
                  </h1>

                  <p className="text-sm text-gray-500">
                    Manage recruitment activities
                  </p>

                </div>

              </div>

              {/* RIGHT */}
              <div className="hidden md:flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                  HR
                </div>

              </div>

          </div>

        </header>

          {/* PAGE CONTENT */}
          <main className="p-4 md:p-8">

            {activeTab === "Dashboard" && (
              <DashboardTab
                stats={stats}
                jobs={jobs}
                jobCount={jobs.length}
                onViewJob={(job) => {
                  setSelectedJob(job);
                  setActiveTab("Jobs");
                }}
                onJobCreated={handleJobCreated}
              />
            )}

            {activeTab === "Jobs" && (
              <JobsTab
                jobs={jobs}
                selectedJob={selectedJob}
                onViewJob={(job) => {
                  setSelectedJob(job);
                  setActiveTab("Jobs");
                }}
                onViewApplicants={
                  handleViewApplicants
                }
                onViewRankings={
                  handleViewRankings
                }
                onDeleteJob={handleJobDeleted}
              />
            )}

            {activeTab === "Applicants" && (
              <ApplicantsTab
                applicant={applicants}
                handleApplicantDeleted={
                  handleApplicantDeleted
                }
                handleApplicantUpdated={
                  handleApplicantUpdated
                }
                selectedJobFilter={
                  selectedJobForApplicants
                }
              />
            )}

            {activeTab === "Settings" && (
              <SettingsTab />
            )}

            {activeTab ===
              "Schedule Interview" && (
              <ScheduleInterviewTab
                applicants={applicants}
                fetchApplicants={
                  fetchApplicants
                }
              />
            )}

            {activeTab === "Rankings" && (
              <RankingsTab
                jobs={jobs}
                selectedJob={selectedJob}
                onViewRankings={
                  handleViewRankings
                }
              />
            )}

          </main>
        </div>
      </div>
    </AuthGate>
  );
}