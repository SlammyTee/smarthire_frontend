"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  FaFileUpload,
  FaBriefcase,
  FaCheckCircle,
  FaChartBar,
  FaUser,
  FaCog,
  FaBars,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";

import { FaClipboardList } from "react-icons/fa6";

import DashboardTab from "@/app/components/candidate_tabs/DashboardTab";
import ApplicationsTab from "@/app/components/candidate_tabs/ApplicationsTab";
import JobsTab from "@/app/components/candidate_tabs/JobsTab";
import ProfileTab from "@/app/components/candidate_tabs/ProfileTab";
import SettingsTab from "@/app/components/candidate_tabs/SettingsTab";

import apiService from "@/app/services/apiService";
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

type Application = {
  id: number | string;

  job: {
    id: number | string;
    title: string;
  };

  score: number;
  status: string;
  applied_at: string;
};

export default function CandidateDashboard() {

  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [activeTab, setActiveTab] = useState<
    | "Dashboard"
    | "Jobs"
    | "Profile"
    | "Settings"
    | "Applications"
  >("Dashboard");

  const [jobs, setJobs] = useState<Job[]>([]);

  const [stats, setStats] = useState<any[]>([]);

  const [applications, setApplications] =
    useState<Application[]>([]);

  const [selectedJob, setSelectedJob] =
    useState<Job | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [appliedJobs, setAppliedJobs] =
    useState<(string | number)[]>([]);

  // SIDEBAR TABS
  const tabs = [
    {
      name: "Dashboard",
      icon: <FaChartBar />,
    },

    {
      name: "Jobs",
      icon: <FaBriefcase />,
    },

    {
      name: "Applications",
      icon: <FaClipboardList />,
    },

    {
      name: "Profile",
      icon: <FaUser />,
    },

    {
      name: "Settings",
      icon: <FaCog />,
    },
  ];

  // FETCH STATS
  const fetchStats = async () => {

    try {

      const response =
        await apiService.getWithToken(
          "/api/candidates/candidate-dashboard-stats/"
        );

      setStats([
        {
          title: "Applications",
          value: response.total_applications,
          icon: <FaBriefcase />,
        },

        {
          title: "Shortlisted",
          value: response.shortlisted,
          icon: <FaCheckCircle />,
        },

        {
          title: "Resume Score",
          value: response.resume_score,
          icon: <FaFileUpload />,
        },
      ]);

    } catch (error) {

      console.log(
        "Error fetching stats",
        error
      );

    }
  };

  // FETCH JOBS
  const fetchJobs = async () => {

    try {

      const response =
        await apiService.getWithToken(
          "/api/jobs/jobs/"
        );

      const formattedJobs =
        response.data.map((job: any) => ({
          id: job.id,
          title: job.title,
          description: job.description,
          requirements:
            job.requirements || [],
          skills: job.skills || [],
          created_at: job.created_at,
          applicants_count:
            job.applicants_count,

          applicants: (
            job.applications || []
          ).map((applicant: any) => ({
            id: applicant.id,
            name: applicant.name,
            job_title:
              applicant.job_title,
            score: applicant.score,
          })),
        }));

      setJobs(formattedJobs);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  };

  // FETCH APPLICATIONS
  const fetchApplications = async () => {

    try {

      const response =
        await apiService.getWithToken(
          "/api/jobs/get-applications"
        );

      const jobIds = response.data.map(
        (app: any) => app.job.id
      );

      setAppliedJobs(jobIds);

      const formattedApplication =
        response.data.map((app: any) => ({
          id: app.id,

          job: {
            id: app.job?.id,
            title: app.job?.title,
          },

          score: app.score,
          status: app.status,
          applied_at: app.applied_at,
        }));

      setApplications(
        formattedApplication
      );

    } catch (error) {

      console.log(
        "Error fetching applications",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchJobs();
    fetchApplications();
    fetchStats();

  }, []);

  const handleLogout = () => {
    router.push("/auth/login");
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
    <AuthGate allowedRoles={["candidate"]}>
      <div className="min-h-screen bg-gray-100 flex">

        {/* MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() =>
              setSidebarOpen(false)
            }
          />
        )}

        {/* SIDEBAR */}
        <aside
          className={`
            fixed top-0 left-0 z-50 h-full w-72 bg-gray-900 text-white
            transform transition-transform duration-300
            md:translate-x-0
            ${
              sidebarOpen
                ? "translate-x-0"
                : "-translate-x-full"
            }
          `}
        >

          {/* SIDEBAR HEADER */}
          <div className="flex items-center justify-between p-6 border-b border-gray-800">

            <div>

              <h2 className="text-2xl font-bold">
                SmartHire
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                Candidate Portal
              </p>

            </div>

            <button
              onClick={() =>
                setSidebarOpen(false)
              }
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

                  setActiveTab(
                    tab.name as any
                  );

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
              className="
                w-full
                flex
                items-center
                justify-center
                gap-3
               bg-red-500
               hover:bg-red-600
                transition
                py-3
                rounded-2xl
                font-semibold
              "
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
                    Track jobs and manage applications
                  </p>

                </div>

              </div>

              {/* RIGHT */}
              <div className="hidden md:flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                  CD
                </div>

              </div>

            </div>

          </header>

          {/* PAGE CONTENT */}
          <main className="p-4 md:p-8">

            {activeTab === "Dashboard" && (
              <DashboardTab
                stats={stats}
                applications={applications}
                setActiveTab={
                  setActiveTab
                }
                onViewJob={(job) => {

                  setSelectedJob(job);

                  setActiveTab("Jobs");

                }}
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
                appliedJobs={appliedJobs}
                fetchApplications={
                  fetchApplications
                }
              />
            )}

            {activeTab === "Applications" && (
              <ApplicationsTab
                application={
                  applications
                }
              />
            )}

            {activeTab === "Profile" && (
              <ProfileTab />
            )}

            {activeTab === "Settings" && (
              <SettingsTab />
            )}

          </main>

        </div>

      </div>
    </AuthGate>
  );
}