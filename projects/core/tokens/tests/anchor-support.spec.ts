import {TestBed} from '@angular/core/testing';
import {WA_CSS} from '@ng-web-apis/common';
import {TUI_ANCHOR_SUPPORT} from '@taiga-ui/core';

describe('TUI_ANCHOR_SUPPORT', () => {
    it.each([
        ['anchor-valid', true],
        ['anchors-valid', true],
        ['none', false],
    ])('detects support for %s', (supported, expected) => {
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: WA_CSS,
                    useValue: {
                        supports: (property: string, value: string) =>
                            property === 'position-visibility' && value === supported,
                    },
                },
            ],
        });

        expect(TestBed.inject(TUI_ANCHOR_SUPPORT)).toBe(expected);
    });
});
