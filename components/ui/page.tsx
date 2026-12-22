export function Page({ children, className = 'pt-28 sm:pt-36' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`page-enter mx-auto min-h-[88svh] max-w-[688px] overflow-x-clip px-5 pb-24 sm:px-6 sm:pb-28 ${className}`}>
      {children}
    </div>
  )
}

export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="font-serif text-[34px] leading-[1.12] font-medium tracking-[-0.02em] text-balance text-foreground sm:text-[40px]">
      {children}
    </h1>
  )
}

export function PageHeader({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header>
      <PageTitle>{title}</PageTitle>
      {children && <div className="mt-2 text-[17px] leading-[1.6] text-foreground-subtle">{children}</div>}
    </header>
  )
}

export function Section({ title, aside, children }: { title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mt-14 sm:mt-16">
      <div className="mb-3 flex items-baseline justify-between gap-4 text-[15px] text-foreground-subtle">
        <h2>{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}
