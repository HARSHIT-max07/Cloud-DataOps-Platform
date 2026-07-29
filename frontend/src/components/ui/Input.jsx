import clsx from "clsx";

const Input = ({
  type = "text",
  placeholder,
  className,
  ...props
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={clsx(
        "w-full rounded-xl border border-gray-700 bg-[#111827] px-4 py-2 text-white",
        "placeholder:text-gray-400",
        "focus:border-blue-500 focus:ring-2 focus:ring-blue-500",
        "outline-none transition-all duration-200",
        className
      )}
      {...props}
    />
  );
};

export default Input;