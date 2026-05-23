import { FaUserPlus, FaBriefcase } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white text-center overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-72 h-72 bg-white rounded-full blur-3xl absolute top-[-50px] left-[-50px]"></div>
        <div className="w-72 h-72 bg-orange-400 rounded-full blur-3xl absolute bottom-[-50px] right-[-50px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
          Start Hiring Smarter Today 🚀
        </h2>

        <p className="text-blue-100 mb-10 text-lg">
          Join thousands of candidates and recruiters already using our platform
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          
          {/* Candidate Button */}
          <button className="flex items-center justify-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-xl hover:scale-105 transition duration-300">
            <FaUserPlus />
            Register as Candidate
          </button>

          {/* Recruiter Button */}
          <button className="flex items-center justify-center gap-2 bg-orange-500 text-white font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-xl hover:scale-105 hover:bg-orange-600 transition duration-300">
            <FaBriefcase />
            Register as Recruiter
          </button>
        </div>
      </div>
    </section>
  );
}