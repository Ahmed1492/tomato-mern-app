import Icon from "./Icon";

const stats = [
  { value: "1000+", label: "Happy customers" },
  { value: "50+", label: "Menu items" },
  { value: "4.9★", label: "Average rating" },
];

const Header = () => {
  return (
    <div className="bg-coral relative overflow-hidden rounded-[32px] text-white shadow-[0_25px_60px_rgba(212,63,63,0.25)] lg:min-h-[640px]">
      <div className="relative z-10 max-w-[720px] px-6 pt-12 pb-10 md:px-12 lg:py-16 xl:px-16 flex flex-col gap-7 slideInLeft">
        <h1 className="text-[2.6rem] sm:text-6xl xl:text-[78px] font-extrabold leading-[1.04] tracking-[-0.03em]">
          Order your
          <span className="block whitespace-nowrap text-yellow-300">favorite food</span>
          <span className="block text-[0.66em] font-light leading-[1.3] tracking-[-0.01em]">
            delivered fast
          </span>
        </h1>

        <p className="text-lg leading-relaxed max-w-[480px] lg:max-w-[360px] xl:max-w-[480px]">
          From comfort classics to exotic cuisines, we bring restaurant-quality meals straight to
          your doorstep.
        </p>

        <div className="flex flex-wrap gap-3.5">
          <a
            href="#food-display"
            className="group inline-flex items-center gap-2.5 min-h-14 px-8 rounded-full bg-white text-gray-800 font-semibold text-[17px] shadow-xl hover:bg-yellow-300 transition-colors duration-100"
          >
            Order Now
            <Icon name="arrowRight" className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#explore-menu"
            className="inline-flex items-center min-h-14 px-8 rounded-full border-2 border-white/60 font-semibold text-[17px] hover:bg-white/10 hover:border-white transition-colors duration-100"
          >
            See the menu
          </a>
        </div>

        <dl className="flex flex-wrap gap-x-11 gap-y-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-[15px]">{stat.label}</dt>
              <dd className="text-[28px] leading-snug font-bold text-yellow-300">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Plate: sits below the text on small screens, runs off the corner on large ones */}
      <div className="relative h-[250px] sm:h-[340px] lg:h-auto lg:static fadeIn">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 lg:left-auto lg:translate-x-0 lg:top-auto lg:-right-16 lg:-bottom-16 xl:-right-6 xl:-bottom-36 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] lg:w-[380px] lg:h-[380px] xl:w-[min(610px,42vw)] xl:h-[min(610px,42vw)]">
          <div className="absolute -inset-[7.4%] rounded-full bg-white/15" />
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <img
              src="/header_img.png"
              alt="Salmon with roasted broccoli and quinoa"
              className="absolute max-w-none w-[209%] -left-[54.1%] -top-[5.9%]"
            />
          </div>
          <div className="absolute z-10 left-5 top-3 lg:left-[22%] lg:-top-8 xl:left-[1.5%] xl:top-[4.5%] flex items-center gap-3 rounded-[20px] bg-white px-5 py-3.5 text-[15px] font-semibold leading-snug text-gray-800 shadow-lg">
            <Icon name="bolt" className="w-6 h-6 text-brand" />
            <span>
              30 minutes
              <br />
              or less
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
