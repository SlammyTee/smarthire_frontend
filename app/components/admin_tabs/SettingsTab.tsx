"use client";

import apiService from "@/app/services/apiService";
import { useMemo, useState } from "react";

import {
  FaBuilding,
  FaBell,
  FaShieldAlt,
  FaUsersCog,
  FaBriefcase,
  FaDatabase,
  FaGlobe,
  FaPlus,
  FaEdit,
  FaTrash,
  FaKey,
  FaSearch,
  FaSave,
} from "react-icons/fa";

type SettingSection =
  | "company"
  | "users"
  | "recruitment"
  | "notifications"
  | "security"
  | "integrations"
  | "system";

type HRUser = {
  id: number | string;
  name: string;
  email: string;
  username?: string;
  role: string;
};

type SettingsTabProps = {
  hrUsers: HRUser[]; 
  setHrUsers: React.Dispatch<React.SetStateAction<HRUser[]>>;
}

type SettingItem = {
  id: SettingSection;
  title: string;
  description: string;
};

export default function SettingsTab({ hrUsers, setHrUsers }: SettingsTabProps) {
  const [saved, setSaved] = useState(false);

  const [search, setSearch] = useState("");

  const [showCreateModal, setShowCreateModal] =
    useState(false);

  const [activeSection, setActiveSection] =
    useState<SettingSection>("users");

  

  const [newHR, setNewHR] = useState({
    name: "",
    email: "",
    username: "",
    role: ""
  });

  const menuItems: SettingItem[] = [
    {
      id: "company",
      title: "Company Settings",
      description: "Manage organization profile",
    },

    {
      id: "users",
      title: "User Management",
      description: "Manage HR accounts",
    },

  ];

  const selectedSection = useMemo(
    () =>
      menuItems.find(
        (item) => item.id === activeSection
      ),
    [activeSection]
  );

  const filteredUsers = hrUsers.filter(
    (user) =>
      user.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      user.email
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const handleSave = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  const handleCreateHR = async ()  => {
    if (!newHR.name || !newHR.email) return;

    try{

      const formData: HRUser = {
        id: '',
        name: newHR.name,
        email: newHR.email,
        role: newHR.role,
        username: newHR.username,
      };

      const response = await apiService.postWithToken("/api/auth/create-hr-account/", formData)

      const createdUser : HRUser = {

        id: response.id,
        name: response.name,
        email: response.email,
        role: response.role,
      }

      setHrUsers((prev) => [createdUser, ...prev]);
      setNewHR({
        name: "",
        email: "",
        username: "",
        role: ""
      });
      setShowCreateModal(false);
    }catch(error){
      console.error("Error creating HR account:", error);
    }
    
  };

  return (
    <div className="flex h-[calc(100vh-120px)] overflow-hidden">
      {/* LEFT PANEL */}
      <div className="w-1/3 pr-6 h-full flex flex-col">
        {/* HEADER */}
        <div className="mb-5">
          <p className="text-sm text-gray-500 mt-1">
            Configure and manage your HR
            recruitment platform
          </p>
        </div>

        {/* SUCCESS */}
        {saved && (
          <div className="bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm">
            Settings saved successfully ✅
          </div>
        )}

        {/* SETTINGS LIST */}
        <div className="flex-1 overflow-y-auto space-y-2">
          {menuItems.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                setActiveSection(item.id)
              }
              className={`p-4 rounded-lg cursor-pointer transition
              ${
                activeSection === item.id
                  ? "bg-black text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              <h3 className="font-medium">
                {item.title}
              </h3>

              <p
                className={`text-xs mt-1
                ${
                  activeSection === item.id
                    ? "text-gray-300"
                    : "text-gray-500"
                }`}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* DIVIDER */}
      <div className="w-px bg-gray-200" />

      {/* RIGHT PANEL */}
      <div className="w-2/3 pl-6 h-full overflow-y-auto">
        {!selectedSection ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select a settings category
          </div>
        ) : (
          <div className="space-y-6">
            {/* HEADER */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold">
                  {selectedSection.title}
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                  {selectedSection.description}
                </p>
              </div>

              <button
                onClick={handleSave}
                className="bg-black text-white px-5 py-2 rounded-lg flex items-center gap-2"
              >
                <FaSave />
                Save Changes
              </button>
            </div>

            {/* USER MANAGEMENT */}
            {activeSection === "users" && (
              <div className="space-y-6">
                {/* ACTIONS */}
                <div className="flex items-center justify-between gap-4">
                  <div className="relative w-full max-w-md">
                    <FaSearch className="absolute left-4 top-4 text-gray-400" />

                    <input
                      type="text"
                      placeholder="Search HR users..."
                      value={search}
                      onChange={(e) =>
                        setSearch(
                          e.target.value
                        )
                      }
                      className="w-full border rounded-lg pl-12 p-3"
                    />
                  </div>

                  <button
                    onClick={() =>
                      setShowCreateModal(true)
                    }
                    className="bg-black text-white px-5 py-3 rounded-lg flex items-center gap-2"
                  >
                    <FaPlus />
                    Create HR Account
                  </button>
                </div>

                

                {/* USERS TABLE */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b text-left">
                        <th className="pb-4 font-semibold">
                          User
                        </th>

                        <th className="pb-4 font-semibold">
                          Role
                        </th>
                        <th className="pb-4 font-semibold">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredUsers.map((user) => (
                        <tr
                          key={user.id}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="py-5">
                            <div>
                              <h3 className="font-medium">
                                {user.name}
                              </h3>

                              <p className="text-sm text-gray-500">
                                {user.email}
                              </p>
                            </div>
                          </td>
                          <td className="py-5">
                            {user.role}
                          </td>
                          <td className="py-5">
                            <div className="flex gap-2">
                              <button className="border p-2 rounded-lg hover:bg-gray-100">
                                <FaEdit />
                              </button>

                              <button className="border p-2 rounded-lg hover:bg-gray-100">
                                <FaKey />
                              </button>

                              <button className="border p-2 rounded-lg hover:bg-red-100 hover:text-red-600">
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* ROLES */}
                <div>
                  <h3 className="font-semibold mb-4">
                    Roles & Permissions
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      "Super Admin",
                      "HR Manager",
                      "Recruiter",
                      "Interviewer",
                    ].map((role) => (
                      <div
                        key={role}
                        className="border rounded-lg p-5"
                      >
                        <h4 className="font-medium">
                          {role}
                        </h4>

                        <p className="text-sm text-gray-500 mt-1">
                          Configure permissions
                          and access control
                        </p>

                        <button className="mt-4 border px-4 py-2 rounded-lg hover:bg-black hover:text-white transition">
                          Configure Role
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* COMPANY SETTINGS */}
            {activeSection === "company" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-4">
                    Company Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block mb-2 text-sm font-medium">
                        Company Name
                      </label>

                      <input
                        type="text"
                        defaultValue="TechCorp Ltd"
                        className="w-full border rounded-lg p-3"
                      />
                    </div>

                    <div>
                      <label className="block mb-2 text-sm font-medium">
                        Company Email
                      </label>

                      <input
                        type="email"
                        defaultValue="hr@techcorp.com"
                        className="w-full border rounded-lg p-3"
                      />
                    </div>

                    <div>
                      <label className="block mb-2 text-sm font-medium">
                        Phone Number
                      </label>

                      <input
                        type="text"
                        placeholder="+234..."
                        className="w-full border rounded-lg p-3"
                      />
                    </div>

                    <div>
                      <label className="block mb-2 text-sm font-medium">
                        Website
                      </label>

                      <input
                        type="text"
                        placeholder="https://..."
                        className="w-full border rounded-lg p-3"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* OTHER SETTINGS */}
            {[
              "notifications",
              "security",
              "integrations",
              "system",
            ].includes(activeSection) && (
              <div className="flex items-center justify-center h-[400px] text-gray-400">
                Settings content for{" "}
                {selectedSection.title}
              </div>
            )}
          </div>
        )}
      </div>

      {/* CREATE HR MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-xl rounded-xl overflow-hidden">
            {/* HEADER */}
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold">
                Create HR Account
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Add a new HR staff member
              </p>
            </div>

            {/* BODY */}
            <div className="p-6 space-y-5">
              <div>
                <label className="block mb-2 text-sm font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={newHR.name}
                  onChange={(e) =>
                    setNewHR({
                      ...newHR,
                      name: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  value={newHR.email}
                  name="email"
                  onChange={(e) =>
                    setNewHR({
                      ...newHR,
                      email: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={newHR.username}
                  onChange={(e) =>
                    setNewHR({
                      ...newHR,
                      username: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3"
                />
              </div>
            </div>

            {/* FOOTER */}
            <div className="p-6 border-t flex justify-end gap-3">
              <button
                onClick={() =>
                  setShowCreateModal(false)
                }
                className="border px-5 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleCreateHR}
                className="bg-black text-white px-5 py-2 rounded-lg"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}