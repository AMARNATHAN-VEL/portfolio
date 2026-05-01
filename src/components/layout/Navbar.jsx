import { useEffect, useState } from "react";
import resumePdf from "../../assets/Amarnathan_Frontend.pdf";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("#projects");

  useEffect(() => {
    const handleHashChange = () => {
      setActiveLink(window.location.hash || "#projects");
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm antialiased text-sm font-medium">
      <div className="flex justify-between items-center max-w-[1200px] mx-auto px-6 h-16">
        <a
          href="#"
          className="flex items-center gap-3 hover:text-indigo-600 transition-colors"
        >
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Amarnathan
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => {
            const isActive = href === activeLink;
            return (
              <a
                key={href}
                href={href}
                onClick={() => setActiveLink(href)}
                className={`transition-all duration-200 py-1 ${
                  isActive
                    ? "text-indigo-600 border-b-2 border-indigo-600"
                    : "text-slate-600 hover:text-indigo-500"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={resumePdf}
            download="Amarnathan_Frontend.pdf"
            className="hidden md:inline-flex px-4 py-2 text-indigo-600 hover:text-indigo-500 transition-colors font-medium"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="bg-primary text-on-primary px-6 py-2 rounded-lg font-medium transition-all active:scale-95 shadow-sm hover:opacity-90"
          >
            Hire Me
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
