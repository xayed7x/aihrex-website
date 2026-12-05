import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * "primary" is brass: use it once per page, for the one main action.
 * "inverse" is a filled ivory button for ink surfaces only.
 */
export type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";
export type ButtonSize = "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
};

type NativeButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

type LinkButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps | "href"> & {
    href: ComponentPropsWithoutRef<typeof Link>["href"];
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

const base =
  "inline-flex items-center justify-center gap-2 rounded-md border text-center font-medium transition-colors duration-fast";

const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-cta text-cta-label",
  secondary: "border-current",
  ghost: "border-transparent underline underline-offset-4",
  inverse: "border-transparent bg-ivory text-ink",
};

// Hover and pressed styles are only added when the button can be used.
const interactive: Record<ButtonVariant, string> = {
  primary: "hover:bg-cta-hover active:bg-cta-active",
  secondary: "hover:bg-hover-fill active:bg-hover-fill",
  ghost: "hover:bg-hover-fill hover:no-underline active:bg-hover-fill",
  inverse: "hover:bg-stone-100 active:bg-stone-200",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-4 text-small sm:px-6",
  lg: "min-h-14 px-8 text-body",
};

function buttonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  disabled: boolean,
  loading: boolean,
  className: string | undefined,
): string {
  return cn(
    base,
    variants[variant],
    sizes[size],
    !disabled && !loading && cn("cursor-pointer", interactive[variant]),
    disabled && "cursor-not-allowed opacity-50",
    loading && "cursor-progress",
    className,
  );
}

function content(children: ReactNode, loading: boolean): ReactNode {
  return (
    <>
      {loading && (
        <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
      )}
      {children}
    </>
  );
}

/** A native button, or a Next.js link when `href` is given. */
export function Button(props: ButtonProps): ReactNode {
  if (props.href !== undefined) {
    const {
      variant = "secondary",
      size = "md",
      loading = false,
      disabled = false,
      className,
      children,
      ...linkProps
    } = props;
    const classes = buttonClasses(variant, size, disabled, loading, className);

    // A link cannot be disabled, so drop the href and say so to screen readers.
    if (disabled || loading) {
      return (
        <a
          role="link"
          aria-disabled="true"
          aria-busy={loading || undefined}
          className={classes}
        >
          {content(children, loading)}
        </a>
      );
    }

    return (
      <Link className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const {
    variant = "secondary",
    size = "md",
    loading = false,
    disabled = false,
    className,
    children,
    type = "button",
    ...buttonProps
  } = props;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses(variant, size, disabled, loading, className)}
      {...buttonProps}
    >
      {content(children, loading)}
    </button>
  );
}
