import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {EMPTY_CLIENT_RECT} from '@taiga-ui/cdk';
import {
    provideTaiga,
    TUI_VIEWPORT,
    TuiHint,
    type TuiHintDirection,
    TuiHintPosition,
    type TuiPoint,
    TuiRoot,
} from '@taiga-ui/core';

describe('Hint position', () => {
    @Component({
        imports: [TuiHint, TuiRoot],
        template: `
            <tui-root>
                <span
                    id="hint-host"
                    tuiHint="Hint"
                    [tuiHintCentered]="centered()"
                    [tuiHintDirection]="direction()"
                >
                    Host
                </span>
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly centered = signal(true);
        public readonly direction = signal<TuiHintDirection>('start-top');
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [
                provideTaiga(),
                {
                    provide: TUI_VIEWPORT,
                    useValue: {
                        getClientRect: () => ({
                            ...EMPTY_CLIENT_RECT,
                            right: 1000,
                            bottom: 1000,
                        }),
                    },
                },
            ],
        });
        await TestBed.compileComponents();
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it.each([
        {direction: 'top-start', centered: false, width: 80, ltr: 280, rtl: 300},
        {direction: 'top-end', centered: false, width: 80, ltr: 300, rtl: 280},
        {direction: 'bottom-start', centered: false, width: 20, ltr: 232, rtl: 288},
        {direction: 'bottom-end', centered: false, width: 20, ltr: 288, rtl: 232},
        {direction: 'bottom-start', centered: true, width: 80, ltr: 262, rtl: 318},
        {direction: 'bottom-end', centered: true, width: 80, ltr: 318, rtl: 262},
        {direction: 'start', centered: true, width: 80, ltr: 192, rtl: 388},
        {direction: 'end-top', centered: false, width: 80, ltr: 388, rtl: 192},
    ] as const)(
        'positions $direction in LTR and RTL when centered=$centered and host width=$width',
        ({direction, centered, width, ltr, rtl}) => {
            const getPosition = setup(centered, {width});

            expect(getPosition(direction, 'ltr')[0]).toBe(ltr);
            expect(getPosition(direction, 'rtl')[0]).toBe(rtl);
        },
    );

    it('falls back to bottom-start in RTL when top does not fit', () => {
        const getPosition = setup(true, {top: 20});

        expect(getPosition('top', 'rtl')).toEqual([318, 108]);
    });

    it.each([
        {centered: true, height: 80, top: 262, bottom: 318},
        {centered: false, height: 80, top: 300, bottom: 280},
        {centered: false, height: 20, top: 288, bottom: 232},
    ])(
        'positions side hints when centered=$centered and host height=$height',
        ({centered, height, top, bottom}) => {
            const getPosition = setup(centered, {height});

            for (const direction of [
                'start-top',
                'start-bottom',
                'end-top',
                'end-bottom',
            ] as const) {
                const expectedTop = direction.endsWith('top') ? top : bottom;
                const [, actualTop] = getPosition(direction, 'ltr');

                expect(actualTop).toBe(expectedTop);
            }
        },
    );

    function setup(centered: boolean, {width = 80, height = 80, top = 300}) {
        const fixture = TestBed.createComponent(Test);
        const component = fixture.componentInstance;

        component.centered.set(centered);
        fixture.detectChanges();

        const debugElement = fixture.debugElement.query(By.css('#hint-host'));
        const element = debugElement.nativeElement as HTMLElement;
        const position = debugElement.injector.get(TuiHintPosition);

        jest.spyOn(element, 'getBoundingClientRect').mockReturnValue({
            ...EMPTY_CLIENT_RECT,
            left: 300,
            top,
            right: 300 + width,
            bottom: top + height,
            width,
            height,
        });

        return (direction: TuiHintDirection, dir: 'ltr' | 'rtl'): TuiPoint => {
            element.dir = dir;
            component.direction.set(direction);
            fixture.detectChanges();

            return position.getPosition({...EMPTY_CLIENT_RECT, width: 100, height: 100});
        };
    }
});
