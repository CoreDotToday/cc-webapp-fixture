export const dynamic = 'force-dynamic'

// Waits for the given number of milliseconds (at most 5000), then answers. Used to observe concurrent requests.
export async function GET(request: Request) {
  const raw = Number(new URL(request.url).searchParams.get('ms') ?? '0')
  const ms = Number.isFinite(raw) ? Math.min(5000, Math.max(0, Math.floor(raw))) : 0
  await new Promise((resolve) => setTimeout(resolve, ms))
  return Response.json({ ok: true, ms, pid: process.pid })
}
