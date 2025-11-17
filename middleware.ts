import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Middleware simplificado sem Prisma (não funciona no edge runtime)
export function middleware(req: NextRequest) {
  // Por enquanto, apenas deixa passar
  // A autenticação é verificada nos componentes com useSession
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
