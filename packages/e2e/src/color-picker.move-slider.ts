import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'color-picker.move-slider'

// This scenario uses the editor-hosted color picker, which requires the full editor integration fixture.
export const skip = 1

export const test: Test = async ({ ColorPicker, Editor, expect, FileSystem, Locator, Main }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/file.txt`, 'abc')
  await Main.openUri(`${tmpDir}/file.txt`)
  await Editor.openColorPicker()

  // act
  await ColorPicker.setRelativeX(100)

  const colorPicker = Locator('.ColorPicker')
  await expect(colorPicker).toBeVisible()
}
