import { cn } from "@/lib/utils"

/** Shared vertical padding for every page section */
export const sectionPadding = "py-12 md:py-16"

/** Space between section header and content */
export const sectionHeaderMargin = "mb-8"

/** Shared typography scale for all sections */
export const sectionTypography = {
  label: "text-sm",
  title: "text-3xl md:text-4xl",
  description: "text-base",
  body: "text-base",
  bodyMuted: "text-base text-foreground/70 leading-relaxed",
  cardTitle: "text-lg md:text-xl",
  caption: "text-sm",
} as const

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  id?: string
}

export function Section({ children, className, id, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        sectionPadding,
        "relative w-full max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-21",
        className
      )}
      {...props}
    >
      {children}
    </section>
  )
}

const accentColors = {
  blue: "text-blue-400",
  cyan: "text-cyan-400",
  emerald: "text-emerald-400",
} as const

interface SectionHeaderProps {
  label: string
  title: React.ReactNode
  description?: string
  accent?: keyof typeof accentColors
  align?: "left" | "center"
  className?: string
}

export function SectionHeader({
  label,
  title,
  description,
  accent = "blue",
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        sectionHeaderMargin,
        align === "center" && "text-center",
        className
      )}
    >
      <span
        className={cn(
          "font-mono tracking-widest uppercase font-semibold block mb-2",
          sectionTypography.label,
          accentColors[accent]
        )}
      >
        {label}
      </span>
      <h2 className={cn(sectionTypography.title, "font-bold tracking-tight")}>{title}</h2>
      {description && (
        <p
          className={cn(
            "mt-3",
            sectionTypography.description,
            "text-foreground/70 leading-relaxed",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
