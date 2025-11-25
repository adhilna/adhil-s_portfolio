import { ProfileSidebar } from '@/components/ProfileSidebar';
import { AboutSection } from '@/components/AboutSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ContactSection } from '@/components/ContactSection';
import { AIChatWidget } from '@/components/AIChatWidget';

const Index = () => {
  return (
    <div className="min-h-screen bg-dark text-foreground relative">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
        <div className="lg:grid lg:grid-cols-[320px_1fr] xl:grid-cols-[360px_1fr] gap-6 lg:gap-8 items-start">
          
          {/* Sidebar / Profile Card (Sticky) */}
          <ProfileSidebar />

          {/* Main Content Area */}
          <div className="glass-panel rounded-[20px] relative overflow-hidden min-h-screen flex flex-col">
            
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md border-b border-white/5 px-4 sm:px-6 lg:px-8 xl:px-10 py-3 lg:py-4 flex justify-between items-center">
              <a href="#" className="text-xl font-bold font-sans tracking-tight text-white hover:text-primary transition-colors group">
                &lt;adhil<span className="text-primary group-hover:text-white transition-colors">.na</span>/&gt;
              </a>
              <ul className="hidden md:flex gap-8 text-sm font-medium">
                <li><a href="#about" className="text-gray-400 hover:text-primary transition-colors">About</a></li>
                <li><a href="#experience" className="text-gray-400 hover:text-primary transition-colors">Experience</a></li>
                <li><a href="#projects" className="text-gray-400 hover:text-primary transition-colors">Projects</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-primary transition-colors">Contact</a></li>
              </ul>
              <button className="md:hidden text-gray-300 hover:text-white">
                <i className="fas fa-bars text-lg"></i>
              </button>
            </nav>

            {/* Scrollable Content */}
            <div className="p-4 sm:p-6 lg:p-8 xl:p-10 space-y-12 lg:space-y-16 flex-grow">
              <AboutSection />
              <ExperienceSection />
              <ProjectsSection />
              <ContactSection />
            </div>
          </div>
        </div>
      </main>

      {/* AI Chat Widget */}
      <AIChatWidget />
    </div>
  );
};

export default Index;
