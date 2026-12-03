import type { ColorPickerState } from '../ColorPickerState/ColorPickerState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import { getEventListeners } from '../GetEventListeners/GetEventListeners.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'
import * as WidgetId from '../WidgetId/WidgetId.ts'

export const renderEventListeners = (state: ColorPickerState): RenderCommand => {
  const { uid } = state
  const eventListeners = getEventListeners(uid, WidgetId.ColorPicker)
  return [RenderMethod.SetEventListeners, uid, eventListeners]
}
