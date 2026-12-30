const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('codex_token') : null;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const payload = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(
      payload?.message || 'Request failed',
      res.status,
      payload?.code
    );
  }

  return payload.data as T;
}

export type UploadCategory =
  | 'platform_branding'
  | 'platform_avatar'
  | 'studio_client'
  | 'studio_project'
  | 'community_avatar'
  | 'community_project'
  | 'business_logo'
  | 'business_product'
  | 'business_production'
  | 'business_receipt'
  | 'business_return'
  | 'business_staff';

export async function uploadImageFile(
  file: File,
  category: UploadCategory = 'platform_branding',
  tenantId?: string
): Promise<{ url: string; publicId: string; folder: string }> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('codex_token') : null;
  const formData = new FormData();
  formData.append('file', file);
  formData.append('category', category);
  if (tenantId) formData.append('tenantId', tenantId);

  const res = await fetch(`${API_BASE}/upload/image`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: formData,
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(payload?.message || 'Image upload failed', res.status, payload?.code);
  }
  return payload.data as { url: string; publicId: string; folder: string };
}
