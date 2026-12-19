import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="page">
      <div className="wrap" style={{ textAlign: 'center' }}>
        <h1 className="page-title">NOT FOUND</h1>
        <p>
          <Link className="back" href="/">
            ← HOME
          </Link>
        </p>
      </div>
    </main>
  )
}
