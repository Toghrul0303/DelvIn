"use client"

import { useEffect, type RefObject } from "react"
import { useEditor } from "tldraw"

/**
 * Stop the press before tldraw's canvas handlers. The click stays separate.
 * touchend matters as much as touchstart: the canvas calls preventDefault on any
 * touchend it sees from a <button>, and that cancels the click.
 */
export function useCanvasButton(ref: RefObject<HTMLButtonElement | null>) {
  const editor = useEditor()
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const stop = (event: Event) => {
      event.stopPropagation()
      editor.markEventAsHandled(event)
    }
    node.addEventListener("pointerdown", stop, { capture: true })
    node.addEventListener("touchstart", stop, { capture: true, passive: false })
    node.addEventListener("touchend", stop, { capture: true })
    return () => {
      node.removeEventListener("pointerdown", stop, { capture: true })
      node.removeEventListener("touchstart", stop, { capture: true })
      node.removeEventListener("touchend", stop, { capture: true })
    }
  }, [editor, ref])
}
