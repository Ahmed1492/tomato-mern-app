import { useState } from "react";
import Icon from "./Icon";

// `highlight` is the part of the quote shown in the brand colour.
const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Food Blogger",
    before: "",
    highlight: "The quality of food and speed of delivery is absolutely amazing!",
    after: " I've been ordering from Tomato for months and they never disappoint.",
  },
  {
    name: "Mike Chen",
    role: "Software Engineer",
    before: "As someone who works long hours, ",
    highlight: "Tomato has been a lifesaver.",
    after: " Fresh, delicious meals delivered right to my office!",
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Manager",
    before: "The variety of cuisines available is incredible. From Italian to Asian, ",
    highlight: "everything is prepared to perfection.",
    after: "",
  },
  {
    name: "David Kim",
    role: "Student",
    before: "Great prices for students and ",
    highlight: "the food quality is restaurant-level.",
    after: " Highly recommend to everyone!",
  },
];

const stats = [
  { label: "Happy customers", value: "1000+" },
  { label: "Menu items", value: "50+" },
  { label: "Service", value: "24/7" },
];

const initials = (name) => name.split(" ").map((part) => part[0]).join("");

const Testimonials = () => {
  const [current, setCurrent] = useState(1);

  const move = (step) => setCurrent((p) => (p + step + testimonials.length) % testimonials.length);

  return (
    <section className="page-x py-16 lg:py-[72px] bg-white">
      <h2 className="sr-only">What our customers say</h2>
      <div className="grid lg:grid-cols-[2fr_1fr] gap-12 xl:gap-[72px] items-center">
        <div className="relative">
          {/* Every quote shares one grid cell so the height never jumps between them */}
          <div className="grid" aria-live="polite">
            {testimonials.map((item, index) => (
              <figure
                key={item.name}
                aria-hidden={index !== current}
                className={`[grid-area:1/1] flex flex-col justify-between gap-8 transition-opacity duration-100 ${
                  index === current ? "opacity-100" : "opacity-0 invisible"
                }`}
              >
                <div className="flex flex-col gap-8">
                  <div role="img" aria-label="5 out of 5 stars" className="flex gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} aria-hidden="true" className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-[26px] lg:text-[34px] xl:text-[40px] font-semibold leading-[1.32] tracking-[-0.015em] text-gray-800 text-pretty">
                    “{item.before}
                    <span className="gradient-text">{item.highlight}</span>
                    {item.after}”
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-4 pr-32">
                  <span
                    aria-hidden="true"
                    className="w-16 h-16 shrink-0 rounded-full bg-brand-soft text-brand-dark text-xl font-bold flex items-center justify-center"
                  >
                    {initials(item.name)}
                  </span>
                  <span>
                    <span className="block text-lg font-bold text-gray-800">{item.name}</span>
                    <span className="block text-[15px] text-gray-600">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="absolute right-0 bottom-1.5 flex gap-3">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => move(-1)}
              className="w-13 h-13 rounded-full bg-white text-gray-800 shadow-card flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors duration-100"
            >
              <Icon name="chevronLeft" />
            </button>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => move(1)}
              className="btn-primary w-13 h-13 rounded-full text-white flex items-center justify-center cursor-pointer"
            >
              <Icon name="chevronRight" />
            </button>
          </div>
        </div>

        <div className="bg-brand-panel rounded-[32px] text-white px-8 py-10 lg:px-10 lg:py-11 flex flex-col gap-7">
          <div>
            <div className="text-7xl lg:text-[88px] font-extrabold leading-none tracking-[-0.04em]">4.9</div>
            <div className="text-lg mt-2.5">Average rating</div>
          </div>
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline justify-between border-t border-white/40 pt-4.5">
              <span className="text-[17px]">{stat.label}</span>
              <span className="text-[26px] leading-snug font-bold">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
