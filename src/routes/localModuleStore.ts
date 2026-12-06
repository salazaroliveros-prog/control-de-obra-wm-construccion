import { useSyncExternalStore } from 'react'

export interface LocalModuleRecord {
  id: string
  createdAt: string
  updatedAt: string
  fields: Record<string, string>
}

const subscribers = new Map<string, Set<() => void>>()
const storageEventName = 'constructerp-local-module-change'

export const moduleStorageKey = (uid: string, moduleId: string) =>
  `constructerp:local:v1:${encodeURIComponent(uid)}:${moduleId}`

const parseRecords = (serialized: string): LocalModuleRecord[] => {
  try {
    const parsed: unknown = JSON.parse(serialized)
    if (!Array.isArray(parsed)) return []

    return parsed.filter((record): record is LocalModuleRecord =>
      typeof record?.id === 'string'
      && typeof record?.createdAt === 'string'
      && typeof record?.updatedAt === 'string'
      && record.fields !== null
      && typeof record.fields === 'object'
      && !Array.isArray(record.fields)
      && Object.values(record.fields).every((value) => typeof value === 'string')
    )
  } catch {
    return []
  }
}

const getSnapshot = (key: string) => {
  if (typeof window === 'undefined') return '[]'
  try {
    return window.localStorage.getItem(key) ?? '[]'
  } catch {
    return '[]'
  }
}

const subscribe = (key: string, listener: () => void) => {
  const listeners = subscribers.get(key) ?? new Set<() => void>()
  listeners.add(listener)
  subscribers.set(key, listeners)

  const handleStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) listener()
  }
  window.addEventListener('storage', handleStorage)

  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', handleStorage)
    if (listeners.size === 0) subscribers.delete(key)
  }
}

export const saveModuleRecords = (key: string, records: LocalModuleRecord[]) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(records))
    subscribers.get(key)?.forEach((listener) => listener())
    window.dispatchEvent(new CustomEvent(storageEventName, { detail: key }))
    return true
  } catch {
    return false
  }
}

export const useLocalModuleRecords = (uid: string, moduleId: string) => {
  const key = moduleStorageKey(uid, moduleId)
  const serialized = useSyncExternalStore(
    (listener) => subscribe(key, listener),
    () => getSnapshot(key),
    () => '[]',
  )

  return {
    key,
    records: parseRecords(serialized),
    save: (records: LocalModuleRecord[]) => saveModuleRecords(key, records),
  }
}
