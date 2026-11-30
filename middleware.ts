import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const APEX_HOST = 'infinitydigitaldev.com'
const WWW_HOST = `www.${APEX_HOST}`
const DEMO_DIR = '/demos/breakthrough-fitness'

function requestHosts(request: NextRequest): string[] {
  return [request.headers.get('x-forwarded-host'), request.headers.get('host')]
    .flatMap((value) => (value ? value.split(',') : []))
    .map((value) => value.trim().split(':')[0].toLowerCase())
    .filter(Boolean)
}

function redirectToPath(request: NextRequest, pathname: string) {
  // Use a plain URL. NextURL reapplies the incoming request's trailing slash
  // when stringified, which would undo the path change below.
  const url = new URL(request.url)
  url.pathname = pathname
  // Middleware requires an absolute Location. Next relativizes it when the
  // origin matches the request, and adds the same Refresh header as its
  // built-in trailing-slash 308.
  return NextResponse.redirect(url, 308)
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Both directory URLs 308 to index.html. Relative assets resolve from that
  // file URL. Amplify does not apply a beforeFiles rewrite to public files,
  // so the directory path itself 404s there.
  if (pathname === DEMO_DIR || pathname === `${DEMO_DIR}/`) {
    return redirectToPath(request, `${DEMO_DIR}/index.html`)
  }

  // next.config sets skipTrailingSlashRedirect so the check above can see the
  // demo directory. Reproduce that 308 for every other path, before the www
  // hop, which is when Next's own redirect used to run.
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return redirectToPath(request, pathname.slice(0, -1))
  }

  if (requestHosts(request).includes(WWW_HOST)) {
    const url = request.nextUrl
    const path = url.pathname === '/' ? (url.search ? '/' : '') : url.pathname
    const location = `https://${APEX_HOST}${path}${url.search}`.replace(/[\r\n]/g, '')

    // Next.js permanent redirects are 308. Write the 301 here so www resolves to the apex.
    return new NextResponse(null, {
      status: 301,
      headers: { Location: location },
    })
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/:path*',
}
