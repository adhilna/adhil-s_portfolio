import { useEffect, useState, useRef } from 'react';

const TECH_WORDS = [
  "PYTHON",
  "DJANGO",
  "DJANGO REST FRAMEWORK",
  "FASTAPI",
  "POSTGRESQL",
  "REDIS",
  "CELERY",
  "WEBSOCKETS",
  "DJANGO CHANNELS",
  "REACT",
  "VITE",
  "NGINX",
  "AWS",
  "GCP",
  "DOCKER",
  "AI INTEGRATION",
  "LLM BASICS",
  "REST API",
  "GIT",
  "LINUX",
  "DEPLOYMENT"
];

export const ProfileSidebar = () => {
  const [typedText, setTypedText] = useState("");
  const [activeKeys, setActiveKeys] = useState<number[]>([]);
  const wordIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const isDeletingRef = useRef(false);

  useEffect(() => {
    const typeLoop = () => {
      const currentWord = TECH_WORDS[wordIndexRef.current];

      if (isDeletingRef.current) {
        setTypedText(currentWord.substring(0, charIndexRef.current - 1));
        charIndexRef.current--;
        randomKeyPress();
      } else {
        setTypedText(currentWord.substring(0, charIndexRef.current + 1));
        charIndexRef.current++;
        randomKeyPress();
      }

      let typeSpeed = isDeletingRef.current ? 50 : 150;

      if (!isDeletingRef.current && charIndexRef.current === currentWord.length) {
        isDeletingRef.current = true;
        typeSpeed = 2000;
      } else if (isDeletingRef.current && charIndexRef.current === 0) {
        isDeletingRef.current = false;
        wordIndexRef.current = (wordIndexRef.current + 1) % TECH_WORDS.length;
        typeSpeed = 500;
      }

      setTimeout(typeLoop, typeSpeed);
    };

    const randomKeyPress = () => {
      const randomKey = Math.floor(Math.random() * 18);
      setActiveKeys([randomKey]);
      setTimeout(() => setActiveKeys([]), 150);
    };

    typeLoop();
  }, []);

  return (
    <aside className="glass-panel rounded-[20px] p-6 lg:p-8 xl:p-10 lg:sticky lg:top-8 mb-8 lg:mb-0 text-center relative overflow-hidden">
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>

      {/* Keyboard Animation Area */}
      <div className="relative w-full h-48 mx-auto mb-2 flex flex-col items-center justify-center">
        {/* Typing Screen */}
        <div className="mb-6 h-8 flex items-center justify-center bg-black/40 px-4 py-1 rounded-lg border border-white/5">
          <span className="text-gray-500 mr-2 text-xs">@adhil:~#</span>
          <span className="font-mono text-lg font-bold text-primary tracking-widest">{typedText}</span>
          <span className="w-2 h-5 bg-secondary animate-pulse ml-1"></span>
        </div>

        {/* 3D Keyboard Grid */}
        <div className="keyboard-base grid grid-cols-6 gap-2 p-3 bg-black/20 rounded-xl border border-white/5 shadow-2xl">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className={`key w-8 h-8 rounded ${activeKeys.includes(i) ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>

      <h1 className="text-2xl font-bold text-white font-sans mb-2">Adhil NA</h1>
      <div className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-gray-400 mb-6 border border-white/5">
        Full Stack Developer
      </div>

      {/* Contact Info List */}
      <div className="space-y-4 text-left mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-primary border border-white/5">
            <i className="fas fa-envelope text-xs"></i>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide">Email</p>
            <a href="mailto:adhilchy11@gmail.com" className="text-xs text-white hover:text-primary transition-colors truncate block w-40">
              adhilchy11@gmail.com
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-secondary border border-white/5">
            <i className="fas fa-phone-alt text-xs"></i>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide">Phone</p>
            <a href="tel:+919539672487" className="text-xs text-white hover:text-primary transition-colors">
              +91 9539672487
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-accent border border-white/5">
            <i className="fas fa-map-marker-alt text-xs"></i>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide">Home Location</p>
            <p className="text-xs text-white">Kerala, India</p>
          </div>
        </div>
      </div>

      {/* Socials */}
      <div className="flex justify-center gap-4 mb-8">
        <a href="https://github.com/adhilna" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
          <i className="fab fa-github text-lg"></i>
        </a>
        <a href="https://www.linkedin.com/in/adhil-na-a83154339/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">
          <i className="fab fa-linkedin text-lg"></i>
        </a>
      </div>

      <a
        href="/Adhil's_cv.pdf"
        download
        className="block w-full py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-black font-bold text-sm shadow-lg shadow-orange-500/20 hover:scale-[1.02] transition-transform"
      >
        <i className="fas fa-download mr-2"></i> Download CV
      </a>
    </aside>
  );
};
