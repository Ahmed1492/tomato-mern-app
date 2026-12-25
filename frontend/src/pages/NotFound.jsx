import { Link } from "react-router-dom";

const Four = () => (
  <span className="text-[clamp(120px,24vw,340px)] leading-[0.9] font-bold tracking-[-0.04em]">4</span>
);

const button =
  "min-h-14 px-[30px] rounded-full border-2 border-white text-[17px] font-semibold flex items-center transition-colors";

const NotFound = () => (
  <main className="min-h-screen bg-brand text-white flex flex-col items-center justify-center gap-7 px-5 pt-28 pb-14 text-center">
    <div role="img" aria-label="404, with an empty plate as the zero" className="flex items-center justify-center gap-[clamp(4px,1.5vw,22px)]">
      <Four />
      <svg aria-hidden="true" viewBox="0 0 320 320" className="w-[clamp(130px,25vw,350px)] h-auto">
        <ellipse cx="166" cy="176" rx="146" ry="142" fill="#a82c2c" />
        <circle cx="160" cy="160" r="146" fill="#fff" />
        <circle cx="160" cy="160" r="104" fill="#fbf1ef" stroke="#eed9d6" strokeWidth="4" />
        <path d="M130 236V92M108 92v34a22 22 0 0044 0V92" fill="none" stroke="#1f2430" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M186 236V92c26 12 34 52 26 86h-15v58a5.5 5.5 0 01-11 0z" fill="#1f2430" />
        <g fill="#e0a15a">
          <circle cx="84" cy="196" r="5" />
          <circle cx="96" cy="212" r="3.5" />
          <circle cx="236" cy="126" r="4" />
        </g>
      </svg>
      <Four />
    </div>
    <div className="flex flex-col items-center gap-3">
      <h1 className="text-[34px] lg:text-5xl font-bold leading-[1.12] tracking-[-0.02em]">Nothing on this plate</h1>
      <p className="max-w-[460px] text-lg">The page you were looking for is gone. The kitchen is still open.</p>
    </div>
    <div className="flex flex-wrap justify-center gap-3.5">
      <Link to="/search" className={`${button} bg-white text-brand-dark hover:bg-brand-soft`}>See the menu</Link>
      <Link to="/" className={`${button} hover:bg-brand-dark`}>Go home</Link>
    </div>
  </main>
);

export default NotFound;
