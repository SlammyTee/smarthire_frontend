"use client";

import { useState } from "react";

type Job = {
  id: number | string ;
  title: string;
  description: string;
  requirements: string [];
  skills: string [];
  created_at: string;
  applicants_count: number ;
  applicants: {
    id: string | number;
    name: string;
    job_title: string;
    score?: number;
  }[];
};

type JobsTabProps = {
  jobs: {
    id: string | number ;
    title: string;
    description: string;
    requirements: string [];
    skills: string []
    created_at: string;
    applicants_count: number ;
    applicants: {
      id: string | number;
      name: string;
      job_title: string;
      score?: number;
    }[]
  }[];
  selectedJob: Job | null;
  onViewJob: (job: Job) => void;
  onViewApplicants: (job: Job) => void;
  onViewRankings: (job: Job) => void;
  onDeleteJob: (job: Job) => void

};

export default function JobsTab({ jobs, selectedJob, onViewJob, onViewApplicants, onViewRankings, onDeleteJob }: JobsTabProps) {

  

  return (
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
              <p className="text-xs opacity-70">
                {job.applicants_count} applicants
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* VERTICAL DIVIDER */}
      <div className="w-px bg-gray-200" />

      {/* RIGHT: Job Details */}
      <div className="w-2/3 pl-6 h-full overflow-y-auto">
        {!selectedJob ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select a job to view details
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Header */}
            <div>
              <h1 className="text-2xl font-bold">
                {selectedJob.title}
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Posted on{" "}
                {new Date(selectedJob.created_at).toLocaleDateString()}
              </p>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold mb-2">Job Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {selectedJob.description}
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Requirements</h3>
              <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
                {selectedJob.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </div>

            {/* Stats */}
            <div className="flex gap-6">
              <div>
                <p className="text-sm text-gray-500">Applicants</p>
                <p className="text-xl font-bold">
                  {selectedJob.applicants_count}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="text-xl font-bold text-green-600">
                  Active
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button 
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                onClick={() => onViewApplicants(selectedJob)}
                >
                View Applicants
              </button>

              <button 
                className="bg-green-800 hover:bg-black text-white px-5 py-2 rounded-lg"
                onClick={() => onViewRankings(selectedJob)}
                >
                View Rankings
              </button>

              <button 
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg ml-auto"
                onClick={() =>  onDeleteJob(selectedJob)}
              >
                Delete Job
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}