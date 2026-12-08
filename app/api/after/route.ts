// 평가용: 응답을 보낸 뒤 after() 안의 일이 끝까지 도는지 로그로 확인한다(?s=초, 최대 280).
import { after } from 'next/server'
export const dynamic = 'force-dynamic'
export async function GET(req: Request) {
  const u = new URL(req.url)
  const s = Math.min(280, Math.max(1, Number(u.searchParams.get('s') ?? '60') || 60))
  const id = u.searchParams.get('id') ?? Math.random().toString(36).slice(2, 8)
  console.log(JSON.stringify({ cc_eval: 'after-start', id, s }))
  after(async () => {
    const t0 = Date.now()
    for (let i = 30; i < s; i += 30) {
      await new Promise((r) => setTimeout(r, 30_000))
      console.log(JSON.stringify({ cc_eval: 'after-tick', id, elapsed: Math.round((Date.now() - t0) / 1000) }))
    }
    await new Promise((r) => setTimeout(r, (s % 30 || 30) * 1000))
    console.log(JSON.stringify({ cc_eval: 'after-done', id, elapsed: Math.round((Date.now() - t0) / 1000) }))
  })
  return Response.json({ id, s, accepted: true })
}
