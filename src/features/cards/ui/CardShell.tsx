interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function CardShell({ children, className = "" }: Props) {
  return (
    <div className={`rounded-2xl shadow-sm bg-white p-6 ${className}`}>
      {children}
    </div>
  );
}
