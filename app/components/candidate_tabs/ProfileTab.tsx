"use client";

import { useState, useEffect } from "react";
import apiService from "@/app/services/apiService";
import { toast } from "sonner";

type Candidate = {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  location: string;
  role: string;
  bio: string;
  skills: string[];
  experience: {
    company: string;
    position: string;
    duration: string;
  }[];
  education: {
    school: string;
    degree: string;
    year: string;
  }[];
};

export default function ProfileTab() {
  const [profile, setProfile] = useState<Candidate | null>(null);
  const [tempProfile, setTempProfile] = useState<Candidate | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await apiService.getWithToken(
          "/api/candidates/get-profile-view/"
        );

        if (res.success) {
          setProfile(res.data);
          setTempProfile(res.data);
        }
      } catch (error) {
        toast.error("Failed to load profile");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ✅ Handle change
  const handleChange = <K extends keyof Candidate>(
    field: K,
    value: Candidate[K]
  ) => {
    setTempProfile((prev) =>
      prev ? { ...prev, [field]: value } : prev
    );
  };

  // ✅ Save
  const handleSave = async () => {
    if (!tempProfile) return;

    try {
      const res = await apiService.putWithToken(
        "/api/candidates/save-profile-view/",
        tempProfile
      );

      if (res.success) {
        setProfile(tempProfile);
        setIsEditing(false);
        toast.success("Profile updated successfully");
      }
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  // ✅ Loading UI
  if (loading || !profile || !tempProfile) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="flex h-full">
      {/* LEFT */}
      <div className="w-1/3 pr-6 space-y-4">

        {/* Avatar */}
        <div className="border rounded-xl p-5 text-center shadow-sm">
          <div className="w-20 h-20 mx-auto rounded-full bg-black text-white flex items-center justify-center text-xl font-bold">
            {profile.name?.split(" ").map((n) => n[0]).join("")}
          </div>

          {isEditing ? (
            <input
              className="mt-3 w-full border p-2 rounded text-center"
              value={tempProfile.name || ""}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          ) : (
            <h2 className="mt-3 text-lg font-semibold">{profile.name}</h2>
          )}

          {isEditing ? (
            <input
              className="mt-2 w-full border p-2 rounded text-center"
              value={tempProfile.role || ""}
              onChange={(e) => handleChange("role", e.target.value)}
            />
          ) : (
            <p className="text-sm text-gray-500">{profile.role}</p>
          )}

          {isEditing ? (
            <input
              className="mt-2 w-full border p-2 rounded text-center"
              value={tempProfile.location || ""}
              onChange={(e) => handleChange("location", e.target.value)}
            />
          ) : (
            <p className="text-xs text-gray-400">{profile.location}</p>
          )}
        </div>

        {/* Contact */}
        <div className="border rounded-xl p-4">
          <h3 className="font-semibold text-sm mb-2">Contact</h3>

          {isEditing ? (
            <>
              <input
                className="w-full border p-2 rounded mb-2"
                value={tempProfile.email || ""}
                onChange={(e) => handleChange("email", e.target.value)}
              />
              <input
                className="w-full border p-2 rounded"
                value={tempProfile.phone || ""}
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </>
          ) : (
            <>
              <p className="text-sm">{profile.email}</p>
              <p className="text-sm">{profile.phone}</p>
            </>
          )}
        </div>

        {/* Skills */}
        <div className="border rounded-xl p-4">
          <h3 className="font-semibold text-sm mb-2">Skills</h3>

          {isEditing ? (
            <input
              className="w-full border p-2 rounded"
              value={tempProfile.skills?.join(", ") || ""}
              onChange={(e) =>
                handleChange(
                  "skills",
                  e.target.value.split(",").map((s) => s.trim())
                )
              }
            />
          ) : (
            <div className="flex flex-wrap gap-2">
              {profile.skills?.map((skill, i) => (
                <span
                  key={i}
                  className="px-2 py-1 text-xs bg-gray-200 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DIVIDER */}
      <div className="w-px bg-gray-200" />

      {/* RIGHT */}
      <div className="w-2/3 pl-6 space-y-6">

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          {isEditing ? (
            <>
              <button onClick={handleCancel} className="border px-4 py-2 rounded">
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="bg-black text-white px-4 py-2 rounded"
              >
                Save Changes
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Edit Profile
            </button>
          )}
        </div>

        {/* BIO */}
        <div>
          <h2 className="text-xl font-bold mb-2">About</h2>

          {isEditing ? (
            <textarea
              className="w-full border p-3 rounded"
              value={tempProfile.bio || ""}
              onChange={(e) => handleChange("bio", e.target.value)}
            />
          ) : (
            <p className="text-gray-600">
              {profile.bio || "No bio added"}
            </p>
          )}
        </div>

        {/* EXPERIENCE */}
        <div>
          <h2 className="text-xl font-bold mb-3 flex justify-between">
            Experience

            {isEditing && (
              <button
                onClick={() => {
                  const updated = [
                    ...(tempProfile.experience || []),
                    { company: "", position: "", duration: "" },
                  ];
                  handleChange("experience", updated);
                }}
                className="bg-green-600 text-white px-3 py-1 rounded text-sm"
              >
                + Add
              </button>
            )}
          </h2>

          {(tempProfile.experience || []).length === 0 ? (
            <p className="text-sm text-gray-400">
              No experience added
            </p>
          ) : (
            tempProfile.experience.map((exp, i) => (
              <div key={i} className="mb-4 border-l-4 pl-4 relative">
                {isEditing && (
                  <button
                    onClick={() => {
                      const updated =
                        tempProfile.experience.filter((_, index) => index !== i);
                      handleChange("experience", updated);
                    }}
                    className="absolute right-0 top-0 text-xs text-red-500"
                  >
                    Remove
                  </button>
                )}

                {isEditing ? (
                  <>
                    <input
                      className="w-full border p-2 rounded mb-2"
                      placeholder="Position"
                      value={exp.position}
                      onChange={(e) => {
                        const updated = [...tempProfile.experience];
                        updated[i].position = e.target.value;
                        handleChange("experience", updated);
                      }}
                    />
                    <input
                      className="w-full border p-2 rounded mb-2"
                      placeholder="Company"
                      value={exp.company}
                      onChange={(e) => {
                        const updated = [...tempProfile.experience];
                        updated[i].company = e.target.value;
                        handleChange("experience", updated);
                      }}
                    />
                    <input
                      className="w-full border p-2 rounded"
                      placeholder="Duration"
                      value={exp.duration}
                      onChange={(e) => {
                        const updated = [...tempProfile.experience];
                        updated[i].duration = e.target.value;
                        handleChange("experience", updated);
                      }}
                    />
                  </>
                ) : (
                  <>
                    <h3 className="font-semibold">{exp.position}</h3>
                    <p className="text-sm text-gray-600">{exp.company}</p>
                    <p className="text-xs text-gray-400">{exp.duration}</p>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}