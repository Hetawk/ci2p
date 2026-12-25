import { NextResponse } from "next/server";

// An ADMIN could otherwise take over a SUPER_ADMIN (change the email, then use
// "forgot password") or lock them out. Returns the refusal, or null if allowed.
export function protectSuperAdmin(
  actorRole: string | undefined,
  targetRole: string
): NextResponse | null {
  if (targetRole !== "SUPER_ADMIN" || actorRole === "SUPER_ADMIN") return null;
  return NextResponse.json(
    { error: "Only SUPER_ADMIN may change a SUPER_ADMIN account" },
    { status: 403 }
  );
}
