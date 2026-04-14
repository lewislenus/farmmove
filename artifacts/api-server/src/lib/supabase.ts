import type { InsertInquiry } from "@workspace/db/schema";

type SupabaseInquiryRow = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  organisation: string | null;
  interest: string | null;
  message: string;
  created_at?: string;
  createdAt?: string;
};

export type InquiryRecord = SupabaseInquiryRow & {
  createdAt?: string;
};

function getSupabaseEnv() {
  const supabaseUrl = process.env["SUPABASE_URL"];
  const apiKey =
    process.env["SUPABASE_SERVICE_ROLE_KEY"] ??
    process.env["SUPABASE_PUBLISHABLE_KEY"] ??
    process.env["SUPABASE_ANON_KEY"];

  if (!supabaseUrl) {
    throw new Error("SUPABASE_URL must be set");
  }

  if (!apiKey) {
    throw new Error(
      "Set SUPABASE_SERVICE_ROLE_KEY (preferred) or SUPABASE_PUBLISHABLE_KEY/SUPABASE_ANON_KEY",
    );
  }

  return { supabaseUrl, apiKey };
}

export async function createInquiryInSupabase(data: InsertInquiry) {
  const { supabaseUrl, apiKey } = getSupabaseEnv();
  const url = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/inquiries`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: apiKey,
      Authorization: `Bearer ${apiKey}`,
      Prefer: "return=representation",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Supabase insert failed (${response.status}): ${errorBody || response.statusText}`,
    );
  }

  const rows = (await response.json()) as SupabaseInquiryRow[];
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("Supabase insert returned no rows");
  }

  const row = rows[0];
  return {
    ...row,
    createdAt: row.createdAt ?? row.created_at,
  };
}

export async function listInquiriesFromSupabase(limit = 100) {
  const { supabaseUrl, apiKey } = getSupabaseEnv();
  const safeLimit = Math.max(1, Math.min(limit, 500));
  const query = new URLSearchParams({
    select: "id,first_name,last_name,email,organisation,interest,message,created_at",
    order: "created_at.desc",
    limit: String(safeLimit),
  });

  const url = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/inquiries?${query.toString()}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      apikey: apiKey,
      Authorization: `Bearer ${apiKey}`,
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Supabase list failed (${response.status}): ${errorBody || response.statusText}`,
    );
  }

  const rows = (await response.json()) as Array<{
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    organisation: string | null;
    interest: string | null;
    message: string;
    created_at: string;
  }>;

  return rows.map((row) => ({
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    organisation: row.organisation,
    interest: row.interest,
    message: row.message,
    createdAt: row.created_at,
    created_at: row.created_at,
  })) satisfies InquiryRecord[];
}
