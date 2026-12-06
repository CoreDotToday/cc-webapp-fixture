# Web app deployment fixture

A minimal Next.js app used to test deployments.

- `/` — default page
- `/ssr` — server-rendered page
- `/api/hello` — returns `GREETING` (runtime) and `NEXT_PUBLIC_VALUE` (build time)
- `/api/slow?ms=N` — answers after N milliseconds (max 5000)
- `/api/stream?seconds=N` — streams one line per second for N seconds (max 900), then `done`
- `/action` — a Server Action form that echoes the submitted value (redirects to `/action?echo=<value>`) and shows the Host and X-Forwarded-Host it received

Branch `broken-start` exits at startup on purpose, to test automatic rollback.
