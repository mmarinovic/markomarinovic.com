import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="page-view">
      <h1 className="title" tabIndex={-1}>
        Page not found
      </h1>
      <div className="g">
        <span className="sec-h">404</span>
        <p>
          This page doesn&apos;t exist or was moved.{' '}
          <Link href="/" className="ln">
            Go home
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
