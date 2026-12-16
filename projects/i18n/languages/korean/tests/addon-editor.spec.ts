import {TUI_KOREAN_LANGUAGE_ADDON_EDITOR} from '../addon-editor';

describe('Korean editor translations', () => {
    const {toolbarTools} = TUI_KOREAN_LANGUAGE_ADDON_EDITOR;

    it('uses the intended UI sense of previously mistranslated labels', () => {
        expect(toolbarTools.font).toBe('글꼴');
        expect(toolbarTools.font).not.toBe('세례반');
        expect(toolbarTools.bold).toBe('굵게');
        expect(toolbarTools.bold).not.toBe('용감한');
        expect(toolbarTools.justify).toBe('정렬');
        expect(toolbarTools.justify).not.toBe('신이 옳다고 하다');
        expect(toolbarTools.justifyFull).toBe('양쪽 정렬');
        expect(toolbarTools.undo).toBe('실행 취소');
        expect(toolbarTools.undo).not.toBe('끄르다');
        expect(toolbarTools.indent).toBe('들여쓰기');
        expect(toolbarTools.code).toBe('코드');
        expect(toolbarTools.clear).toBe('서식 지우기');
        expect(toolbarTools.splitCells).toBe('셀 분할');
        expect(TUI_KOREAN_LANGUAGE_ADDON_EDITOR.editorEditLink.anchorExample).toBe(
            '앵커',
        );
        expect(TUI_KOREAN_LANGUAGE_ADDON_EDITOR.editorEditLink.anchorExample).not.toBe(
            '닻',
        );
    });
});
