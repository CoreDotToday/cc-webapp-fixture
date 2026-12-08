export const dynamic = 'force-dynamic'

// Streams one line per second for ?seconds=N (1..900, default 10), then a final "done" line.
// Used to check that long streaming responses pass through a proxy without being buffered or cut
// (for example the 125-second proxy read limit in front of the app).
export async function GET(request: Request) {
  const raw = Number(new URL(request.url).searchParams.get('seconds') ?? '10')
  const seconds = Number.isFinite(raw) ? Math.min(900, Math.max(1, Math.floor(raw))) : 10
  const encoder = new TextEncoder()
  const started = Date.now()
  let timer: ReturnType<typeof setTimeout> | undefined

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      let i = 0
      const tick = () => {
        i += 1
        controller.enqueue(encoder.encode(`tick ${i}/${seconds} ${Date.now() - started}ms\n`))
        if (i >= seconds) {
          controller.enqueue(encoder.encode(`done ${seconds} ${Date.now() - started}ms\n`))
          controller.close()
          return
        }
        timer = setTimeout(tick, 1000)
      }
      // The first line goes out right away so the first byte is not delayed by a full second.
      controller.enqueue(encoder.encode(`start ${seconds}\n`))
      timer = setTimeout(tick, 1000)
    },
    cancel() {
      if (timer) clearTimeout(timer)
    },
  })

  return new Response(stream, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
      'x-accel-buffering': 'no',
    },
  })
}
