export function Input({ className = "", ...props }) {
  return (
    <input
      className={`w-full px-3 py-2 rounded-lg bg-gray-700 text-white outline-none ${className}`}
      {...props}
    />
  );
}