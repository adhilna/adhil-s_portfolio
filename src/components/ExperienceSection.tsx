export const ExperienceSection = () => {
  return (
    <section id="experience">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white section-title">Resume Highlights</h2>
      </header>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
        {/* Experience */}
        <div>
          <h3 className="flex items-center gap-3 text-xl font-bold text-white mb-6">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-secondary">
              <i className="fas fa-briefcase text-sm"></i>
            </div>
            Experience
          </h3>
          <div className="relative border-l border-white/10 pl-6 ml-4 space-y-8">
            <div className="relative">
              <div className="absolute -left-[29px] w-3 h-3 bg-secondary rounded-full border-2 border-panel"></div>
              <h4 className="text-base font-bold text-white">Full Stack Developer Intern</h4>
              <span className="text-xs text-secondary mb-1 block">Sept 2024 — March 2025</span>
              <p className="text-sm text-gray-400 mb-2">Febno Technologies, Calicut</p>
              <ul className="text-xs text-gray-500 leading-relaxed list-disc list-outside ml-4 space-y-1">
                <li>Production-grade projects using Django & React.</li>
                <li>Implemented CI/CD with GitHub Actions.</li>
                <li>Worked on real-time communication & payments.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="flex items-center gap-3 text-xl font-bold text-white mb-6">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-primary">
              <i className="fas fa-graduation-cap text-sm"></i>
            </div>
            Education
          </h3>
          <div className="relative border-l border-white/10 pl-6 ml-4 space-y-8">
            <div className="relative">
              <div className="absolute -left-[29px] w-3 h-3 bg-primary rounded-full border-2 border-panel"></div>
              <h4 className="text-base font-bold text-white">Bachelor of Computer Applications</h4>
              <span className="text-xs text-primary mb-1 block">2021 — 2024</span>
              <p className="text-sm text-gray-400">Spurthy College, Bangalore University</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[29px] w-3 h-3 bg-primary rounded-full border-2 border-panel"></div>
              <h4 className="text-base font-bold text-white">AI Certification</h4>
              <span className="text-xs text-primary mb-1 block">During UG</span>
              <p className="text-sm text-gray-400">Keltron Certification</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
