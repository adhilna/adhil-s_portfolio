export const ProjectsSection = () => {
  const projects = [
    {
      title: "SkillConnect",
      category: "Freelancing Platform",
      categoryColor: "text-primary",
      description: "Django, React, AWS, WebSockets, Razorpay.",
      image: "/skillconnect_img.png",
      github: "https://github.com/adhilna/skillconnect",
      live: "https://skillconnect.buzz/"
    },
    {
      title: "To-Do List App",
      category: "Productivity",
      categoryColor: "text-secondary",
      description: "React, Django Rest Framework, JWT Auth.",
      image: "/todo_img.png",
      github: "https://github.com/adhilna/To-Do",
      linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7351482356974641152/"
    },
    {
      title: "QR Generator",
      category: "Utility Tool",
      categoryColor: "text-accent",
      description: "Django, Tailwind CSS, QR Code Generation.",
      image: "/qr_img.png",
      github: "https://github.com/adhilna/Menu-QR-generator",
      live: "https://menu-qr-generator.onrender.com/"
    },
    {
      title: "Netflix UI Clone",
      category: "Frontend Design",
      categoryColor: "text-gray-400",
      description: "HTML, CSS, Bootstrap responsive design.",
      // customBg: "bg-black flex items-center justify-center",
      // customContent: <h3 className="text-3xl font-bold text-red-600 tracking-tighter">NETFLIX</h3>,
      image: "/netflix_img.png",
      live: "https://netflixclone-eight-snowy.vercel.app/"
    },
    {
      title: "WeatherY",
      category: "API Integration",
      categoryColor: "text-blue-400",
      description: "Real-time weather data with OpenWeather API.",
      // customBg: "bg-blue-900 flex items-center justify-center",
      // customContent: <i className="fas fa-cloud-sun text-4xl text-white"></i>,
      image: "/weather_img.png",
      live: "https://weather-y.vercel.app"
    },
    {
      title: "University Website",
      category: "Frontend Design",
      categoryColor: "text-gray-400",
      description: "Responsive design with HTML & CSS.",
      // customBg: "bg-gray-700 flex items-center justify-center",
      // customContent: <i className="fas fa-university text-4xl text-white"></i>,
      image: "/university_img.png",
      live: "https://university-demo-2psv.vercel.app"
    }
  ];

  return (
    <section id="projects">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white section-title">Key Projects</h2>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
        {projects.map((project, index) => (
          <div key={index} className="group relative rounded-xl overflow-hidden cursor-pointer bg-white/5 border border-white/5 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
            <div className={`h-40 ${project.customBg || 'bg-gray-800 relative'}`}>
              {project.customContent ? (
                project.customContent
              ) : (
                <>
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/ group-hover:bg-black/20 transition-colors"></div>
                </>
              )}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-white">{project.title}</h3>
              <p className={`text-xs ${project.categoryColor} mb-2`}>{project.category}</p>
              <p className="text-xs text-gray-400 line-clamp-2 mb-3">{project.description}</p>
              <div className="flex gap-4">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-white hover:text-primary">
                    <i className="fab fa-github"></i> Code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-white hover:text-primary">
                    <i className="fas fa-external-link-alt"></i> Live
                  </a>
                )}
                {project.linkedin && (
                  <a href={project.linkedin} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-white hover:text-primary">
                    <i className="fab fa-linkedin"></i> LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
