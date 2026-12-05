const getSupabaseConfig = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '') || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  return { url, key };
};

export function isSupabaseConfigured(): boolean {
  const { url, key } = getSupabaseConfig();
  return Boolean(url && key);
}

export async function supabaseReadSiteData<T = Record<string, unknown>>(): Promise<T | null> {
  const { url, key } = getSupabaseConfig();
  if (!url || !key) return null;
  try {
    const res = await fetch(`${url}/rest/v1/vho_site_data?id=eq.main&select=data`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as { data?: T }[];
    return rows?.[0]?.data ?? null;
  } catch {
    return null;
  }
}

export async function supabaseWriteSiteData(data: unknown): Promise<boolean> {
  const { url, key } = getSupabaseConfig();
  if (!url || !key) return false;
  try {
    const res = await fetch(`${url}/rest/v1/vho_site_data`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        id: 'main',
        data,
        updated_at: new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function supabaseUploadFile(
  filename: string,
  buffer: Buffer,
  contentType: string
): Promise<string | null> {
  const { url, key } = getSupabaseConfig();
  if (!url || !key) return null;
  try {
    // Ensure public bucket exists (ignore 409/400 if already exists)
    await fetch(`${url}/storage/v1/bucket`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: 'vho-uploads', name: 'vho-uploads', public: true }),
    }).catch(() => null);

    const res = await fetch(`${url}/storage/v1/object/vho-uploads/${encodeURIComponent(filename)}`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': contentType || 'application/octet-stream',
        'x-upsert': 'true',
      },
      body: new Uint8Array(buffer),
    });
    if (!res.ok) return null;
    return `${url}/storage/v1/object/public/vho-uploads/${encodeURIComponent(filename)}`;
  } catch {
    return null;
  }
}
