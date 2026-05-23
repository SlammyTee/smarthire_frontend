import { MapPin, Briefcase } from "lucide-react";

const jobs = [
  {
    title: "Software Engineer",
    company: "TechCorp",
    location: "New York, NY",
  },
  {
    title: "Marketing Specialist",
    company: "Creative Inc",
    location: "San Francisco, CA",
  },
  {
    title: "Data Analyst",
    company: "FinBiz Solutions",
    location: "Chicago, IL",
  },
];

export default function Jobs() {
  return (
    <section className="py-20 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-12 text-gray-800">
        Latest Job Openings
      </h2>

      <div className="max-w-4xl mx-auto space-y-6 px-6">
        {jobs.map((job, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition"
          >
            {/* Job Info */}
            <div className="text-left">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Briefcase size={18} className="text-blue-600" />
                {job.title}
              </h3>

              <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                <span>{job.company}</span>
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {job.location}
                </span>
              </div>
            </div>

            {/* Apply Button */}
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-xl shadow hover:scale-105 transition">
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}