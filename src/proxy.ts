import { NextResponse, type NextRequest } from "next/server";
import { esIdioma, idiomaPorDefecto, idiomas, type Idioma } from "@/i18n/config";

const COOKIE = "idioma";

function idiomaPreferido(request: NextRequest): Idioma {
  const guardado = request.cookies.get(COOKIE)?.value;
  if (guardado && esIdioma(guardado)) return guardado;

  // Accept-Language, p. ej. "en-US,en;q=0.9,es;q=0.8"
  const preferencias = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((parte) => {
      const [codigo, q] = parte.trim().split(";q=");
      return { codigo: codigo.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  return preferencias.find((p) => esIdioma(p.codigo))?.codigo as Idioma ?? idiomaPorDefecto;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const idiomaEnRuta = idiomas.find((i) => pathname === `/${i}` || pathname.startsWith(`/${i}/`));

  if (idiomaEnRuta) {
    // Recuerda el último idioma visitado
    const respuesta = NextResponse.next();
    if (request.cookies.get(COOKIE)?.value !== idiomaEnRuta) {
      respuesta.cookies.set(COOKIE, idiomaEnRuta, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
    return respuesta;
  }

  request.nextUrl.pathname = `/${idiomaPreferido(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Ignora archivos internos de Next.js y cualquier archivo con extensión (favicon, imágenes…)
  matcher: ["/((?!_next|.*\\..*).*)"],
};
