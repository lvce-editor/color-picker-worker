import { EventExpression } from '@lvce-editor/constants'
import type { DomEventListener } from '../DomEventListener/DomEventListener.ts'
import * as DomEventListenerFunctions from '../DomEventListenerFunctions/DomEventListenerFunctions.ts'

export const getEventListeners = (uid: number, widgetId: number): readonly DomEventListener[] => {
  // TODO uncomplicate event listeners
  return [
    {
      name: DomEventListenerFunctions.HandleColorAreaPointerDown,
      params: [
        'executeWidgetCommand',
        'ColorPicker',
        'ColorPicker.handleColorAreaPointerDown',
        uid,
        widgetId,
        EventExpression.ClientX,
        EventExpression.ClientY,
      ],
      trackPointerEvents: [DomEventListenerFunctions.HandleColorAreaPointerMove, DomEventListenerFunctions.HandleColorAreaPointerUp],
    },
    {
      name: DomEventListenerFunctions.HandleColorAreaPointerMove,
      params: [
        'executeWidgetCommand',
        'ColorPicker',
        'ColorPicker.handleColorAreaPointerMove',
        uid,
        widgetId,
        EventExpression.ClientX,
        EventExpression.ClientY,
      ],
    },
    {
      name: DomEventListenerFunctions.HandleColorAreaPointerUp,
      params: ['executeWidgetCommand', 'ColorPicker', 'ColorPicker.handleColorAreaPointerUp', uid, widgetId],
    },
    {
      name: DomEventListenerFunctions.HandleSliderPointerDown,
      params: [
        'executeWidgetCommand',
        'ColorPicker',
        'ColorPicker.handleSliderPointerDown',
        uid,
        widgetId,
        EventExpression.ClientX,
        EventExpression.ClientY,
      ],
      trackPointerEvents: [DomEventListenerFunctions.HandleSliderPointerMove, DomEventListenerFunctions.HandleSliderPointerUp],
    },
    {
      name: DomEventListenerFunctions.HandleSliderPointerMove,
      params: [
        'executeWidgetCommand',
        'ColorPicker',
        'ColorPicker.handleSliderPointerMove',
        uid,
        widgetId,
        EventExpression.ClientX,
        EventExpression.ClientY,
      ],
    },
    {
      name: DomEventListenerFunctions.HandleSliderPointerUp,
      params: ['executeWidgetCommand', 'ColorPicker', 'ColorPicker.handleSliderPointerUp', uid, widgetId],
    },
    {
      name: DomEventListenerFunctions.HandleSliderKeyDown,
      params: ['executeWidgetCommand', 'ColorPicker', 'ColorPicker.handleSliderKeyDown', uid, widgetId, EventExpression.Key],
    },
    {
      name: DomEventListenerFunctions.HandleCloseButton,
      params: ['executeWidgetCommand', 'ColorPicker', 'ColorPicker.handleCloseButton', uid, widgetId],
    },
    {
      name: DomEventListenerFunctions.HandleContextMenu,
      params: ['executeWidgetCommand', 'ColorPicker', 'ColorPicker.handleContextMenu', uid, widgetId],
    },
  ]
}
