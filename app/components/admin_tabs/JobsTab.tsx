export function JobsTab() {
  const jobs = [
    { id: 1, title: "Frontend Developer", company: "Tech Corp", applicants: 15 },
    { id: 2, title: "Backend Developer", company: "Innovate Ltd", applicants: 10 },
    { id: 3, title: "UI/UX Designer", company: "DesignHub", applicants: 8 },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="flex justify-between items-center border rounded-lg p-4 hover:shadow transition"
          >
            <div>
              <h3 className="font-semibold text-gray-800">{job.title}</h3>
              <p className="text-sm text-gray-500">{job.company}</p>
              <p className="text-sm text-gray-400">
                {job.applicants} Applicants
              </p>
            </div>

            <button className="text-blue-600 hover:underline text-sm">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}