import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import Icon from "./Icon";

const socials = [
  { icon: "facebook", label: "Facebook" },
  { icon: "twitter", label: "Twitter" },
  { icon: "linkedin", label: "LinkedIn" },
];

const columns = [
  {
    title: "Company",
    links: [
      { label: "Home", to: "/" },
      { label: "About us", to: "/about" },
      { label: "Delivery", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
  {
    title: "Menu",
    links: ["Salad", "Pasta", "Noodles", "Cake"].map((name) => ({ label: name, to: `/search?q=${name}` })),
  },
];

const linkClass = "text-gray-300 hover:text-[#ff8e8e] py-1.5 transition-colors duration-100";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="relative page-x pt-16 pb-7 text-white bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-t-4 border-[#ee5a6f]"
    >
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-11 mb-13">
        <div className="flex flex-col items-start gap-6 max-w-[360px]">
          <img src={logo} alt="Tomato" className="w-40 brightness-0 invert" />
          <p className="text-gray-300 leading-relaxed">
            Delivering happiness one meal at a time. Fresh ingredients, expert chefs, and
            lightning-fast delivery.
          </p>
          <div className="flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="w-11.5 h-11.5 rounded-full bg-white/12 hover:bg-brand flex items-center justify-center transition-colors duration-100"
              >
                <Icon name={social.icon} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title} className="flex flex-col items-start gap-1">
            <h2 className="text-[19px] font-bold text-[#ff8e8e] mb-2.5">{column.title}</h2>
            {column.links.map((link) =>
              link.to ? (
                <Link key={link.label} to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              ) : (
                <a key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </a>
              )
            )}
          </div>
        ))}

        <div className="flex flex-col items-start gap-1">
          <h2 className="text-[19px] font-bold text-[#ff8e8e] mb-2.5">Get in touch</h2>
          <a href="tel:+12124567890" className={`flex items-center gap-3 ${linkClass}`}>
            <Icon name="phone" />
            +1-212-456-7890
          </a>
          <a href="mailto:contact@tomato.com" className={`flex items-center gap-3 ${linkClass}`}>
            <Icon name="mail" />
            contact@tomato.com
          </a>
          <p className="flex items-center gap-3 text-gray-300 py-1.5">
            <Icon name="pin" />
            123 Food Street, NY
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-[15px] text-gray-400">
        <p>© 2024 Ahmed Mohamed. All Rights Reserved.</p>
        <p>Made with love by Ahmed Mohamed</p>
      </div>
    </footer>
  );
};

export default Footer;
