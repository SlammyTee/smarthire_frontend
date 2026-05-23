export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-500 text-white py-20 px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-10">
        
        <div>
          <h1 className="text-4xl font-bold mb-4">
            Smart Recruitment Powered by AI
          </h1>
          <p className="mb-6">
            Automate resume screening, rank candidates, and hire the best talent faster.
          </p>

          <div className="flex gap-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold">
              Find Jobs
            </button>
            <button className="bg-orange-500 px-6 py-3 rounded-xl font-semibold">
              Post a Job
            </button>
          </div>
        </div>

        <div>
          <img
            src="/hero.png"
            alt="AI Recruitment"
            className="rounded-xl"
          />
        </div>

      </div>
    </section>
  );
}