export const AboutSection = () => {
  return (
    <section id="about">
      <header className="mb-6">
        <h2 className="text-3xl font-bold text-white section-title">Professional Summary</h2>
      </header>
      <p className="text-gray-400 leading-relaxed mb-8">
        Full-stack developer with expertise in <span className="text-white font-medium">Django</span>, <span className="text-white font-medium">React</span>, and cloud deployment. 
        Currently building scalable web applications with real-time features, payment integration, and production deployment on AWS. 
        Proven ability to deliver end-to-end solutions from development to CI/CD automation.
      </p>

      <h3 className="text-xl font-bold text-white mb-6">Technical Expertise</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <div className="skill-card p-5 bg-white/5 rounded-xl border border-white/5 hover:border-primary/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <i className="fas fa-server text-primary text-2xl"></i>
          </div>
          <h4 className="text-white font-bold mb-2">Backend Development</h4>
          <p className="text-sm text-gray-400">Python, Django, DRF, PostgreSQL, Django Channels, JWT Authentication.</p>
        </div>

        <div className="skill-card p-5 bg-white/5 rounded-xl border border-white/5 hover:border-secondary/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-secondary/10 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <i className="fab fa-react text-secondary text-2xl"></i>
          </div>
          <h4 className="text-white font-bold mb-2">Frontend Development</h4>
          <p className="text-sm text-gray-400">React, Redux, Angular, JavaScript, HTML5, CSS3, Tailwind CSS.</p>
        </div>

        <div className="skill-card p-5 bg-white/5 rounded-xl border border-white/5 hover:border-accent/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <i className="fab fa-aws text-accent text-2xl"></i>
          </div>
          <h4 className="text-white font-bold mb-2">Cloud & DevOps</h4>
          <p className="text-sm text-gray-400">AWS (EC2, S3), NGINX, Systemd, GitHub Actions (CI/CD), Linux Administration.</p>
        </div>

        <div className="skill-card p-5 bg-white/5 rounded-xl border border-white/5 hover:border-green-500/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 group">
          <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <i className="fas fa-plug text-green-500 text-2xl"></i>
          </div>
          <h4 className="text-white font-bold mb-2">Integrations</h4>
          <p className="text-sm text-gray-400">WebSocket, Razorpay Integration, Real-time Communication, RESTful APIs.</p>
        </div>
      </div>
    </section>
  );
};
