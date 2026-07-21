import { useEffect, useState } from 'react'

export interface CountdownParts {
  totalMs: number
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

function diffToParts(targetMs: number, nowMs: number): CountdownParts {
  const totalMs = targetMs - nowMs
  const isPast = totalMs <= 0
  const abs = Math.abs(totalMs)

  const days = Math.floor(abs / (1000 * 60 * 60 * 24))
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((abs / (1000 * 60)) % 60)
  const seconds = Math.floor((abs / 1000) % 60)

  return { totalMs, days, hours, minutes, seconds, isPast }
}

export function useCountdown(targetDate: Date): CountdownParts {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  return diffToParts(targetDate.getTime(), now)
}
