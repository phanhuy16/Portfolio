const Experience = () => {
  const workExperience = [
    {
      title: "Senior Software Engineer",
      company: "TechCorp",
      period: "2022 - Present",
      description:
        "Leading frontend development and mentoring junior developers",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      period: "2020 - 2022",
      description: "Built scalable web applications using modern technologies",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Frontend Developer",
      company: "WebStudio",
      period: "2018 - 2020",
      description: "Developed responsive websites and improved user experience",
      color: "from-green-500 to-teal-500",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-800/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Work <span className="text-purple-400">Experience</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workExperience.map((job, index) => (
            <div
              key={index}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r ${job.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}
              ></div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-400 transition-colors duration-300">
                  {job.title}
                </h3>
                <p className="text-purple-400 mb-2">{job.company}</p>
                <p className="text-gray-400 mb-4">{job.period}</p>
                <p className="text-gray-300">{job.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
