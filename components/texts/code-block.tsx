'use client'

import { useRef, useState } from 'react'

const languageNames: Record<string, string> = {
  cs: 'C#',
  csharp: 'C#',
  ts: 'TypeScript',
  tsx: 'TSX',
  js: 'JavaScript',
  jsx: 'JSX',
  sql: 'SQL',
  sh: 'Shell',
  bash: 'Bash',
  zsh: 'Shell',
  json: 'JSON',
  yaml: 'YAML',
  yml: 'YAML',
  rs: 'Rust',
  rust: 'Rust',
  go: 'Go',
  py: 'Python',
  python: 'Python',
  md: 'Markdown',
  html: 'HTML',
  css: 'CSS',
  text: 'Text',
  txt: 'Text',
}

function formatLanguage(lang?: string) {
  if (!lang) return 'Code'
  return languageNames[lang.toLowerCase()] ?? lang.toUpperCase()
}

export function CodeBlock({ language, code }: { language?: string; code: string }) {
  const [label, setLabel] = useState<'Copy' | 'Copied' | 'Selected'>('Copy')
  const codeRef = useRef<HTMLElement>(null)

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setLabel('Copied')
    } catch {
      if (codeRef.current) {
        window.getSelection()?.selectAllChildren(codeRef.current)
        setLabel('Selected')
      }
    }
    window.setTimeout(() => setLabel('Copy'), 1600)
  }

  return (
    <figure className="code-block">
      <figcaption className="code-head">
        <span>{formatLanguage(language)}</span>
        <button type="button" onClick={onCopy}>
          {label}
        </button>
      </figcaption>
      <pre>
        <code ref={codeRef}>{code}</code>
      </pre>
    </figure>
  )
}
