import Icon from "./Icon";

const features = [
  {
    icon: "check",
    title: "Fresh Ingredients",
    description: "We source the freshest, highest quality ingredients from local farms and trusted suppliers.",
  },
  {
    icon: "tag",
    title: "Best Prices",
    description: "Enjoy delicious meals at unbeatable prices with our daily deals and special offers.",
  },
  {
    icon: "heart",
    title: "Made with Love",
    description: "Every dish is prepared with passion and care by expert chefs who love what they do.",
  },
];

const Features = () => {
  return (
    <section className="mt-16 page-x py-16 lg:py-[72px] bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="grid lg:grid-cols-2 gap-x-6 gap-y-5 items-end mb-11">
        <h2 className="text-4xl lg:text-[52px] font-bold leading-[1.15] tracking-[-0.02em] text-gray-800">
          Why choose <span className="gradient-text">Tomato?</span>
        </h2>
        <p className="text-lg leading-relaxed text-gray-600 max-w-[460px]">
          We're your culinary companion, bringing exceptional dining right to your doorstep.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 fadeInUp">
        <div className="bg-coral rounded-[28px] overflow-hidden text-white grid sm:grid-cols-2">
          <div className="p-8 lg:p-9 flex flex-col gap-5">
            <div className="w-15 h-15 rounded-[18px] bg-white text-brand flex items-center justify-center">
              <Icon name="bolt" className="w-7 h-7" />
            </div>
            <h3 className="text-[28px] font-bold leading-tight">Lightning Fast Delivery</h3>
            <p className="text-[17px] leading-relaxed">
              Get your favorite food delivered in 30 minutes or less with our express delivery
              service.
            </p>
          </div>
          <img src="/food_32.png" alt="Bowl of cooked noodles" className="w-full h-64 sm:h-full object-cover" />
        </div>

        <div className="flex flex-col gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex-1 flex items-center gap-5 p-6 bg-white rounded-3xl shadow-card hover:shadow-xl transition-shadow duration-100"
            >
              <div className="w-15 h-15 shrink-0 rounded-[18px] bg-brand-soft text-brand flex items-center justify-center">
                <Icon name={feature.icon} className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-[19px] font-bold text-gray-800 mb-1">{feature.title}</h3>
                <p className="text-base leading-relaxed text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
