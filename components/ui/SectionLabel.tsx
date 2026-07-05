import { ReactNode } from "react";

export default function SectionLabel({
  children,
  color = "#D4AF6A",
  className = "",
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <p className={`section-label ${className}`} style={{ color }}>
      {children}
    </p>
  );
}
