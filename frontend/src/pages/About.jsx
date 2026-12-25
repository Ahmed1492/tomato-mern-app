import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Icon from "../components/Icon";

const values = [
  { icon: "star", title: "Quality First", text: "We partner only with restaurants that meet our high standards for food quality and safety." },
  { icon: "bolt", title: "Fast Delivery", text: "Our optimized delivery network ensures your food arrives hot and fresh, every time." },
  { icon: "leaf", title: "Sustainability", text: "We're committed to eco-friendly packaging and supporting local, sustainable food sources." },
  { icon: "users", title: "Community", text: "Supporting local restaurants and creating jobs in communities we serve." },
];

const headingClass = "text-[32px] lg:text-[42px] font-bold leading-[1.15] tracking-[-0.02em]";

export default function AboutPage() {
  return (
    <>
      <main className="page-x pt-24 pb-20 flex flex-col gap-14 lg:gap-16">
        <section className="bg-coral rounded-[32px] overflow-hidden grid lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-center gap-5 px-6 sm:px-10 lg:px-[60px] py-12 lg:py-16 text-white">
            <h1 className="text-[40px] lg:text-[60px] font-bold leading-[1.12] tracking-[-0.02em]">
              About <span className="text-[#fde047] sm:whitespace-nowrap">Food Flow</span>
            </h1>
            <p className="max-w-[480px] text-lg lg:text-[19px] leading-relaxed">
              We're passionate about connecting people with exceptional food experiences, one delivery at a time.
            </p>
          </div>
          <img src="/food_22.png" alt="Salad with roasted cauliflower" className="w-full h-64 sm:h-80 lg:h-[400px] object-cover" />
        </section>

        <section className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <img src="/food_31.png" alt="A plate of noodles" className="w-full h-72 lg:h-[420px] object-cover rounded-[28px]" />
          <div className="flex flex-col gap-4.5 text-lg leading-relaxed text-gray-600">
            <h2 className={`${headingClass} text-gray-800`}>Our journey began</h2>
            <p>
              Food Flow started in 2020 with a simple mission: to make great food accessible to everyone, anywhere, anytime.
            </p>
            <p>
              We believe that food is more than just sustenance. It's about bringing people together, creating memories, and celebrating life's moments.
            </p>
          </div>
        </section>

        <section className="bg-[#fff5f5] rounded-[32px] px-5 sm:px-8 lg:px-11 py-10 lg:py-11">
          <h2 className={`${headingClass} text-gray-800 mb-8`}>What drives us</h2>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-8">
            {values.map(({ icon, title, text }) => (
              <div key={title} className="flex flex-col gap-3">
                <span className="w-13 h-13 rounded-full bg-white text-brand flex items-center justify-center">
                  <Icon name={icon} className="w-6 h-6" />
                </span>
                <h3 className="text-xl font-bold text-gray-800">{title}</h3>
                <p className="text-base leading-relaxed text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-coral rounded-[32px] px-6 sm:px-10 lg:px-14 py-12 flex flex-wrap items-center justify-between gap-6">
          <h2 className={`${headingClass} text-white`}>Ready to experience Food Flow?</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/search" className="min-h-14 px-8 rounded-full bg-white text-gray-800 hover:bg-gray-100 text-[17px] font-semibold shadow-lg flex items-center gap-2.5 transition-colors duration-100">
              Order Now <Icon name="arrowRight" />
            </Link>
            <Link to="/#app-download" className="min-h-14 px-8 rounded-full border-2 border-white bg-[#c23838] text-white hover:bg-brand-dark text-[17px] font-semibold flex items-center transition-colors duration-100">
              Download App
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
