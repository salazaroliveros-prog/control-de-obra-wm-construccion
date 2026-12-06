export interface InternalUser {
  uid: string
  email: string
  displayName: string
}

const sessionKey = 'wm_disenos_internal_session'

const encodeUid = (email: string) => {
  const normalized = email.trim().toLowerCase()
  let hash = 2166136261
  for (let index = 0; index < normalized.length; index += 1) {
    hash ^= normalized.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return `local-${(hash >>> 0).toString(36)}`
}

export const getInternalSession = (): InternalUser | null => {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(sessionKey)
    if (!value) return null
    const parsed = JSON.parse(value) as Partial<InternalUser>
    if (!parsed.uid || !parsed.email) return null
    return {
      uid: parsed.uid,
      email: parsed.email,
      displayName: parsed.displayName || parsed.email,
    }
  } catch {
    return null
  }
}

export const createInternalSession = (email: string, password: string): InternalUser => {
  if (!email.trim() || !password.trim()) {
    throw new Error('Correo y contraseña son requeridos.')
  }

  if (password.length < 6) {
    throw new Error('La contraseña debe tener al menos 6 caracteres.')
  }

  const normalizedEmail = email.trim().toLowerCase()
  const user: InternalUser = {
    uid: encodeUid(normalizedEmail),
    email: normalizedEmail,
    displayName: normalizedEmail.split('@')[0],
  }

  window.localStorage.setItem(sessionKey, JSON.stringify(user))
  window.dispatchEvent(new CustomEvent('wm-internal-session-change'))
  return user
}

export const clearInternalSession = () => {
  window.localStorage.removeItem(sessionKey)
  window.dispatchEvent(new CustomEvent('wm-internal-session-change'))
}
