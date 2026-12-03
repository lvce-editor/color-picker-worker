import { test, expect } from '@jest/globals'
import * as GetNewColor from '../src/parts/GetNewColor/GetNewColor.ts'

test.each([
  ['at start', 0, 100, 'hsl(0, 100%, 50%)'],
  ['at middle', 50, 100, 'hsl(180, 100%, 50%)'],
  ['at end', 100, 100, 'hsl(360, 100%, 50%)'],
  ['with different max', 50, 200, 'hsl(90, 100%, 50%)'],
])('getNewColor %s', (_description, offsetX, max, expectedColor) => {
  expect(GetNewColor.getNewColor(offsetX, max)).toBe(expectedColor)
})
