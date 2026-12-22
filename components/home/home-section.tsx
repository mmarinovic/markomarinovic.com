export function HomeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14 border-t border-border pt-6 sm:mt-20 sm:grid sm:grid-cols-[136px_minmax(0,1fr)] sm:pt-7">
      <h2 className="text-[15px] leading-[26px] text-foreground-subtle">{title}</h2>
      <div className="mt-4 sm:mt-0">{children}</div>
    </section>
  )
}
