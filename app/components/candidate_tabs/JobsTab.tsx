"use client";

import apiService from "@/app/services/apiService";
import { useState, useEffect } from "react";
import { toast } from "sonner";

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

type JobTabProps = {
  jobs: Job[];
  selectedJob: Job | null;
  onViewJob: (job: Job) => void;
  appliedJobs: (string | number)[];
  fetchApplications: () => Promise<void>;
  
};

export default function JobsTab({ jobs, selectedJob, onViewJob , appliedJobs , fetchApplications}: JobTabProps) {
  const [showModal, setShowModal] = useState(false);
  const [currentJobId, setCurrentJobId] = useState<string | number | null>(null);

  const [answers, setAnswers] = useState({
    experience: "",
    role: "",
    education: "",
    overtime: "",
  });

  // Disable background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "auto";
  }, [showModal]);

  // Open modal
  const handleApply = (jobId: number | string) => {
    if (appliedJobs?.includes(jobId)) return; // prevent reapply
    setCurrentJobId(jobId);
    setShowModal(true);
  };

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setAnswers({
      ...answers,
      [e.target.name]: e.target.value,
    });
  };

  // Submit application
  const submitApplication = async () => {
    if (!currentJobId) return;

    try {
      const response = await apiService.postWithToken(
        "/api/candidates/submit-application/",
        {
          jobId: currentJobId,
          answers,
        }
      );

      console.log(response)
      if (response.success) {
        toast.success("Application submitted successfully");

      
        await fetchApplications()

        setShowModal(false);
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      toast.error("Submission failed");
    }

    // Reset form
    setAnswers({
      experience: "",
      role: "",
      education: "",
      overtime: "",
    });
  };

  const isFormValid =
    answers.experience && answers.role && answers.education && answers.overtime;

  return (
    <>
      <div className="flex h-[calc(100vh-120px)] overflow-hidden">
        {/* LEFT: Job List */}
        <div className="w-1/3 pr-6 h-full flex flex-col">
          <div className="flex-1 overflow-y-auto space-y-3">
            {jobs.map((job) => (
              <div
                key={job.id}
                onClick={() => onViewJob(job)}
                className={`p-3 rounded-lg cursor-pointer transition ${
                  selectedJob?.id === job.id
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                <h3 className="font-medium">{job.title}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-px bg-gray-200" />

        {/* RIGHT: Job Details */}
        <div className="w-2/3 pl-6 h-full overflow-y-auto">
          {!selectedJob ? (
            <div className="flex items-center justify-center h-full text-gray-400">
              Select a job to view details
            </div>
          ) : (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold">{selectedJob.title}</h1>

              <div>
                <h3 className="font-semibold mb-2">Job Description</h3>
                <p className="text-gray-600">{selectedJob.description}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Requirements</h3>
                <ul className="list-disc ml-5 text-sm">
                  {selectedJob.requirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs bg-gray-200 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* ✅ APPLY BUTTON FIXED */}
              <div className="pt-4">
                {appliedJobs?.includes(selectedJob.id) ? (
                  <button
                    disabled
                    className="px-4 py-2 bg-green-600 text-white rounded"
                  >
                    Applied ✔
                  </button>
                ) : (
                  <button
                    onClick={() => handleApply(selectedJob.id)}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-lg p-6 w-[400px] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold">Application Questions</h2>

            <input
              type="number"
              name="experience"
              placeholder="Years of Experience"
              value={answers.experience}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />

            <select
              name="role"
              value={answers.role}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              <option value="">Select Role</option>
              {jobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>

            <select
              name="education"
              value={answers.education}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              <option value="">Education Level</option>
              <option value="High School">High School</option>
              <option value="Diploma">Diploma</option>
              <option value="Bachelors">Degree</option>
              <option value="Master's">Masters</option>
              <option value="Doctorate">PhD</option>
            </select>

            <select
              name="overtime"
              value={answers.overtime}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              <option value="">Overtime?</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-3 py-1 bg-gray-300 rounded"
              >
                Cancel
              </button>

              <button
                onClick={submitApplication}
                disabled={!isFormValid}
                className="px-3 py-1 bg-blue-600 text-white rounded disabled:bg-gray-400"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}