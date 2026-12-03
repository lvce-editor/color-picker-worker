import type { ColorPickerState } from '../ColorPickerState/ColorPickerState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export const renderColor = (oldState: ColorPickerState, newState: ColorPickerState): RenderCommand => {
  const { color, uid } = newState
  return ['setColor', uid, color]
}
