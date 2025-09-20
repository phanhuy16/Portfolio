const About = () => {
  const skills = [
    { name: "React", level: 90, icon: "⚛️" },
    { name: "TypeScript", level: 85, icon: "📘" },
    { name: "Node.js", level: 80, icon: "🟢" },
    { name: "Python", level: 75, icon: "🐍" },
    { name: "AWS", level: 70, icon: "☁️" },
    { name: "Docker", level: 65, icon: "🐳" },
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Skills Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">
            Technical <span className="text-purple-400">Skills</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 group"
              >
                <div className="flex items-center mb-4">
                  <span className="text-2xl mr-3">{skill.icon}</span>
                  <span className="text-lg font-semibold">{skill.name}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000 group-hover:shadow-lg group-hover:shadow-purple-500/25"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-400 mt-2 block">
                  {skill.level}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Current Status */}
        <div className="text-center bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
          <p className="text-gray-300 mb-4">
            I&apos;m currently looking to join a{" "}
            <span className="text-purple-400">cross-functional</span> team
          </p>
          <p className="text-gray-400 mb-6">
            that values improving people&apos;s lives through accessible design
          </p>
          <div className="flex justify-center space-x-4">
            {[
              "React",
              "TypeScript",
              "Node.js",
              "Python",
              "AWS",
              "Docker",
              "GraphQL",
              "MongoDB",
            ].map((tech, index) => (
              <span
                key={index}
                className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center text-xs hover:bg-purple-500/20 transition-colors duration-300 cursor-pointer"
                title={tech}
              >
                {tech.charAt(0)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
