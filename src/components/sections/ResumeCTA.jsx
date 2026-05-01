import resumePdf from "../../assets/Amarnathan_Frontend.pdf";

const ResumeCTA = () => {
  return (
    <section className="bg-primary py-section-gap text-center overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <h2 className="font-h2 text-h2 text-white mb-unit-md">
          Interested in working together?
        </h2>
        <p className="font-body-lg text-body-lg text-on-primary-container mb-unit-xl max-w-xl mx-auto">
          Check out my detailed career path and professional milestones by
          downloading my full resume.
        </p>
        <a
          href={resumePdf}
          download="Amarnathan_Frontend.pdf"
          className="inline-flex bg-white text-primary px-unit-xl py-4 rounded-xl font-h3 text-h3 shadow-xl transition-all active:scale-95 hover:bg-surface items-center gap-2 mx-auto"
        >
          <span className="material-symbols-outlined">download</span>
          Download Resume
        </a>
      </div>
    </section>
  );
};

export default ResumeCTA;
