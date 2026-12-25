import { useId } from "react";
import Icon from "./Icon";

const inputClass = (error) =>
  `w-full min-h-[52px] rounded-2xl border-2 bg-gray-50 text-base font-normal text-gray-800 placeholder:text-gray-500 outline-none transition-colors duration-100 focus:bg-white ${
    error ? "border-red-400 focus:border-red-600" : "border-gray-200 focus:border-brand"
  }`;

// Label, input and error message. `as` can be "textarea" or "select".
const Field = ({ label, error, icon, action, as: Tag = "input", inputRef, className = "", ...props }) => {
  const id = useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[15px] font-semibold text-gray-800">{label}</label>
      <div className="relative">
        {icon && <Icon name={icon} className="w-5 h-5 absolute left-4 top-4 text-gray-500" />}
        <Tag
          id={id}
          ref={inputRef}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputClass(error)} ${icon ? "pl-12" : "pl-4"} ${action ? "pr-20" : "pr-4"} ${className}`}
          {...props}
        />
        {action}
      </div>
      {error && <p id={`${id}-error`} role="alert" className="text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
};

export default Field;
