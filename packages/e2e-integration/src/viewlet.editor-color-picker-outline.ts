import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-color-picker-outline'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, Main }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  const uri = `${tmpDir}/file.txt`
  await FileSystem.writeFile(uri, 'abc')
  await Main.openInput({ editorInput: { type: 'editor', uri, forceText: true }, focus: true })

  // act
  await Editor.openColorPicker()

  // assert
  const colorPicker = Locator('.ColorPicker')
  await expect(colorPicker).toBeVisible()
  await expect(colorPicker).toHaveCSS('outline-style', 'none')
}
