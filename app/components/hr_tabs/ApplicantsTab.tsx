"use client";

import { useState } from "react";
import { useEffect } from "react";
import apiService from "@/app/services/apiService";

type Applicant = {
  id: number | string ;
  name: string;
  job_title: string;
  score?: number;
  status?: "Pending" | "Shortlisted" | "Rejected"
};


type ApplicantsTabProps = {
  
  applicant: {
    id: string | number ;
    name: string;
    job_title: string;
    score?: number;
    status?: "Pending" | "Shortlisted" | "Rejected"
  }[];
  handleApplicantDeleted: (id: string | number) => void;
  handleApplicantUpdated: (id: string | number, status: "Shortlisted" | "Rejected") => void;
  selectedJobFilter: string | null;
}


export default function ApplicantsTab({ applicant, handleApplicantDeleted, handleApplicantUpdated, selectedJobFilter }: ApplicantsTabProps) {
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);

  //Search + Filter state
  const [search, setSearch] = useState("");
  const [filterJob, setFilterJob] = useState("All");

  // Unique job titles for filter dropdown
  const jobTitles = ["All", ...Array.from(new Set(applicant.map(a => a.job_title)))];

  // Filtered applicants
  const filteredApplicants = applicant.filter((app) => {
    const matchesSearch = app.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterJob === "All" || app.job_title === filterJob;
    return matchesSearch && matchesFilter;
  });

  const handleApplicantStatus = (id: string | number, status: "Shortlisted" | "Rejected") => {
    // Here you would typically make an API call to update the applicant's status in the backend
    // For this example, we'll just log it to the console
    console.log(`Applicant ${id} status updated to ${status}`);

    const response = apiService.patchWithToken(`/api/jobs/applications/${id}/status/`, { status });

    console.log("Status update response:", response);

    handleApplicantUpdated(id, status)

    // Optionally, you could also update the local state to reflect the change immediately
    setSelectedApplicant(prev => prev ? { ...prev, status } : prev);
  }


  useEffect(() => {
    if (selectedJobFilter) {
      setFilterJob(selectedJobFilter);
    }

  }, [selectedJobFilter , applicant, selectedApplicant]);



  return (
    <div className="flex h-[calc(100vh-120px)] overflow-hidden">

      {/* LEFT: Applicant List */}
      <div className="w-1/3 pr-6 flex flex-col h-full">

        {/*Search */}
        <div className= "space-y-4">
          <input
            type="text"
            placeholder="Search applicants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sticky p-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />

          {/* Filter */}
          <select
            value={filterJob}
            onChange={(e) => setFilterJob(e.target.value)}
            className="w-full p-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
          >
            {jobTitles.map((job) => (
              <option key={job} value={job}>
                {job}
              </option>
            ))}
          </select>

        </div>
        

        {/* List */}
        <div className="mt-4 flex-1 overflow-y-auto space-y-3">
          <div className="space-y-3">
            {filteredApplicants.map((app) => (
              <div
                key={app.id}
                onClick={() => setSelectedApplicant(app)}
                className={`p-3 rounded-lg cursor-pointer transition ${
                  selectedApplicant?.id === app.id
                    ? "bg-black text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                <h3 className="font-medium">{app.name}</h3>
                <p className="text-xs opacity-70">
                  {app.job_title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Empty state */}
        {filteredApplicants.length === 0 && (
          <p className="text-sm text-gray-400 text-center">
            No applicants found
          </p>
        )}
      </div>

      {/* DIVIDER */}
      <div className="w-px bg-gray-200" />

      {/* RIGHT: Applicant Details */}
      <div className="w-2/3 pl-6 h-full overflow-y-auto">
        {!selectedApplicant ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select an applicant to view details
          </div>
        ) : (
          <div className="space-y-6">

            {/* Header */}
            <div>
              <h1 className="text-2xl font-bold">
                {selectedApplicant.name}
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Applied for {selectedApplicant.job_title}
              </p>
            </div>

            {/* Status */}
            <span
              className={`inline-block text-sm px-3 py-1 rounded-full ${
                selectedApplicant.status === "Shortlisted"
                ? "bg-green-100 text-green-700"
                : selectedApplicant.status === "Rejected"
                ? "bg-red-100 text-red-700"
                : "bg-blue-100 text-blue-700"
              }`}
            >
              {selectedApplicant.status || "Pending"}
            </span>

            {/* Score */}
            {selectedApplicant.score !== undefined && (
              <div>
                <p className="text-sm text-gray-500">Ranking Score</p>
                <p className="text-xl font-bold text-green-600">
                  {selectedApplicant.score}%
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg">
                View Resume
              </button>

              <button
                className="bg-green-600 hover:bg-green-800 text-white px-5 py-2 rounded-lg"
                onClick={() => 
                  handleApplicantStatus(selectedApplicant.id, "Shortlisted")
                }

              >
                Shortlist 
              </button>

              <button 
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                onClick={() => 
                  handleApplicantStatus(selectedApplicant.id, "Rejected")
                }
              >
                Reject 
              </button>

              <button
                onClick={() => handleApplicantDeleted(selectedApplicant.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg ml-auto"
              >
                Delete
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}