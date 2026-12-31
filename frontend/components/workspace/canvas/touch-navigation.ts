import {
  StateNode,
  Vec,
  type Editor,
  type TLPointerEventInfo,
  type TLShape,
  type TLShapeId,
} from "tldraw"

/** Pan started by one finger while the Select tool is active. */
class TouchPanning extends StateNode {
  static override id = "touch_panning"

  private initialCamera = new Vec()

  override onEnter() {
    this.initialCamera = Vec.From(this.editor.getCamera())
    this.pan()
  }

  override onPointerMove() {
    this.pan()
  }

  override onPointerDown() {
    // A second finger moves the input origin, so stop before the pinch begins.
    this.parent.transition("idle")
  }

  override onPointerUp() {
    const velocity = this.editor.inputs.getPointerVelocity()
    const speed = Math.min(velocity.len(), 2)
    if (speed > 0.1) {
      this.editor.slideCamera({ speed, direction: { x: velocity.x, y: velocity.y, z: 0 } })
    }
    this.parent.transition("idle")
  }

  override onInterrupt() {
    this.parent.transition("idle")
  }

  override onCancel() {
    this.parent.transition("idle")
  }

  override onComplete() {
    this.parent.transition("idle")
  }

  private pan() {
    const { inputs } = this.editor
    const delta = Vec.Sub(inputs.getCurrentScreenPoint(), inputs.getOriginScreenPoint()).div(
      this.editor.getZoomLevel(),
    )
    if (delta.len2() === 0) return
    this.editor.setCamera(this.initialCamera.clone().add(delta))
  }
}

function isFinger(editor: Editor, info: TLPointerEventInfo) {
  return editor.getInstanceState().isCoarsePointer && !info.isPen
}

/**
 * Finger navigation for the Select tool: dragging empty canvas or an unselected card
 * pans, tapping selects, dragging a selected card moves it. Mouse and pen keep
 * tldraw's own behavior.
 */
export function installTouchNavigation(editor: Editor) {
  const select = editor.root.children?.select
  const pointingCanvas = select?.children?.pointing_canvas
  const pointingShape = select?.children?.pointing_shape
  if (!select || !pointingCanvas || !pointingShape) return
  if (select.children?.[TouchPanning.id]) return
  select.addChild(TouchPanning)

  const canvasMove = pointingCanvas.onPointerMove?.bind(pointingCanvas)
  pointingCanvas.onPointerMove = (info) => {
    if (!isFinger(editor, info)) {
      canvasMove?.(info)
      return
    }
    if (editor.inputs.getIsDragging()) select.transition(TouchPanning.id, info)
  }

  // Set while a finger is down on a card that was not selected. tldraw would select it
  // on press and move it on drag; here the press waits to see if it is a tap or a pan.
  let pendingId: TLShapeId | null = null
  let pendingEnter: (() => void) | null = null
  const shapeEnter = pointingShape.onEnter?.bind(pointingShape)
  const shapeMove = pointingShape.onPointerMove?.bind(pointingShape)
  const shapeUp = pointingShape.onPointerUp?.bind(pointingShape)
  const shapeLongPress = pointingShape.onLongPress?.bind(pointingShape)

  pointingShape.onEnter = (info: TLPointerEventInfo & { shape: TLShape }, from: string) => {
    pendingId = null
    if (isFinger(editor, info)) {
      const target = editor.getOutermostSelectableShape(info.shape)
      if (!editor.getSelectedShapeIds().includes(target.id) && !editor.isAncestorSelected(target)) {
        pendingId = target.id
        pendingEnter = () => shapeEnter?.(info, from)
        return
      }
    }
    shapeEnter?.(info, from)
  }
  pointingShape.onPointerMove = (info) => {
    if (!pendingId) {
      shapeMove?.(info)
      return
    }
    if (editor.inputs.getIsDragging()) select.transition(TouchPanning.id, info)
  }
  pointingShape.onLongPress = (info) => {
    if (!pendingId) {
      shapeLongPress?.(info)
      return
    }
    // Holding picks the card up: select it now, and the next move drags it.
    pendingId = null
    pendingEnter?.()
  }
  pointingShape.onPointerUp = (info) => {
    if (!pendingId) {
      shapeUp?.(info)
      return
    }
    if (editor.getShape(pendingId)) {
      editor.markHistoryStoppingPoint("selecting shape")
      editor.setSelectedShapes([pendingId])
    }
    select.transition("idle", info)
  }
}
