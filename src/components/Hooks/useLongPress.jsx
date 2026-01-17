import { useRef } from 'react'

export default function useLongPress(
  onLongPress,
  { delay = 500 } = {}
) {
  const timerRef = useRef(null)

  const start = () => {
    timerRef.current = setTimeout(onLongPress, delay)
  }

  const clear = () => {
    if (!timerRef.current) return
    clearTimeout(timerRef.current)
    timerRef.current = null
  }

  return {
    onPointerDown: start,
    onPointerUp: clear,
    onPointerLeave: clear,
    onPointerCancel: clear,
  }
}