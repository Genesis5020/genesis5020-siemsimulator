export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl p-4 shadow-md ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}