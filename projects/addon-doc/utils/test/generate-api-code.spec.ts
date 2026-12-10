import {tuiGenerateApiCode} from '../generate-api-code';

describe('tuiGenerateApiCode', () => {
    it('builds markup from API table values', () => {
        expect(
            tuiGenerateApiCode(
                'button',
                [
                    {name: '[size]', type: 'TuiSizeXS | TuiSizeL', value: 'm'},
                    {name: '[loading]', type: 'boolean', value: true},
                    {name: '(click)', type: 'string', value: 'noop'},
                    {name: '[hidden]', type: 'boolean', value: false},
                ],
                'Button',
                'tuiButton type="button"',
            ),
        ).toBe(
            `<button
    tuiButton type="button"
    [size]="'m'"
    [loading]="true"
>
    Button
</button>`,
        );
    });

    it('escapes apostrophes in object bindings', () => {
        expect(
            tuiGenerateApiCode('button', [
                {name: '[iconStart]', type: 'object', value: {name: "Bob's button"}},
            ]),
        ).toBe(`<button
    [iconStart]='{"name":"Bob&#39;s button"}'
></button>`);
    });

    it('preserves JSON backslash escapes in object bindings', () => {
        expect(
            tuiGenerateApiCode('div', [
                {name: '[config]', type: 'object', value: {text: 'a\nb'}},
            ]),
        ).toBe(String.raw`<div
    [config]='{"text":"a\nb"}'
></div>`);
    });
});
