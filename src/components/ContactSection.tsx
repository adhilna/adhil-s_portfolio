import { useState } from 'react';
import { toast } from 'sonner';
const GEMINI_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

export const ContactSection = () => {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isPolishing, setIsPolishing] = useState(false);

  const polishMessage = async () => {
    if (!message.trim()) {
      toast.error("Please enter a message first!");
      return;
    }

    setIsPolishing(true);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Rewrite the contact message for professionalism and politeness. Return only the improved message. Do not add explanations or options.
                Message: "${message}"`
              }]
            }]
          })
        }
      );

      const data = await response.json();
      const polishedText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
        data?.error?.message ||
        "Could not polish message.";
      if (!data.candidates) {
        console.error("Gemini error response:", data);
        toast.error("Could not polish message. Try again!");
        setIsPolishing(false);
        return;
      }


      // Animate the replacement
      const messageInput = document.getElementById('messageInput') as HTMLTextAreaElement;
      if (messageInput) {
        messageInput.style.opacity = '0.5';
        setTimeout(() => {
          setMessage(polishedText);
          messageInput.style.opacity = '1';
        }, 300);
      }

      toast.success("Message polished! ✨");
    } catch (error) {
      console.error("Polishing failed", error);
      toast.error("Could not polish message. Try again!");
    } finally {
      setIsPolishing(false);
    }
  };

  const handleSendEmail = () => {
    // Replace with your own contact email
    const recipient = "adhilchy11@gmail.com";

    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`,
      "_blank"
    );

    toast.success("Redirected to Gmail!");
  };


  return (
    <section id="contact">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white section-title">Contact</h2>
      </header>

      <div className="bg-white/5 rounded-2xl p-8 border border-white/5">
        <h3 className="text-xl font-bold text-white mb-6">Get In Touch</h3>
        <form onSubmit={handleSendEmail} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-primary focus:outline-none transition-colors"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-primary focus:outline-none transition-colors"
              required
            />
          </div>
          <div className="relative">
            <textarea
              id="messageInput"
              rows={4}
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-primary focus:outline-none transition-colors"
              style={{ transition: 'opacity 0.3s' }}
              required
            />
            <button
              type="button"
              onClick={polishMessage}
              disabled={isPolishing}
              className="absolute bottom-3 right-3 px-3 py-1.5 bg-accent/20 hover:bg-accent/40 text-accent text-xs rounded-lg transition-colors border border-accent/20 flex items-center gap-1 backdrop-blur-sm disabled:opacity-50"
            >
              <i className={`fas ${isPolishing ? 'fa-spinner fa-spin' : 'fa-magic'}`}></i>
              {isPolishing ? 'Polishing...' : 'Magic Polish ✨'}
            </button>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSendEmail}
              className="px-8 py-3 bg-gradient-to-r from-primary to-orange-600 text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2"
            >
              <i className="fas fa-paper-plane"></i> Send Message
            </button>

          </div>
        </form>
      </div>
    </section>
  );
};
