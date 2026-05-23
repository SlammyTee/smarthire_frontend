"use client";

import { useState } from "react";

type Applicant = {
  id: number;
  name: string;
  score: number;
};

type Job = {
  id: number | string ;
  title: string;
  description: string;
  skills: string [];
  requirements: string[];
  created_at: string;
  applicants_count: number ;
  applicants: {
    id: string | number;
    name: string;
    job_title: string;
    score?: number;
  }[];
};

type RankingsTabProps = {
  jobs: Job[];
  selectedJob: Job | null;
  onViewJob?: (job: any) => void;
  onViewApplicants?: (job: Job) => void;
  onViewRankings?: (job: Job) => void;
};

  

export default function RankingsTab({ jobs, selectedJob, onViewJob, onViewApplicants, onViewRankings }: RankingsTabProps) {
  

 const sortedApplicants = selectedJob
    ? [...selectedJob.applicants].sort((a, b) => (b.score || 0) - (a.score || 0))
  : [];

  return (
    <div className="flex h-[calc(100vh-120px)] overflow-hidden">

      {/* LEFT: Job List */}
      <div className="w-1/3 pr-6 h-full flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-3">
          {jobs.map((job) => (
            <div
              key={job.id}
              onClick={() => onViewRankings && onViewRankings(job)}
              className={`p-3 rounded-lg cursor-pointer transition ${
                selectedJob?.id === job.id
                  ? "bg-black text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              <h3 className="font-medium">{job.title}</h3>
              <p className="text-xs opacity-70">
                {job.applicants.length} applicants
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* DIVIDER */}
      <div className="w-px bg-gray-200" />

      {/* RIGHT: Rankings Details */}
      <div className="w-2/3 pl-6 h-full overflow-y-auto">
        {!selectedJob ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select a job to view rankings
          </div>
        ) : (
          <div className="space-y-6">

            {/* Header */}
            <div>
              <h1 className="text-2xl font-bold">
                {selectedJob.title}
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                {selectedJob.applicants.length} applicants ranked
              </p>
            </div>

            {/* Rankings List */}
            <div 
              className="space-y-3"
              onClick={() => onViewApplicants}
              >
              {sortedApplicants.map((app, index) => (
                <div
                  key={app.id}
                  className="flex justify-between items-center p-4 border rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    
                    {/* Rank Number */}
                    <span className="text-lg font-bold text-gray-400">
                      #{index + 1}
                    </span>

                    {/* Name */}
                    <div>
                      <h3 className="font-medium">{app.name}</h3>

                      {/* Top badge */}
                      {index === 0 && (
                        <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded mt-1 inline-block">
                          Top Candidate
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Score */}
                  <span className="text-green-600 font-semibold text-lg">
                    {app.score}%
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg">
                Export Rankings
              </button>

              <button className="bg-green-800 hover:bg-black text-white px-5 py-2 rounded-lg">
                Invite Top Candidate
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}