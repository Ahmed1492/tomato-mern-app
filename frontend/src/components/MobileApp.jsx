import Icon from "./Icon";

const stores = [
  {
    small: "Get it on",
    name: "Google Play",
    path: "M5 3.2v17.6c0 .6.7 1 1.2.7l14.3-8.6c.6-.4.6-1.4 0-1.8L6.2 2.5C5.7 2.2 5 2.6 5 3.2z",
  },
  {
    small: "Download on the",
    name: "App Store",
    path: "M17.05 12.54c-.03-2.8 2.29-4.15 2.39-4.21-1.3-1.9-3.33-2.17-4.05-2.2-1.72-.17-3.36 1.02-4.24 1.02-.87 0-2.22-.99-3.65-.96-1.88.03-3.61 1.09-4.58 2.77-1.95 3.39-.5 8.41 1.4 11.16.93 1.35 2.04 2.86 3.5 2.81 1.4-.06 1.93-.91 3.63-.91s2.17.91 3.66.88c1.51-.03 2.47-1.38 3.39-2.73 1.07-1.57 1.51-3.09 1.54-3.17-.03-.01-2.96-1.13-2.99-4.46zM14.27 4.32c.77-.94 1.3-2.24 1.15-3.54-1.12.05-2.47.74-3.27 1.68-.72.83-1.35 2.16-1.18 3.44 1.25.09 2.52-.64 3.3-1.58z",
  },
];

// Sample content for the phone illustration
const quickOrder = [
  { name: "Somen Noodles", price: 20, image: "/food_31.png" },
  { name: "Greek salad", price: 12, image: "/food_1.png" },
  { name: "Butterscotch Cake", price: 20, image: "/food_19.png" },
];

const Phone = () => (
  <div
    aria-hidden="true"
    className="w-[300px] h-[600px] rounded-[46px] bg-gray-900 p-[9px] shadow-[0_30px_60px_rgba(17,24,39,0.28)]"
  >
    <div className="relative h-full rounded-[38px] overflow-hidden bg-white">
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-21 h-[22px] rounded-xl bg-gray-900" />
      <div className="bg-brand-panel text-white px-5 pt-11 pb-5 rounded-b-3xl">
        <div className="text-[21px] font-bold leading-snug">Food Flow</div>
        <div className="text-sm">Order, track, enjoy</div>
      </div>
      <div className="px-4 py-4 flex flex-col gap-3">
        <div className="flex justify-between">
          {[1, 2, 5, 8].map((n) => (
            <img key={n} src={`/menu_${n}.png`} alt="" className="w-13 h-13 rounded-full object-cover" />
          ))}
        </div>
        <div className="text-base font-bold text-gray-800">Quick order</div>
        {quickOrder.map((item) => (
          <div key={item.name} className="flex items-center gap-3 p-2 rounded-2xl bg-white shadow-md">
            <img src={item.image} alt="" className="w-14 h-14 rounded-xl object-cover" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-gray-800">{item.name}</div>
              <div className="text-sm font-extrabold text-brand">${item.price}</div>
            </div>
            <span className="bg-brand-btn w-7.5 h-7.5 rounded-full text-white flex items-center justify-center">
              <Icon name="plus" className="w-4 h-4" />
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const MobileApp = () => {
  return (
    <section
      id="app-download"
      className="bg-coral rounded-[32px] overflow-hidden text-white px-6 md:px-12 xl:px-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10"
    >
      <div className="flex flex-col gap-7 max-w-[600px] pt-12 lg:py-16">
        <h2 className="text-4xl lg:text-5xl xl:text-[54px] font-bold leading-[1.15] tracking-[-0.02em]">
          Get the <span className="text-yellow-300">Food Flow</span> mobile experience
        </h2>
        <p className="text-lg leading-relaxed text-pretty max-w-[480px]">
          Order faster, track easier, and enjoy app-only features. Download now and get 20% off your
          first order.
        </p>
        <div className="flex flex-wrap gap-3.5">
          {stores.map((store) => (
            <button
              key={store.name}
              type="button"
              className="flex items-center gap-3 min-h-16 px-6 py-2 rounded-[18px] bg-gray-900 border border-white/35 text-left cursor-pointer hover:bg-black transition-colors duration-100"
            >
              <svg aria-hidden="true" className="w-6.5 h-6.5" viewBox="0 0 24 24" fill="currentColor">
                <path d={store.path} />
              </svg>
              <span>
                <span className="block text-[13px]">{store.small}</span>
                <span className="block text-lg font-semibold leading-tight">{store.name}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-[400px] lg:h-[470px] shrink-0 self-center lg:self-end xl:mr-16">
        <div className="lg:pt-14">
          <Phone />
        </div>
      </div>
    </section>
  );
};

export default MobileApp;
