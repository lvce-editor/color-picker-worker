import { test, expect } from '@jest/globals'
import type { ColorPickerState } from '../src/parts/ColorPickerState/ColorPickerState.ts'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as RenderMethod from '../src/parts/RenderMethod/RenderMethod.ts'
import * as RenderUid from '../src/parts/RenderUid/RenderUid.ts'

test('renderUid', () => {
  const oldState: ColorPickerState = CreateDefaultState.createDefaultState()
  const newState: ColorPickerState = {
    ...CreateDefaultState.createDefaultState(),
    parentUid: 2,
    uid: 1,
  }
  const result = RenderUid.renderUid(oldState, newState)
  expect(result).toStrictEqual([RenderMethod.SetUid, 1, 2])
})
