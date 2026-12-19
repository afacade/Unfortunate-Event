import { getSite } from '@/lib/site'

export const metadata = { title: 'Refund Policy' }

export default async function RefundPolicyPage() {
  const s = await getSite()
  return (
    <main className="page">
      <div className="wrap">
        <h1 className="page-title">REFUND POLICY</h1>
        <p className="prose">{s.refundPolicy}</p>
      </div>
    </main>
  )
}
