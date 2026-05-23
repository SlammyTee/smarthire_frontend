"use client";

import {
  FaClock,
  FaInbox,
  FaArrowUp,
} from "react-icons/fa";

type DashboardTabProps = {
  stats: {
    title: string;
    value: number | string;
    icon: React.ReactNode;
  }[];
  recentActivities: {
    id: number;
    name: string;
    action: string;
    date: string;
  }[];
};

export default function DashboardTab({
  stats,
  recentActivities,
}: DashboardTabProps) {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="relative overflow-hidden bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full -mr-10 -mt-10"></div>

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">
                  {stat.title}
                </p>

                <h3 className="text-3xl font-bold text-gray-800 mt-1">
                  {stat.value}
                </h3>

                <div className="flex items-center gap-1 mt-3 text-green-600 text-sm font-medium">
                  <FaArrowUp className="text-xs" />
                  Active
                </div>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 text-2xl shadow-sm">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              <FaClock />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                Recent Activities
              </h2>

              <p className="text-sm text-gray-500">
                Latest actions across the system
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium">
            {recentActivities.length} Activities
          </span>
        </div>

        {/* Activities Table */}
        {recentActivities.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    User
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Action
                  </th>

                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Date
                  </th>
                </tr>
              </thead>

              <tbody>
                {recentActivities.map((act) => (
                  <tr
                    key={act.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    {/* User */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
                          {act.name.charAt(0)}
                        </div>

                        <div>
                          <p className="font-medium text-gray-800">
                            {act.name}
                          </p>

                          <p className="text-xs text-gray-500">
                            System User
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-sm font-medium">
                        {act.action}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {act.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <FaInbox className="text-3xl text-gray-400" />
            </div>

            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No Recent Activities
            </h3>

            <p className="text-gray-500 text-sm max-w-md">
              Activities performed by users, recruiters, and
              administrators will appear here once actions are made
              within the system.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}