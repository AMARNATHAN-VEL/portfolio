import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = `New message from ${name || email}`;
    const body = `Name: ${name}\nEmail: ${email}\nMobile: ${phone}\n\n${message}`;
    window.location.href = `mailto:amarnathanvel@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="bg-surface py-section-gap">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-unit-xl">
          <div className="space-y-unit-lg">
            <h2 className="font-h2 text-h2 text-on-surface">
              Let&apos;s Build Something Great
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to be part of your visions.
            </p>

            <div className="space-y-unit-md mt-unit-xl">
              <div className="flex items-center gap-unit-md group">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-all">
                  <span className="material-symbols-outlined">phone</span>
                </div>
                <div>
                  <p className="text-caption text-on-surface-variant">Mobile</p>
                  <p className="font-label-md text-label-md text-on-surface">
                    +91 9943649329
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-unit-md group">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-all">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="text-caption text-on-surface-variant">Email</p>
                  <a
                    href="mailto:amarnathanvel@gmail.com"
                    className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors"
                  >
                    amarnathanvel@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-unit-md group">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-all">
                  <span className="material-symbols-outlined">link</span>
                </div>
                <div>
                  <p className="text-caption text-on-surface-variant">
                    LinkedIn
                  </p>
                  <a
                    href="https://www.linkedin.com/in/amarnathanvel"
                    target="_blank"
                    rel="noreferrer"
                    className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors"
                  >
                    amarnathanvel
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-unit-md group">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-all">
                  <span className="material-symbols-outlined">code</span>
                </div>
                <div>
                  <p className="text-caption text-on-surface-variant">GitHub</p>
                  <a
                    href="https://github.com/AMARNATHAN-VEL"
                    target="_blank"
                    rel="noreferrer"
                    className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors"
                  >
                    AMARNATHAN-VEL
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-surface-container-lowest p-unit-lg rounded-xl border border-outline-variant shadow-sm space-y-unit-md"
          >
            <div>
              <label className="font-label-md text-label-md text-on-surface-variant mb-1 block">
                Full Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="font-label-md text-label-md text-on-surface-variant mb-1 block">
                Email Address
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="email@example.com"
                className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="font-label-md text-label-md text-on-surface-variant mb-1 block">
                Mobile Number
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                placeholder="+91 9999999999"
                className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="font-label-md text-label-md text-on-surface-variant mb-1 block">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="How can I help you?"
                className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-on-primary py-4 rounded-lg font-h3 text-body-md shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
