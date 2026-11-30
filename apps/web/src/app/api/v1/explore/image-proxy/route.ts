import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');

  if (!imageUrl) {
    return new NextResponse('Missing url parameter', { status: 400 });
  }

  const userAgent = 'RoamIQ/1.0 (travel@roamiq.app; contact@roamiq.app)';
  const acceptHeader = 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8';

  try {
    const upstream = await fetch(imageUrl, {
      headers: {
        'User-Agent': userAgent,
        Accept: acceptHeader,
      },
      next: { revalidate: 86400 },
    });

    if (upstream.ok) {
      const contentType = upstream.headers.get('content-type') || 'image/jpeg';
      const arrayBuffer = await upstream.arrayBuffer();

      return new NextResponse(Buffer.from(arrayBuffer), {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
        },
      });
    }
  } catch (err) {
    // Fall through to fallback
  }

  // Graceful fallback image if upstream fails
  try {
    const fallbackUrl = 'https://upload.wikimedia.org/wikipedia/commons/d/db/Ooty_lake.jpg';
    const fallbackUpstream = await fetch(fallbackUrl, {
      headers: {
        'User-Agent': userAgent,
        Accept: acceptHeader,
      },
      next: { revalidate: 86400 },
    });

    if (fallbackUpstream.ok) {
      const contentType = fallbackUpstream.headers.get('content-type') || 'image/jpeg';
      const arrayBuffer = await fallbackUpstream.arrayBuffer();
      return new NextResponse(Buffer.from(arrayBuffer), {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        },
      });
    }
  } catch (err) {
    // Return placeholder
  }

  return new NextResponse('Failed to load image', { status: 502 });
}
