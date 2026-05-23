export function ApplicantsTab() {
  const applicants = [
    { id: 1, name: "Alice Brown", role: "Frontend Developer", status: "Shortlisted" },
    { id: 2, name: "David Wilson", role: "Backend Developer", status: "Applied" },
    { id: 3, name: "Emma Davis", role: "UI/UX Designer", status: "Rejected" },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="space-y-4">
        {applicants.map((app) => (
          <div
            key={app.id}
            className="flex justify-between items-center border-b pb-3"
          >
            <div>
              <p className="font-medium text-gray-800">{app.name}</p>
              <p className="text-sm text-gray-500">{app.role}</p>
            </div>

            <span
              className={`text-sm px-3 py-1 rounded-full ${
                app.status === "Shortlisted"
                  ? "bg-green-100 text-green-600"
                  : app.status === "Rejected"
                  ? "bg-red-100 text-red-500"
                  : "bg-yellow-100 text-yellow-600"
              }`}
            >
              {app.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}