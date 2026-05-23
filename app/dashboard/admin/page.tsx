"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FaUsers,
  FaBriefcase,
  FaClipboardList,
  FaUserShield,
  FaChartBar,
  FaCog,
  FaBars,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";

import apiService from "@/app/services/apiService";

import DashboardTab from "@/app/components/admin_tabs/DashboardTab";
import { UsersTab } from "@/app/components/admin_tabs/UsersTab";
import { JobsTab } from "@/app/components/admin_tabs/JobsTab";
import { ApplicantsTab } from "@/app/components/admin_tabs/ApplicantsTab";
import SettingsTab from "@/app/components/admin_tabs/SettingsTab";
import AuthGate from "@/app/components/AuthGate";

export default function AdminDashboard() {

  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [activeTab, setActiveTab] = useState<
    | "Dashboard"
    | "Users"
    | "Jobs"
    | "Applicants"
    | "Settings"
  >("Dashboard");

  const [stats, setStats] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [hrUsers, setHRUsers] = useState<any[]>([]);
  const [recentActivities, setRecentActivities] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(false);

  // SIDEBAR TABS
  const tabs = [
    {
      name: "Dashboard",
      icon: <FaChartBar />,
    },

    {
      name: "Users",
      icon: <FaUsers />,
    },

    {
      name: "Jobs",
      icon: <FaBriefcase />,
    },

    {
      name: "Applicants",
      icon: <FaClipboardList />,
    },

    {
      name: "Settings",
      icon: <FaCog />,
    },
  ];

  // FETCH DASHBOARD STATS
  const fetchStats = async () => {

    try {

      setLoading(true);

      const response =
        await apiService.getWithToken(
          "/api/jobs/admin-dashboard-stats"
        );

      setStats([
        {
          title: "Total Jobs",
          value: response.data.total_jobs,
          icon: <FaBriefcase />,
        },

        {
          title: "Applicants",
          value:
            response.data.total_applicants,
          icon: <FaUsers />,
        },

        {
          title: "Total Users",
          value: response.data.total_users,
          icon: <FaClipboardList />,
        },

        {
          title: "Admins",
          value:
            response.data.total_admin_users,
          icon: <FaUserShield />,
        },
      ]);

    } catch (error) {

      console.error(
        "Error fetching stats:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  // FETCH RECENT ACTIVITIES
  const fetchRecentActivities =
    async () => {

      try {

        const response =
          await apiService.getWithToken(
            "/api/core/recent-activities"
          );

        const formattedActivities =
          response.activities.map(
            (activity: any) => ({
              id: activity.id,
              name: activity.name,
              action: activity.action,
              date: activity.created_at,
            })
          );

        setRecentActivities(
          formattedActivities
        );

      } catch (error) {

        console.error(
          "Error fetching recent activities:",
          error
        );
      }
    };

  // FETCH HR USERS
  const fetchHRUsers = async () => {

    try {

      setLoading(true);

      const response =
        await apiService.getWithToken(
          "/api/auth/get-hr-users"
        );

      const formattedHRUsers =
        response.users.map((user: any) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        }));

      setHRUsers(formattedHRUsers);

    } catch (error) {

      console.error(
        "Error fetching HR users:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  // FETCH USERS
  const fetchUsers = async () => {

    try {

      setLoading(true);

      const response =
        await apiService.getWithToken(
          "/api/auth/get-system-users"
        );

      const formattedUsers =
        response.users.map((user: any) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        }));

      setUsers(formattedUsers);

    } catch (error) {

      console.error(
        "Error fetching users:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchStats();
    fetchRecentActivities();
    fetchUsers();
    fetchHRUsers();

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
    <AuthGate allowedRoles={["admin"]}>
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
                Admin Portal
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
                    Manage platform activities
                  </p>

                </div>

              </div>

              {/* RIGHT */}
              <div className="hidden md:flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                  AD
                </div>

              </div>

            </div>

          </header>

          {/* PAGE CONTENT */}
          <main className="p-4 md:p-8">

            {activeTab === "Dashboard" && (
              <DashboardTab
                stats={stats}
                recentActivities={
                  recentActivities
                }
              />
            )}

            {activeTab === "Users" && (
              <UsersTab
                users={users}
              />
            )}

            {activeTab === "Jobs" && (
              <JobsTab />
            )}

            {activeTab === "Applicants" && (
              <ApplicantsTab />
            )}

            {activeTab === "Settings" && (
              <SettingsTab
                setHrUsers={setHRUsers}
                hrUsers={hrUsers}
              />
            )}

          </main>
        </div>
      </div>

    </AuthGate>
  );
  
}