// 평가용: 플랫폼이 넣는 변수와 요청이 앱에 어떻게 도착하는지 보여 준다(비밀 없음).
export const dynamic = 'force-dynamic'
const SHOW = ['host', 'x-forwarded-for', 'x-forwarded-host', 'x-forwarded-proto', 'x-real-ip', 'cf-connecting-ip', 'x-cc-host', 'forwarded']
export async function GET(req: Request) {
  const h: Record<string, string | null> = {}
  for (const k of SHOW) h[k] = req.headers.get(k)
  return Response.json({
    CC_PUBLIC_URL: process.env.CC_PUBLIC_URL ?? null,
    CC_COMMIT_SHA: process.env.CC_COMMIT_SHA ?? null,
    CC_DEPLOY_ID: process.env.CC_DEPLOY_ID ?? null,
    NODE_ENV: process.env.NODE_ENV,
    requestUrl: req.url,
    headers: h,
  })
}
