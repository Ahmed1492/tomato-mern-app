import { useState } from "react";
import { toast } from "react-toastify";
import Field from "../components/Field";
import Footer from "../components/Footer";
import Icon from "../components/Icon";

const EMPTY = { name: "", email: "", subject: "", message: "" };

const contactInfo = [
  { icon: "pin", title: "Our location", lines: ["123 Food Street", "Flavor City, FC 10001"] },
  { icon: "phone", title: "Phone", lines: ["+1 (555) 123-4567", "Mon to Fri, 9am to 6pm"] },
  { icon: "mail", title: "Email", lines: ["hello@foodflow.com", "support@foodflow.com"] },
  { icon: "clock", title: "Working hours", lines: ["Mon to Fri: 9am to 10pm", "Sat to Sun: 10am to 11pm"] },
];

const subjects = [
  ["order", "Order Issue"],
  ["delivery", "Delivery Problem"],
  ["payment", "Payment Query"],
  ["feedback", "General Feedback"],
  ["partnership", "Restaurant Partnership"],
  ["other", "Other"],
];

const faqs = [
  { q: "How long does delivery take?", a: "Most orders are delivered within 30 to 45 minutes depending on your location and restaurant." },
  { q: "Can I track my order?", a: "Yes. Once your order is confirmed you can follow it from the My Orders page." },
  { q: "How do I cancel an order?", a: "You can cancel within 5 minutes of placing the order. Contact support for help after that." },
  { q: "Do you offer refunds?", a: "Yes, we offer full refunds for orders that don't meet our quality standards." },
];

export default function ContactPage() {
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!formData.name.trim()) found.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) found.email = "Enter a valid email";
    if (!formData.message.trim()) found.message = "Write your message";
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    // TODO: nothing is sent yet. The backend has no contact endpoint, so this
    // only simulates sending. Replace it with a real request before going live.
    await new Promise((r) => setTimeout(r, 300));
    setLoading(false);
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you soon.");
  };

  return (
    <>
      <main className="page-x pt-28 pb-20 flex flex-col gap-12">
        <header className="flex flex-col gap-3">
          <h1 className="text-[40px] lg:text-[56px] font-bold leading-[1.12] tracking-[-0.02em] text-gray-800">
            Get in <span className="gradient-text">touch</span>
          </h1>
          <p className="max-w-[620px] text-lg lg:text-[19px] leading-relaxed text-gray-600">
            Have a question, feedback, or just want to say hi? We'd love to hear from you.
          </p>
        </header>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-7">
          <section className="bg-white rounded-[32px] shadow-card p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div role="status" className="min-h-[380px] h-full flex flex-col items-center justify-center gap-4 text-center">
                <span className="w-19 h-19 rounded-full bg-brand-soft text-brand flex items-center justify-center">
                  <Icon name="check" className="w-9 h-9" />
                </span>
                <h2 className="text-[32px] font-bold text-gray-800">Message sent</h2>
                <p className="text-[17px] text-gray-600">Thanks for reaching out. We'll get back to you soon.</p>
                <button
                  type="button"
                  onClick={() => { setSubmitted(false); setFormData(EMPTY); }}
                  className="min-h-[50px] px-7 rounded-full border-2 border-brand text-brand hover:bg-brand-soft font-semibold cursor-pointer transition-colors duration-100"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4.5">
                <h2 className="text-[28px] lg:text-[32px] font-bold leading-tight tracking-[-0.02em] text-gray-800">Send us a message</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name" name="name" autoComplete="name" placeholder="Your name" value={formData.name} onChange={handleChange} error={errors.name} />
                  <Field label="Email" type="email" name="email" autoComplete="email" placeholder="you@email.com" value={formData.email} onChange={handleChange} error={errors.email} />
                </div>
                <Field label="Subject" as="select" name="subject" value={formData.subject} onChange={handleChange} className="cursor-pointer">
                  <option value="">Select a subject</option>
                  {subjects.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </Field>
                <Field label="Message" as="textarea" rows={5} name="message" placeholder="Tell us how we can help" value={formData.message} onChange={handleChange} error={errors.message} className="py-3.5 resize-y" />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full min-h-[54px] rounded-full text-white text-[17px] font-semibold cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending" : "Send message"}
                </button>
              </form>
            )}
          </section>

          <section className="bg-brand-panel rounded-[32px] p-7 lg:p-11 text-white">
            <h2 className="text-[28px] lg:text-[32px] font-bold leading-tight tracking-[-0.02em] mb-8">Contact details</h2>
            <ul className="flex flex-col gap-6">
              {contactInfo.map(({ icon, title, lines }) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="w-[50px] h-[50px] shrink-0 rounded-full bg-white text-brand flex items-center justify-center">
                    <Icon name={icon} className="w-[22px] h-[22px]" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    {lines.map((line) => <p key={line} className="leading-relaxed break-words">{line}</p>)}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section>
          <h2 className="text-[30px] lg:text-[38px] font-bold leading-[1.15] tracking-[-0.02em] text-gray-800 mb-6">
            Frequently asked questions
          </h2>
          <div className="flex flex-col gap-3">
            {faqs.map(({ q, a }, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={q} className="bg-gray-50 rounded-[20px] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full min-h-15 px-5.5 py-3.5 flex items-center justify-between gap-4 text-left text-[17px] font-semibold text-gray-800 hover:bg-gray-100 cursor-pointer transition-colors duration-100"
                  >
                    {q}
                    <Icon name="chevronDown" className={`w-5 h-5 text-brand transition-transform duration-100 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && <p className="px-5.5 pb-5 leading-relaxed text-gray-600">{a}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
