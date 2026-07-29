import clsx from "clsx";

function Card({ children, className = "", ...props }) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-gray-800 bg-[#111827] p-6 shadow-sm transition-all duration-300 hover:border-blue-500/40 hover:shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;