import { NextRequest, NextResponse } from 'next/server'

// Route ini berjalan di server (bukan browser), jadi GOOGLE_MAPS_API_KEY
// aman tersimpan di .env.local dan tidak pernah terlihat di sisi client.
export async function GET(request: NextRequest) {
  const address = request.nextUrl.searchParams.get('address')

  if (!address) {
    return NextResponse.json(
      { error: 'Parameter address wajib diisi' },
      { status: 400 },
    )
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'GOOGLE_MAPS_API_KEY belum diset di .env.local' },
      { status: 500 },
    )
  }

  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        address,
      )}&key=${apiKey}`,
    )
    const data = await res.json()

    if (data.status !== 'OK' || !data.results?.length) {
      return NextResponse.json(
        { error: 'Lokasi tidak ditemukan' },
        { status: 404 },
      )
    }

    const { lat, lng } = data.results[0].geometry.location
    return NextResponse.json({ lat: String(lat), lon: String(lng) })
  } catch {
    return NextResponse.json(
      { error: 'Gagal menghubungi Google Maps' },
      { status: 500 },
    )
  }
}