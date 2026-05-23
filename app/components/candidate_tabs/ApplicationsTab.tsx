"use client";

import { useEffect, useState } from "react";

type ApplicationTabProps = {
  application: {
    id: string | number;
    job: {
      id: string | number;
      title: string;
    };
    score?: number;
    applied_at: string;
    status?: string;
  }[];
};

export default function ApplicationsTab({ application }: ApplicationTabProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay or wait for data presence
    if (application) {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 500); // small delay for better UX

      return () => clearTimeout(timer);
    }
  }, [application]);

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center">
        <div className="animate-pulse text-gray-500">
          Loading applications...
        </div>
      </div>
    );
  }

  if (!application || application.length === 0) {
    return (
      <div className="p-4 text-gray-500">
        You have not applied to any jobs yet.
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="grid gap-4">
        {application.map((app) => (
          <div
            key={app.id}
            className="border rounded-xl p-4 shadow-sm bg-white hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold">{app.job.title}</h3>

            <div className="text-sm text-gray-500 mt-1">
              Applied on:{" "}
              {new Date(app.applied_at).toLocaleDateString()}
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span
                className={`px-3 py-1 text-sm rounded-full font-medium ${
                  app.status === "Shortlisted"
                    ? "bg-green-100 text-green-700"
                    : app.status === "Rejected"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {app.status ?? "Pending"}
              </span>

              <span className="text-sm text-gray-600">
                Score: {app.score ?? "N/A"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}