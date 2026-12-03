import type { ColorPickerState } from '../ColorPickerState/ColorPickerState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'

export const renderUid = (oldState: ColorPickerState, newState: ColorPickerState): RenderCommand => {
  const { parentUid, uid } = newState
  return [RenderMethod.SetUid, uid, parentUid]
}
