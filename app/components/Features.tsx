import {
  FileText,
  Brain,
  BarChart3,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    title: "Automated Resume Scanning",
    desc: "Quickly analyze and extract key information from resumes.",
    icon: FileText,
  },
  {
    title: "AI Semantic Matching",
    desc: "Match candidates using intelligent contextual understanding.",
    icon: Brain,
  },
  {
    title: "Candidate Ranking",
    desc: "Automatically rank applicants based on relevance and skills.",
    icon: BarChart3,
  },
  {
    title: "Bias-Free Hiring",
    desc: "Ensure fair evaluation by eliminating sensitive attributes.",
    icon: ShieldCheck,
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-12 text-gray-800">
        Our Key Features
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6 max-w-7xl mx-auto">
        {features.map((feature, i) => {
          const Icon = feature.icon;

          return (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 group"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-full group-hover:bg-blue-600 group-hover:text-white transition">
                  <Icon size={28} />
                </div>
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg text-gray-800 mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500">
                {feature.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}