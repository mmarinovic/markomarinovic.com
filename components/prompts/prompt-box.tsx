import { CopyButton } from '@/components/prompts/copy-button'

export function PromptBox({ prompt }: { prompt: string }) {
  return (
    <div className="my-10 overflow-hidden rounded-xl border border-border bg-code-bg">
      <div className="flex items-center justify-between border-b border-border pl-4 sm:pl-5 pr-1.5">
        <span className="font-mono text-[12.5px] text-foreground-subtle">prompt</span>
        <CopyButton text={prompt} />
      </div>
      <p className="p-4 sm:py-[18px] sm:px-5 font-mono text-[13px] sm:text-[14px] leading-[1.7] text-code-text whitespace-pre-wrap">
        {prompt}
      </p>
    </div>
  )
}
