import { useState } from "react";

export default function Input({ label, id, type = "text", ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <div className="field__wrap">
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          className="field__input"
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className="field__toggle"
            onClick={() => setShow((s) => !s)}
          >
            {show ? "Sembunyi" : "Lihat"}
          </button>
        )}
      </div>
    </div>
  );
}
