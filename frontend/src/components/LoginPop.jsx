import { useCallback, useContext, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { StoreContext } from "../context/StoreContext";
import { useDialog } from "../utils/useDialog";
import Field from "./Field";
import Icon from "./Icon";

const EMPTY = { name: "", email: "", password: "" };
const MODES = [
  { id: "register", label: "Sign up" },
  { id: "login", label: "Sign in" },
];

const LoginPop = ({ setIsLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const [mode, setMode] = useState("login");
  const [data, setData] = useState(EMPTY);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dialogRef = useRef(null);
  const emailRef = useRef(null);
  const isRegister = mode === "register";

  const close = useCallback(() => setIsLogin(false), [setIsLogin]);
  useDialog(dialogRef, emailRef, close);

  const collect = ({ target: { name, value } }) => {
    setData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
  };

  const validate = () => {
    const e = {};
    if (isRegister && !data.name.trim()) e.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) e.email = "Enter a valid email";
    if (!data.password) e.password = "Enter your password";
    else if (isRegister && data.password.length < 8) e.password = "Use at least 8 characters";
    if (isRegister && !agree) e.agree = "Tick the box to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await axios.post(`${url}/api/auth/${mode}`, { ...data, email: data.email.trim() });
      if (res.data.success) {
        setToken(res.data.token);
        localStorage.setItem("food_flow_token", res.data.token);
        toast.success(isRegister ? "Your account is ready" : "Welcome back");
        close();
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 scrimIn" onClick={close} />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        className="popupIn relative w-full max-w-[460px] max-h-full overflow-y-auto hide-scrollbar bg-white rounded-[28px] shadow-2xl"
      >
        <div className="relative">
          <img src="/food_31.png" alt="" className="w-full h-[130px] [@media(max-height:760px)]:h-[76px] object-cover" />
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute top-3.5 right-3.5 w-11 h-11 rounded-full bg-white text-gray-800 hover:bg-gray-100 shadow-md flex items-center justify-center cursor-pointer transition-colors duration-100"
          >
            <Icon name="close" />
          </button>
        </div>

        <form noValidate onSubmit={handleAuth} className="flex flex-col gap-4 px-6 sm:px-[30px] pt-5 pb-7">
          <h2 id="login-title" className="text-[28px] font-bold leading-tight tracking-[-0.02em] text-gray-800">
            {isRegister ? "Create your account" : "Welcome back"}
          </h2>

          <div role="group" aria-label="Account" className="flex bg-gray-100 rounded-full p-1">
            {MODES.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => switchMode(id)}
                className={`flex-1 min-h-11 rounded-full text-[15px] font-semibold cursor-pointer transition-colors duration-100 ${
                  mode === id ? "bg-white text-brand-dark shadow-sm" : "text-gray-700 hover:text-brand-dark"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {isRegister && (
            <Field label="Full name" icon="user" name="name" autoComplete="name" placeholder="Your full name" value={data.name} onChange={collect} error={errors.name} />
          )}
          <Field label="Email" icon="mail" type="email" name="email" autoComplete="email" placeholder="you@email.com" value={data.email} onChange={collect} error={errors.email} inputRef={emailRef} />
          <Field
            label="Password"
            icon="lock"
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            placeholder={isRegister ? "At least 8 characters" : "Your password"}
            value={data.password}
            onChange={collect}
            error={errors.password}
            action={
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-1.5 top-1 h-11 px-3 text-sm font-semibold text-brand hover:text-brand-dark cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            }
          />

          {isRegister && (
            <div>
              <label className="flex items-start gap-2.5 text-sm leading-normal text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => { setAgree(e.target.checked); setErrors((prev) => ({ ...prev, agree: "" })); }}
                  className="w-5 h-5 mt-px shrink-0 accent-brand"
                />
                I agree to the Terms of Service and Privacy Policy
              </label>
              {errors.agree && <p role="alert" className="mt-1 text-sm font-medium text-red-700">{errors.agree}</p>}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full min-h-[54px] rounded-full text-white text-[17px] font-semibold cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Please wait" : isRegister ? "Create account" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPop;
