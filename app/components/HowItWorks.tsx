export default function HowItWorks() {
  const candidateSteps = [
    "Create Profile",
    "Upload Resume",
    "Apply for Jobs",
    "Get Ranked",
  ];

  const employerSteps = [
    "Post a Job",
    "Receive Applications",
    "View Ranked Candidates",
    "Select Best Fit",
  ];

  return (
    <section className="py-20 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-12 text-gray-800">
        How It Works
      </h2>

      <div className="grid md:grid-cols-2 gap-10 px-6 max-w-6xl mx-auto">
        
        {/* Candidates */}
        <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-lg transition">
          <div className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full mb-6 font-semibold">
            For Candidates
          </div>

          <div className="space-y-4">
            {candidateSteps.map((step, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg hover:bg-blue-50 transition"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full font-bold">
                  {index + 1}
                </div>
                <p className="text-gray-700 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Employers */}
        <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-lg transition">
          <div className="inline-block bg-orange-500 text-white px-6 py-2 rounded-full mb-6 font-semibold">
            For Employers
          </div>

          <div className="space-y-4">
            {employerSteps.map((step, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg hover:bg-orange-50 transition"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-orange-500 text-white rounded-full font-bold">
                  {index + 1}
                </div>
                <p className="text-gray-700 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}