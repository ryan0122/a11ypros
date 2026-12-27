import React, { forwardRef, InputHTMLAttributes, useId, useRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  errorText?: string;
  /** Help shown between the label and the field, and read out with it. */
  hintText?: string;
  id?: string;
  label: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    className = "",
    errorText,
    hintText,
    id,
    label,
    type = "text",
    required,
    ...rest
  } = props;

  const inputIdRef = useRef(useId());
  const inputId = id || inputIdRef.current;
  const errorId = useRef(useId()).current;
  const hintId = useRef(useId()).current;
  const describedBy = [hintText && hintId, errorText && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`${className} mb-5 flex flex-col`}>
      <label htmlFor={inputId} className="block mb-2">
        {label} {required && <span aria-hidden="true" className="text-[#da3940]">*</span>}
      </label>
      {hintText && (
        <span className="-mt-1 mb-2 text-sm text-slate-700" id={hintId}>
          {hintText}
        </span>
      )}
      <input
        ref={ref}
        id={inputId}
        type={type}
        required={required}
        className={`${errorText ? "error" : ""} placeholder:text-zinc-600 placeholder:opacity-100`}
        aria-describedby={describedBy}
        {...rest}
      />
      {errorText && (
        <span className="mt-2 text-[#da3940]" id={errorId}>
          {errorText}
        </span>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;