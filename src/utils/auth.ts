const ADMIN_HASH_KEY = 'mk_portfolio_admin_hash'

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function getStoredPasswordHash(): string | null {
  const envHash = import.meta.env.VITE_ADMIN_PASSWORD_HASH as string | undefined
  if (envHash && envHash.trim().length > 0) {
    return envHash.trim()
  }
  return localStorage.getItem(ADMIN_HASH_KEY)
}

export function isEnvPasswordConfigured(): boolean {
  const envHash = import.meta.env.VITE_ADMIN_PASSWORD_HASH as string | undefined
  return Boolean(envHash && envHash.trim().length > 0)
}

export async function setLocalAdminPassword(password: string): Promise<string> {
  const hash = await hashPassword(password)
  localStorage.setItem(ADMIN_HASH_KEY, hash)
  return hash
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const stored = getStoredPasswordHash()
  if (!stored) return false
  const candidate = await hashPassword(password)
  return candidate === stored
}
