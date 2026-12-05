export const dynamic = 'force-dynamic'
export async function GET() {
  return Response.json({ ok: true, greeting: process.env.GREETING ?? null, publicValue: process.env.NEXT_PUBLIC_VALUE ?? null, node: process.version, at: new Date().toISOString() })
}
