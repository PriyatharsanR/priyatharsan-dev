import { cn } from "@/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  id?: string
}

export function Section({ children, className, id, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-16 md:py-24 relative max-w-6xl mx-auto px-6", className)}
      {...props}
    >
      {children}
    </section>
  )
}
