import type { ColorPickerState } from '../ColorPickerState/ColorPickerState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export interface Renderer {
  (oldState: ColorPickerState, newState: ColorPickerState): RenderCommand
}
