// 평가용: 장애 알림을 시험하려고 일부러 500 을 낸다.
export const dynamic = 'force-dynamic'
export function GET() {
  console.error('ERROR eval: /api/fail called on purpose')
  return new Response('fail on purpose', { status: 500 })
}
