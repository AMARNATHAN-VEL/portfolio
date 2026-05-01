const Footer = () => {
  return (
    <footer className="w-full py-12 bg-slate-50 border-t border-slate-200">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-[1200px] mx-auto px-6 gap-4">
        <p className="text-sm text-slate-500">
          © 2026 Amarnathan. Built with React & Tailwind.
        </p>
        <div className="flex gap-6">
          <a
            className="text-slate-500 hover:text-indigo-600 transition-colors opacity-80 hover:opacity-100"
            href="https://www.linkedin.com/in/amarnathanvel"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="text-slate-500 hover:text-indigo-600 transition-colors opacity-80 hover:opacity-100"
            href="https://github.com/AMARNATHAN-VEL"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-slate-500 hover:text-indigo-600 transition-colors opacity-80 hover:opacity-100"
            href="mailto:amarnathanvel@gmail.com"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
