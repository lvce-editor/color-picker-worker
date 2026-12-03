import { EditorWorker } from '@lvce-editor/rpc-registry'
import type { ColorPickerState } from '../ColorPickerState/ColorPickerState.ts'

interface ColorPickerCommand<Args extends readonly unknown[]> {
  (state: ColorPickerState, ...args: Args): ColorPickerState | Promise<ColorPickerState>
}

interface UpdateEditorColor {
  (editorUid: number, color: string): Promise<unknown>
}

const updateEditorColor = (editorUid: number, color: string): Promise<unknown> => {
  return EditorWorker.invoke('Editor.updateColorPickerValue', editorUid, color)
}

export const withEditorColorUpdate = <Args extends readonly unknown[]>(
  command: ColorPickerCommand<Args>,
  update: UpdateEditorColor = updateEditorColor,
): ColorPickerCommand<Args> => {
  return async (state: ColorPickerState, ...args: Args): Promise<ColorPickerState> => {
    const { parentUid, selectedColor } = state
    const newState = await command(state, ...args)
    if (newState.selectedColor !== selectedColor) {
      await update(parentUid, newState.selectedColor)
    }
    return newState
  }
}
