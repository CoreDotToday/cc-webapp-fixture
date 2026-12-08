import Link from 'next/link'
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
  // 배포 테스트가 아래 세 줄(id echo · host · xfh)을 "ECHO:" · "HOST:" · "XFH:" 로 찾는다.
  // Each line is a single string so the HTML has no React text separators between the label and the value.
  // 다른 곳에 같은 대문자 표식을 쓰지 않는다 — 테스트는 처음 나온 것을 읽는다.
  return (
    <main className="check-page">
      <div className="container">
        <h1>서버 액션</h1>
        <p className="lead">
          값을 보내면 서버 액션이 그 값을 받아 이 화면으로 되돌려 보냅니다. 공개 주소(앞단 프록시) 뒤에서도
          서버 액션이 동작하는지 확인할 때 씁니다.
        </p>
        <div className="check-card">
          <form action={echo} className="check-form">
            <input name="value" defaultValue="" aria-label="되돌려 받을 값" placeholder="아무 값이나 입력해 보세요" />
            <button type="submit">보내기</button>
          </form>
        </div>
        <dl className="check-card">
          <dt>되돌려 받은 값</dt>
          <dd><p id="echo" className="mono">{echoed ? `ECHO:${echoed}` : 'ECHO:none'}</p></dd>
          <dt>앱이 받은 Host 헤더</dt>
          <dd><p id="host" className="mono">{`HOST:${h.get('host') ?? ''}`}</p></dd>
          <dt>앱이 받은 X-Forwarded-Host 헤더</dt>
          <dd><p id="xfh" className="mono">{`XFH:${h.get('x-forwarded-host') ?? ''}`}</p></dd>
        </dl>
        <Link href="/" className="back-link">← 첫 화면으로</Link>
      </div>
    </main>
  )
}
