import { useState } from "react";

const Testimonials = () => {
  const [reviews] = useState([
    {
      id: 1,
      quote:
        "The ecommerce site for Ganapathy Cloth Shop looks clean, loads fast, and converts well. The design and checkout flow were exactly what we needed.",
      initials: "GC",
      name: "Ganapathy",
      role: "Owner, Ganapathy Cloth Shop",
    },
    {
      id: 2,
      quote:
        "The personal todo app is simple, reliable, and easy to use. It helped me stay organized every day, and the UI is very polished.",
      initials: "HR",
      name: "HariRam",
      role: "Personal Project Client",
    },
  ]);

  return (
    <section
      id="testimonials"
      className="py-section-gap max-w-[1200px] mx-auto px-6"
    >
      <div className="text-center mb-unit-xl">
        <h2 className="font-h2 text-h2 text-on-surface">Client Feedback</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-unit-sm">
          What partners say about our collaboration
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-element-gap">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-surface-container p-unit-lg rounded-xl border border-outline-variant relative"
          >
            <span className="material-symbols-outlined text-primary-container absolute -top-4 -left-4 text-4xl opacity-20">
              format_quote
            </span>
            <p className="font-body-lg text-body-lg italic text-on-surface-variant mb-unit-lg">
              &quot;{review.quote}&quot;
            </p>
            <div className="flex items-center gap-unit-md">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                {review.initials}
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface">
                  {review.name}
                </p>
                <p className="text-caption text-on-surface-variant">
                  {review.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
