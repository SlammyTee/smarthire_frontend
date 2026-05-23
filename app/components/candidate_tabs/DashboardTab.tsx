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

type DashboardTabProps = {
  stats: {
    title: string;
    value: number | string | null;
    icon: React.ReactNode;
  }[];

  applications: {
    id: number | string;
    job: {
      id: number | string;
      title: string;
    };
    score: number | null;
    status: string;
    applied_at: string;
  }[];

  setActiveTab: (tab: "Dashboard" | "Profile") => void;
  onViewJob: (job: Job) => void;
};

export default function DashboardTab({
  stats,
  applications,
  setActiveTab,
  onViewJob
}: DashboardTabProps) {
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const [recommendedJobs, setRecommendedJobs] = useState<any[]>([]);

  const [recommendationLoading, setRecommendationLoading] =
    useState(false);

  // FETCH RECOMMENDATIONS
  const fetchRecommendations = async () => {
    try {
      setRecommendationLoading(true);

      const response = await apiService.getWithToken(
        "/api/jobs/recommended-jobs/"
      );

      if (response.success) {
        setRecommendedJobs(
          response.recommendations || []
        );
      }

    } catch (error) {
      console.error(error);
    } finally {
      setRecommendationLoading(false);
    }
  };

  // UPLOAD RESUME
  const uploadResume = async () => {

    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    setLoading(true);

    try {

      const formData = new FormData();

      formData.append("resume", file);

      const response = await apiService.uploadResume(
        "/api/core/upload-resume/",
        formData
      );

      if (response.success) {

        toast.success(
          "Resume uploaded successfully",
          {
            style: {
              borderRadius: "10px",
              background: "#16a34a",
              color: "#fff",
            },
          }
        );

        setFile(null);

        // REFRESH RECOMMENDATIONS
        await fetchRecommendations();

        setActiveTab("Profile");
      }

    } catch (error) {

      toast.error("Failed to upload resume");

      console.error("Upload error:", error);

    } finally {

      setLoading(false);
    }
  };

  // LOAD RECOMMENDATIONS ON PAGE LOAD
  useEffect(() => {
    fetchRecommendations();
  }, []);

  return (
    <div className="space-y-8">

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {stats.map((stat, index) => {

          const isScore =
            stat.title.toLowerCase().includes("score");

          const hasValue =
            stat.value !== null &&
            stat.value !== undefined &&
            stat.value !== "";

          return (

            <div
              key={index}
              className="
                bg-white
                p-6
                rounded-2xl
                shadow-sm
                hover:shadow-lg
                transition-all
                duration-300
                border
              "
            >

              <div className="flex items-center gap-4">

                <div
                  className="
                    w-14
                    h-14
                    rounded-xl
                    bg-green-100
                    flex
                    items-center
                    justify-center
                    text-green-600
                    text-2xl
                  "
                >
                  {stat.icon}
                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <h3
                    className={`
                      text-2xl
                      font-bold
                      mt-1
                      ${
                        isScore && !hasValue
                          ? "text-gray-400"
                          : "text-gray-800"
                      }
                    `}
                  >
                    {isScore
                      ? hasValue
                        ? `${stat.value}%`
                        : "N/A"
                      : stat.value}
                  </h3>

                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* UPLOAD RESUME */}
        <div
          className="
            bg-white
            p-6
            rounded-2xl
            shadow-sm
            border
          "
        >

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-2xl font-bold text-gray-800">
                Upload Resume
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Upload your CV to generate AI recommendations
              </p>

            </div>

            <div className="text-4xl">📄</div>

          </div>

          <div
            className="
              border-2
              border-dashed
              border-gray-300
              rounded-2xl
              p-8
              text-center
              hover:border-green-500
              transition
            "
          >

            <p className="text-gray-600 mb-3">
              Drag & drop your resume here
            </p>

            <p className="text-sm text-gray-400 mb-4">
              PDF or DOCX supported
            </p>

            <input
              name="resume"
              type="file"
              className="mx-auto"
              onChange={(e) =>
                setFile(
                  e.target.files?.[0] || null
                )
              }
            />

          </div>

          {file && (

            <div
              className="
                mt-4
                bg-gray-50
                rounded-xl
                p-3
                text-sm
                text-gray-700
              "
            >
              Selected File:{" "}
              <span className="font-semibold">
                {file.name}
              </span>
            </div>

          )}

          <button
            onClick={uploadResume}
            disabled={loading}
            className={`
              w-full
              mt-5
              py-3
              rounded-xl
              font-semibold
              transition
              ${
                loading
                  ? "bg-gray-400 cursor-not-allowed text-white"
                  : "bg-green-600 hover:bg-green-700 text-white"
              }
            `}
          >
            {loading
              ? "Uploading Resume..."
              : "Upload Resume"}
          </button>

        </div>

        {/* APPLICATIONS */}
        <div
          className="
            bg-white
            p-6
            rounded-2xl
            shadow-sm
            border
          "
        >

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-2xl font-bold text-gray-800">
                My Applications
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Track all submitted job applications
              </p>

            </div>

            <div className="text-4xl">🚀</div>

          </div>

          <div className="space-y-4">

            {applications.length === 0 ? (

              <div className="text-center py-14">

                <div className="text-5xl mb-3">
                  📭
                </div>

                <h3 className="font-semibold text-gray-700">
                  No Applications Yet
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Start applying to jobs to see them here
                </p>

              </div>

            ) : (

              applications.map((app) => {

                const hasScore =
                  app.score !== null &&
                  app.score !== undefined;

                return (

                  <div
                    key={app.id}
                    className="
                      border
                      rounded-xl
                      p-4
                      hover:shadow-md
                      transition
                    "
                  >

                    <div className="flex justify-between items-start">

                      <div>

                        <h3 className="font-semibold text-gray-800">
                          {app.job.title}
                        </h3>

                        <p
                          className={`
                            text-sm
                            mt-1
                            font-medium
                            ${
                              app.status === "Shortlisted"
                                ? "text-green-600"
                                : app.status === "Rejected"
                                ? "text-red-500"
                                : "text-yellow-500"
                            }
                          `}
                        >
                          {app.status}
                        </p>

                      </div>

                      <div
                        className="
                          bg-gray-100
                          px-3
                          py-1
                          rounded-full
                          text-sm
                          font-semibold
                        "
                      >
                        {hasScore
                          ? `${app.score}%`
                          : "N/A"}
                      </div>

                    </div>

                  </div>

                );
              })

            )}

          </div>

        </div>

        {/* RECOMMENDED JOBS */}
        <div
          className="
            bg-white
            p-6
            rounded-2xl
            shadow-sm
            border
            lg:col-span-2
          "
        >

          <div className="flex items-center justify-between mb-6">

            <div>

              <h2 className="text-2xl font-bold text-gray-800">
                AI Recommended Jobs
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Jobs best matched to your resume
              </p>

            </div>

            <div
              className="
                bg-green-100
                text-green-700
                px-4
                py-2
                rounded-full
                text-sm
                font-semibold
              "
            >
              {recommendedJobs.length} Matches
            </div>

          </div>

          {recommendationLoading ? (

            <div className="text-center py-16">

              <div
                className="
                  animate-spin
                  rounded-full
                  h-12
                  w-12
                  border-b-2
                  border-green-600
                  mx-auto
                "
              />

              <p className="text-gray-500 mt-4">
                Generating AI recommendations...
              </p>

            </div>

          ) : recommendedJobs.length === 0 ? (

            <div
              className="
                text-center
                py-16
                border
                rounded-2xl
                bg-gray-50
              "
            >

              <div className="text-5xl mb-4">
                🤖
              </div>

              <h3 className="text-lg font-semibold text-gray-700">
                No Recommendations Yet
              </h3>

              <p className="text-gray-500 mt-2">
                Upload your resume to receive
                AI-powered job recommendations
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {recommendedJobs.map((job) => (

                <div
                  key={job.id}
                  className="
                    border
                    rounded-2xl
                    p-5
                    hover:shadow-xl
                    transition-all
                    duration-300
                  "
                >

                  {/* TOP */}
                  <div className="flex justify-between items-start mb-4">

                    <div>

                      <h3 className="text-lg font-bold text-gray-800">
                        {job.title}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        AI Match Analysis
                      </p>

                    </div>

                    <div
                      className="
                        bg-green-100
                        text-green-700
                        px-3
                        py-1
                        rounded-full
                        text-sm
                        font-semibold
                      "
                    >
                      {job.match_score}%
                    </div>

                  </div>

                  {/* PROGRESS BAR */}
                  <div className="mb-5">

                    <div className="w-full bg-gray-200 rounded-full h-2">

                      <div
                        className="
                          bg-green-600
                          h-2
                          rounded-full
                        "
                        style={{
                          width: `${job.match_score}%`,
                        }}
                      />

                    </div>

                  </div>

                  {/* MATCHED SKILLS */}
                  <div className="mb-4">

                    <p className="text-sm font-semibold text-gray-700 mb-2">
                      Matched Skills
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {job.matched_skills?.length > 0 ? (

                        job.matched_skills.map(
                          (
                            skill: string,
                            index: number
                          ) => (

                            <span
                              key={index}
                              className="
                                bg-green-100
                                text-green-700
                                px-3
                                py-1
                                rounded-full
                                text-xs
                                font-medium
                              "
                            >
                              {skill}
                            </span>

                          )
                        )

                      ) : (

                        <p className="text-xs text-gray-400">
                          No matched skills
                        </p>

                      )}

                    </div>

                  </div>

                  {/* MISSING SKILLS */}
                  <div className="mb-5">

                    <p className="text-sm font-semibold text-gray-700 mb-2">
                      Missing Skills
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {job.missing_skills?.length > 0 ? (

                        job.missing_skills.map(
                          (
                            skill: string,
                            index: number
                          ) => (

                            <span
                              key={index}
                              className="
                                bg-red-100
                                text-red-600
                                px-3
                                py-1
                                rounded-full
                                text-xs
                                font-medium
                              "
                            >
                              {skill}
                            </span>

                          )
                        )

                      ) : (

                        <p className="text-xs text-gray-400">
                          No missing skills
                        </p>

                      )}

                    </div>

                  </div>

                  {/* DESCRIPTION */}
                  <div className="mb-5">

                    <p className="text-sm text-gray-600 line-clamp-3">
                      {job.description}
                    </p>

                  </div>

                  {/* ACTIONS */}
                  <div className="flex gap-3">
                    <button
                      className="
                        flex-1
                        border
                        border-gray-300
                        hover:bg-gray-100
                        text-gray-700
                        py-2.5
                        rounded-xl
                        font-semibold
                        transition
                      "
                      onClick={() => onViewJob(job)}
                    >
                      View Details
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}