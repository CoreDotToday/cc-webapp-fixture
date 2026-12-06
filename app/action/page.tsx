import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

// A Server Action that echoes the submitted value back through a redirect to /action?echo=<value>.
// Works without JavaScript (the form posts multipart/form-data with the hidden $ACTION_ID_ field),
// so a test can submit it the way a browser would and check Next's Origin/Host check behind a proxy.
async function echo(formData: FormData) {
  'use server'
  const value = String(formData.get('value') ?? '').slice(0, 200)
  redirect(`/action?echo=${encodeURIComponent(value)}`)
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams
  const echoed = typeof sp.echo === 'string' ? sp.echo : ''
  const h = await headers()
  // Each line is a single string so the HTML has no React text separators between the label and the value.
  return (
    <main>
      <h1>Server Action</h1>
      <form action={echo}>
        <input name="value" defaultValue="" />
        <button type="submit">Send</button>
      </form>
      <p id="echo">{echoed ? `ECHO:${echoed}` : 'ECHO:none'}</p>
      <p id="host">{`HOST:${h.get('host') ?? ''}`}</p>
      <p id="xfh">{`XFH:${h.get('x-forwarded-host') ?? ''}`}</p>
    </main>
  )
}
