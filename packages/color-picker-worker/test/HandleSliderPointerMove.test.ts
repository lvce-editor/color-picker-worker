import { test, expect } from '@jest/globals'
import type { ColorPickerState } from '../src/parts/ColorPickerState/ColorPickerState.ts'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandleSliderPointerMove from '../src/parts/HandleSliderPointerMove/HandleSliderPointerMove.ts'

test.each([
  ['at start', 0, -12, 'hsl(0, 100%, 50%)'],
  ['at middle', 50, 38, 'hsl(180, 100%, 50%)'],
  ['at end', 100, 88, 'hsl(360, 100%, 50%)'],
  ['below min clamps to min', -10, -12, 'hsl(0, 100%, 50%)'],
  ['above max clamps to max', 200, 88, 'hsl(360, 100%, 50%)'],
])('pointer move %s', (_description, clientX, expectedOffset, expectedColor) => {
  const state: ColorPickerState = {
    ...CreateDefaultState.createDefaultState(),
    isPointerDown: true,
    max: 100,
    min: 0,
  }
  const result = HandleSliderPointerMove.handleSliderPointerMove(state, clientX, 0)
  expect(result.offsetX).toBe(expectedOffset)
  expect(result.color).toBe(expectedColor)
})

test('returns state unchanged when isPointerDown is false', () => {
  const state: ColorPickerState = {
    ...CreateDefaultState.createDefaultState(),
    color: 'hsl(90, 100%, 50%)',
    isPointerDown: false,
    offsetX: 25,
  }
  const clientX: number = 50
  const offsetLeft: number = 0
  const result: ColorPickerState = HandleSliderPointerMove.handleSliderPointerMove(state, clientX, offsetLeft)
  expect(result).toBe(state)
  expect(result.isPointerDown).toBe(false)
  expect(result.offsetX).toBe(25)
  expect(result.color).toBe('hsl(90, 100%, 50%)')
})
