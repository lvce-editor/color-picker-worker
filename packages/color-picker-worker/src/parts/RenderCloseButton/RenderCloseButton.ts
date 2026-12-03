import type { ColorPickerState } from '../ColorPickerState/ColorPickerState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as GetColorPickerVirtualDom from '../GetColorPickerVirtualDom/GetColorPickerVirtualDom.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'

export const renderCloseButton = (oldState: ColorPickerState, newState: ColorPickerState): RenderCommand => {
  const { uid } = newState
  const dom = GetColorPickerVirtualDom.getColorPickerVirtualDom(newState)
  return [RenderMethod.SetDom2, uid, dom]
}
