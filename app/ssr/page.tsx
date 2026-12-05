export const dynamic = 'force-dynamic'
export default async function Page() {
  return <main><h1>SSR OK</h1><p id="t">{new Date().toISOString()}</p><p id="pub">{process.env.NEXT_PUBLIC_VALUE ?? 'none'}</p></main>
}
