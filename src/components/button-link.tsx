import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";

type Variant = "lime" | "outline" | "ink" | "ghost";

export function ButtonLink({
  href,
  children,
  variant = "lime",
  className = "",
  arrow = true,
  ...rest
}: {
  href: ComponentProps<typeof Link>["href"];
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">) {
  return (
    <Link
      href={href}
      className={`btn btn-${variant} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      {arrow ? <ArrowUpRight className="arrow size-4 shrink-0" /> : null}
    </Link>
  );
}

export function Button({
  children,
  variant = "lime",
  className = "",
  arrow = true,
  ...rest
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
} & ComponentProps<"button">) {
  return (
    <button className={`btn btn-${variant} ${className}`} {...rest}>
      <span>{children}</span>
      {arrow ? <ArrowUpRight className="arrow size-4 shrink-0" /> : null}
    </button>
  );
}
