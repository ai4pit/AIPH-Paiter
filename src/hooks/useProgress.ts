import { useEffect, useState, useCallback } from 'react'
import { QUESTS } from '../data/quests'

const STORAGE_KEY = 'aiph2-progress-v1'

type ProgressMap = Record<string, boolean>

function buildDefaults(): ProgressMap {
  return Object.fromEntries(QUESTS.map(q => [q.id, q.defaultDone]))
}

function loadFromStorage(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const defaults = buildDefaults()
    if (!raw) return defaults
    const parsed = JSON.parse(raw) as ProgressMap
    return { ...defaults, ...parsed }
  } catch {
    return buildDefaults()
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressMap>(loadFromStorage)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // ignore quota errors
    }
  }, [progress])

  const toggle = useCallback((id: string) => {
    setProgress(prev => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const isDone = useCallback((id: string) => !!progress[id], [progress])

  const reset = useCallback(() => {
    setProgress(buildDefaults())
  }, [])

  const totalDone = Object.values(progress).filter(Boolean).length
  const total = QUESTS.length
  const xpDone = QUESTS.reduce((sum, q) => sum + (progress[q.id] ? q.xp : 0), 0)
  const xpTotal = QUESTS.reduce((sum, q) => sum + q.xp, 0)

  return { progress, toggle, isDone, reset, totalDone, total, xpDone, xpTotal }
}
