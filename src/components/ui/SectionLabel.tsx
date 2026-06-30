export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-am-orange mb-4">
      — {children}
    </span>
  )
}
