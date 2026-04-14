import type { Request } from "express";

const ADMIN_HEADER = "x-admin-key";

function extractAdminKey(req: Request) {
  const headerKey = req.get(ADMIN_HEADER);
  if (headerKey) {
    return headerKey;
  }

  const authHeader = req.get("authorization");
  if (!authHeader) {
    return null;
  }

  const [scheme, token] = authHeader.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !token) {
    return null;
  }

  return token;
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.get("authorization");
  if (!authHeader) return null;
  const [scheme, token] = authHeader.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !token) return null;
  return token;
}

async function verifySupabaseToken(token: string): Promise<boolean> {
  const supabaseUrl = process.env["SUPABASE_URL"];
  const apiKey =
    process.env["SUPABASE_SERVICE_ROLE_KEY"] ??
    process.env["SUPABASE_PUBLISHABLE_KEY"] ??
    process.env["SUPABASE_ANON_KEY"];

  if (!supabaseUrl || !apiKey) return false;

  try {
    const res = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/auth/v1/user`,
      {
        headers: {
          apikey: apiKey,
          Authorization: `Bearer ${token}`,
        },
      },
    );
    if (!res.ok) return false;
    const user = (await res.json()) as { id?: string; role?: string };
    return !!user.id;
  } catch {
    return false;
  }
}

export async function isAdminAuthorized(req: Request): Promise<boolean> {
  // 1. Check static admin key
  const expectedKey = process.env["ADMIN_DASHBOARD_KEY"];
  if (expectedKey) {
    const providedKey = extractAdminKey(req);
    if (providedKey && providedKey === expectedKey) {
      return true;
    }
  }

  // 2. Check Supabase JWT token
  const token = extractBearerToken(req);
  if (token) {
    return verifySupabaseToken(token);
  }

  return false;
}
