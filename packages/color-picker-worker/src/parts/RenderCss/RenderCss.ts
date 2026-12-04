import type { ColorPickerState } from '../ColorPickerState/ColorPickerState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import { generateCss } from '../GenerateCss/GenerateCss.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'

export const renderCss = (oldState: ColorPickerState, newState: ColorPickerState): RenderCommand => {
  const { color, colorAreaOffsetX, colorAreaOffsetY, offsetX, uid } = newState
  const css = generateCss(offsetX, color, colorAreaOffsetX, colorAreaOffsetY)
  return [RenderMethod.SetCss, uid, css]
}
