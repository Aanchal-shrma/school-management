import { useState } from "react";

const Input = ({ label, type = "text" }) => {
  const [value, setValue] = useState("");
  const [focus, setFocus] = useState(false);

  return (
    <div className="relative mb-4">
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        className="w-full border border-gray-300 rounded-md px-3 pt-4 pb-1.5 text-sm 
focus:outline-none focus:border-purple-600"
      />

      <label
        className={`absolute left-3 px-1 bg-white transition-all duration-200
        ${
          focus || value
            ? "-top-2 text-xs text-purple-600"
            : "top-3 text-sm text-gray-400"
        }`}
      >
        {label}
      </label>
    </div>
  );
};

export default Input;
