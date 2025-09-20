import { Github, Linkedin, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          Let&apos;s <span className="text-purple-400">Connect</span>
        </h2>

        <p className="text-xl text-gray-300 mb-4">
          I&apos;m currently looking to join a cross-functional team that values
          improving people&apos;s lives
        </p>
        <p className="text-gray-400 mb-12">
          through accessible design. or have a project in mind? Let&apos;s
          connect.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-12">
          <a
            href="mailto:workwithsataurah@gmail.com"
            className="flex items-center space-x-3 text-lg hover:text-purple-400 transition-colors duration-300 group"
          >
            <Mail className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            <span>workwithsataurah@gmail.com</span>
          </a>
        </div>

        <div className="flex justify-center space-x-6">
          {[
            { icon: Github, href: "#", label: "GitHub" },
            { icon: Linkedin, href: "#", label: "LinkedIn" },
            {
              icon: Mail,
              href: "mailto:workwithsataurah@gmail.com",
              label: "Email",
            },
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="w-12 h-12 bg-gray-800 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg group"
              aria-label={social.label}
            >
              <social.icon className="w-6 h-6 group-hover:text-white transition-colors duration-300" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
