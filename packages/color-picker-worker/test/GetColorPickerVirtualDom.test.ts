import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as AriaRoles from '../src/parts/AriaRoles/AriaRoles.ts'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as GetColorPickerVirtualDom from '../src/parts/GetColorPickerVirtualDom/GetColorPickerVirtualDom.ts'
import * as TabIndex from '../src/parts/TabIndex/TabIndex.ts'

test('getColorPickerVirtualDom', () => {
  const state = CreateDefaultState.createDefaultState()
  const dom = GetColorPickerVirtualDom.getColorPickerVirtualDom(state)
  expect(dom).toStrictEqual([
    {
      childCount: 2,
      className: 'Viewlet ColorPicker',
      onContextMenu: DomEventListenerFunctions.HandleContextMenu,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 4,
      className: 'ColorPickerRectangle',
      onPointerDown: DomEventListenerFunctions.HandleColorAreaPointerDown,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: 'ColorPickerBackgroundColor',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: 'ColorPickerLight',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: 'ColorPickerDark',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: 'ColorPickerSelectionThumb',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 2,
      className: 'ColorPickerBottom',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: 'ColorPickerSliderWrapper',
      onKeyDown: DomEventListenerFunctions.HandleSliderKeyDown,
      onPointerDown: DomEventListenerFunctions.HandleSliderPointerDown,
      role: AriaRoles.Slider,
      tabIndex: TabIndex.Focusable,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: 'ColorPickerSlider',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 0,
      className: 'ColorPickerSliderThumb',
      type: VirtualDomElements.Div,
    },
  ])
})
