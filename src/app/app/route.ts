import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") || "";

  // iOS: iPhone, iPad, iPod
  if (/iPhone|iPad|iPod/i.test(userAgent)) {
    return NextResponse.redirect(
      "https://apps.apple.com/it/app/22-frasi/id6839159539",
      302
    );
  }

  // Android
  if (/Android/i.test(userAgent)) {
    return NextResponse.redirect(
      "https://play.google.com/store/apps/details?id=com.frasi.frasi_app",
      302
    );
  }

  // Fallback Desktop: pagina dedicata con entrambi i badge store
  const origin = request.nextUrl.origin || "https://www.22frasi.it";
  return NextResponse.redirect(new URL("/scarica-app", origin), 302);
}
