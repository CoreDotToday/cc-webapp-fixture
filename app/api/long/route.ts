// 평가용: 라우트별 maxDuration 이 무시된다는 빌드 경고를 보려고 둔다.
export const maxDuration = 300
export const dynamic = 'force-dynamic'
export function GET() { return Response.json({ ok: true }) }
