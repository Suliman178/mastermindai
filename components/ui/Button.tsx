import Link from "next/link";
import { ReactNode } from "react";

type Variant = "gold" | "outline-light" | "outline-dark";

const VARIANT_CLASS: Record<Variant, string> = {
  gold: "btn-gold",
  "outline-light": "btn-outline-light",
  "outline-dark": "btn-outline-dark",
};

export default function Button({
  href,
  variant = "gold",
  children,
  className = "",
  ...rest
}: {
  href?: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `${VARIANT_CLASS[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
