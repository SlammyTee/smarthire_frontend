import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      text: "This platform streamlined our hiring process!",
      name: "HR Manager",
      role: "Tech Company",
    },
    {
      text: "I found my dream job easily!",
      name: "Job Seeker",
      role: "Frontend Developer",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-200 text-center">
      {/* Header */}
      <div className="max-w-2xl mx-auto mb-12 px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          What Our Users Say
        </h2>
        <p className="text-gray-600 mt-3">
          Real feedback from people who have used our platform
        </p>
      </div>

      {/* Testimonials */}
      <div className="grid md:grid-cols-2 gap-8 px-6 max-w-5xl mx-auto">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-left relative"
          >
            {/* Quote Icon */}
            <FaQuoteLeft className="text-blue-500 text-2xl mb-4" />

            {/* Text */}
            <p className="text-gray-700 leading-relaxed mb-6">
              "{item.text}"
            </p>

            {/* User Info */}
            <div className="border-t pt-4">
              <p className="font-semibold text-gray-800">{item.name}</p>
              <p className="text-sm text-gray-500">{item.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}