export function Page({
  children,
  narrow = false,
}: {
  children: React.ReactNode
  narrow?: boolean
}) {
  return (
    <div className="relative min-h-screen pt-28 sm:pt-36 pb-24 sm:pb-32 overflow-x-clip">
      <div className={`relative mx-auto px-5 sm:px-6 ${narrow ? 'max-w-[680px]' : 'max-w-[720px]'}`}>
        {children}
      </div>
    </div>
  )
}

export function PageHeader({
  title,
  children,
}: {
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <header>
      <h1 className="font-serif text-[46px] sm:text-[68px] leading-[1] tracking-[-0.025em] font-medium text-foreground">
        {title}
      </h1>
      {children && (
        <div className="mt-5 font-serif text-[20px] sm:text-[23px] leading-[1.45] max-w-[46ch] text-foreground-muted">
          {children}
        </div>
      )}
    </header>
  )
}

export function Section({
  title,
  children,
  aside,
}: {
  title: string
  children: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <section className="mt-20 sm:mt-28">
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-border pb-3">
        <h2 className="font-serif text-[26px] sm:text-[30px] leading-[1.15] tracking-[-0.015em] font-medium text-foreground">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  )
}
