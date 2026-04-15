import { useState, useEffect } from 'react'

export default function useProgress(sessionKey) {
  const storageKey = `cs2_progress_${sessionKey}`

  const [progress, setProgress] = useState(() => {
    try {
      const stored = localStorage.getItem(storageKey)
      return stored ? JSON.parse(stored) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(progress))
  }, [progress, storageKey])

  const toggleItem = (id) => {
    setProgress((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        checked: !prev[id]?.checked,
      },
    }))
  }

  const updateNote = (id, note) => {
    setProgress((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        note,
      },
    }))
  }

  return { progress, toggleItem, updateNote }
}
