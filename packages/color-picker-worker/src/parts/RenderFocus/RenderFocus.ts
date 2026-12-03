import { ViewletCommand } from '@lvce-editor/constants'
import type { ColorPickerState } from '../ColorPickerState/ColorPickerState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'

export const renderFocus = (oldState: ColorPickerState, newState: ColorPickerState): RenderCommand => {
  return [ViewletCommand.FocusSelector, newState.uid, `.${ClassNames.ColorPickerSliderWrapper}`]
}
