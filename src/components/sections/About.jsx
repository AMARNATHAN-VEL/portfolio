import profileImage from "../../assets/amarnathan_profile.jpg";

const About = () => {
  return (
    <section id="about" className="bg-surface-container-low py-section-gap">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center gap-unit-xl">
        <div className="w-full md:w-1/2">
          <img
            src={profileImage}
            alt="Amarnathan Professional Portrait"
            className="rounded-xl shadow-lg w-full aspect-square object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 space-y-unit-md">
          <h2 className="font-h2 text-h2 text-on-surface">
            Crafting Digital Excellence
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            With a deep passion for clean code and intuitive user interfaces, I
            specialize in bringing complex ideas to life through modern web
            technologies. My approach combines technical precision with a keen
            eye for design aesthetics.
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Over the years, I&apos;ve honed my skills in the React ecosystem,
            helping businesses scale their digital presence with performant and
            maintainable frontend architectures. I believe in the power of
            simple, functional design that delights users.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
