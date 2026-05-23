"use client";

import { useEffect, useMemo, useState } from "react";
import apiService from "@/app/services/apiService";
import { CalendarDays, Clock3, MapPin, Video, User, Briefcase, Mail, CheckCircle } from "lucide-react";
import {toast} from "sonner"

interface Applicant {
  id: number | string;
  name: string;
  email: string;
  score?: number;
  status?: string;
  job_title?: string;
}

interface ScheduleInterviewTabProps {
  applicants: Applicant[];
  fetchApplicants?: () => void;
}

export default function ScheduleInterviewTab({
  applicants,
  fetchApplicants,
}: ScheduleInterviewTabProps) {
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);

  const [interviewDate, setInterviewDate] = useState("");
  const [interviewTime, setInterviewTime] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [interviewLocation, setInterviewLocation] = useState("Google Meet");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const shortlistedApplicants = useMemo(() => {
    return applicants.filter(
      (applicant) =>
        applicant.status === "Shortlisted" &&
        applicant.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [applicants, search]);

  useEffect(() => {
    if (selectedApplicant) {
      setMeetingLink("https://meet.google.com/");
    }
  }, [selectedApplicant]);

  const handleScheduleInterview = async () => {
    if (!selectedApplicant) {
      toast.error("Please select an applicant");
      return;
    }

    if (!interviewDate || !interviewTime) {
      toast.error("Please select interview date and time");
      return;
    }

    try {
      setLoading(true);

      const response = await apiService.patchWithToken(
        `/api/jobs/send-interview-invite/${selectedApplicant.id}/`,
        {
          status: "Interview Invited",
          interview_date: interviewDate,
          interview_time: interviewTime,
          meeting_link: meetingLink,
          interview_location: interviewLocation,
          notes,
        }
      );

      if (response.success) {
        toast.success("Interview invitation sent successfully", {
          style: {
            borderRadius: "10px",
            background: "#333",
            color: "green",
          },
        });

        setSelectedApplicant(null);
        setInterviewDate("");
        setInterviewTime("");
        setMeetingLink("");
        setInterviewLocation("Google Meet");
        setNotes("");

        if (fetchApplicants) {
          fetchApplicants();
        }
      }
    } catch (error: any) {
      console.error(error);
      toast.error("Failed to send interview invitation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <p className="text-gray-500 mt-1">
              Invite shortlisted candidates for interviews.
            </p>
          </div>

          <div className="w-full md:w-80">
            <input
              type="text"
              placeholder="Search candidate..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black/10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="py-4 px-3 text-sm font-semibold text-gray-600">
                  Candidate
                </th>
                <th className="py-4 px-3 text-sm font-semibold text-gray-600">
                  Email
                </th>
                <th className="py-4 px-3 text-sm font-semibold text-gray-600">
                  Job
                </th>
                <th className="py-4 px-3 text-sm font-semibold text-gray-600">
                  Score
                </th>
                <th className="py-4 px-3 text-sm font-semibold text-gray-600">
                  Status
                </th>
                <th className="py-4 px-3 text-sm font-semibold text-gray-600 text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {shortlistedApplicants.length > 0 ? (
                shortlistedApplicants.map((applicant) => (
                  <tr
                    key={applicant.id}
                    className="border-b border-gray-50 hover:bg-gray-50 transition"
                  >
                    <td className="py-4 px-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                          {applicant.name.charAt(0)}
                        </div>

                        <div>
                          <p className="font-medium text-gray-800">
                            {applicant.name}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-3 text-gray-600">
                      {applicant.email}
                    </td>

                    <td className="py-4 px-3 text-gray-600">
                      {applicant.job_title || "N/A"}
                    </td>

                    <td className="py-4 px-3">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                        {applicant.score || 0}%
                      </span>
                    </td>

                    <td className="py-4 px-3">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        {applicant.status}
                      </span>
                    </td>

                    <td className="py-4 px-3 text-center">
                      <button
                        onClick={() => setSelectedApplicant(applicant)}
                        className="bg-black text-white px-4 py-2 rounded-xl hover:opacity-90 transition"
                      >
                        Invite Interview
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-10 text-gray-500"
                  >
                    No shortlisted applicants found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedApplicant && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl p-6 md:p-8 shadow-2xl max-h-[95vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">
                  Schedule Interview
                </h3>
                <p className="text-gray-500 mt-1">
                  Send interview invitation to shortlisted candidate.
                </p>
              </div>

              <button
                onClick={() => setSelectedApplicant(null)}
                className="text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>
            </div>

            <div className="bg-gray-50 rounded-2xl p-5 mb-6 space-y-3">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700 font-medium">
                  {selectedApplicant.name}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700">
                  {selectedApplicant.email}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700">
                  {selectedApplicant.job_title || "N/A"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Interview Date
                </label>

                <div className="relative">
                  <CalendarDays className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />

                  <input
                    type="date"
                    value={interviewDate}
                    onChange={(e) => setInterviewDate(e.target.value)}
                    className="w-full border border-gray-200 rounded-2xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-black/10"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Interview Time
                </label>

                <div className="relative">
                  <Clock3 className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />

                  <input
                    type="time"
                    value={interviewTime}
                    onChange={(e) => setInterviewTime(e.target.value)}
                    className="w-full border border-gray-200 rounded-2xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-black/10"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Meeting Link
              </label>

              <div className="relative">
                <Video className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />

                <input
                  type="text"
                  value={meetingLink}
                  onChange={(e) => setMeetingLink(e.target.value)}
                  placeholder="https://meet.google.com/..."
                  className="w-full border border-gray-200 rounded-2xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Interview Location
              </label>

              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />

                <input
                  type="text"
                  value={interviewLocation}
                  onChange={(e) => setInterviewLocation(e.target.value)}
                  placeholder="Google Meet / Office Address"
                  className="w-full border border-gray-200 rounded-2xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Additional Notes
              </label>

              <textarea
                rows={5}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Interview instructions, documents to bring, etc..."
                className="w-full border border-gray-200 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-black/10 resize-none"
              />
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-end">
              <button
                onClick={() => setSelectedApplicant(null)}
                className="px-6 py-3 rounded-2xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleScheduleInterview}
                disabled={loading}
                className="bg-black text-white px-6 py-3 rounded-2xl hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  "Sending Invitation..."
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Send Interview Invite
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
