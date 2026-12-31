import {ChangeDetectionStrategy, Component, viewChild} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {tuiIsPresent} from '@taiga-ui/cdk';
import {provideTaiga} from '@taiga-ui/core';
import {TuiPagination} from '@taiga-ui/kit';
import {TuiPageObject} from '@taiga-ui/testing';

interface TuiPaginationParams {
    readonly activePadding?: number;

    readonly index?: number;

    readonly length?: number;

    readonly sidePadding?: number;
}

describe('TuiPaginationComponent', () => {
    @Component({
        imports: [TuiPagination],
        template: `
            <tui-pagination
                [activePadding]="activePadding"
                [disabled]="disabled"
                [focusable]="focusable"
                [length]="length"
                [sidePadding]="sidePadding"
                [(index)]="index"
            />
        `,
        // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
        changeDetection: ChangeDetectionStrategy.Default,
    })
    class Test {
        public readonly component = viewChild.required(TuiPagination);
        public disabled = false;
        public focusable = true;
        public index = 0;
        public length = 50;
        public activePadding = 1;
        public sidePadding = 1;
    }

    let fixture: ComponentFixture<Test>;
    let testComponent: Test;
    let component: TuiPagination;
    let pageObject: TuiPageObject<Test>;

    const testContext = {
        get prefix() {
            return 'tui-pagination__';
        },
    };

    function setParams({
        index,
        length,
        activePadding,
        sidePadding,
    }: TuiPaginationParams): void {
        if (tuiIsPresent<number>(index)) {
            testComponent.index = index;
        }

        if (tuiIsPresent<number>(length)) {
            testComponent.length = length;
        }

        if (tuiIsPresent<number>(activePadding)) {
            testComponent.activePadding = activePadding;
        }

        if (tuiIsPresent<number>(sidePadding)) {
            testComponent.sidePadding = sidePadding;
        }

        fixture.detectChanges();
    }

    function getElements(): readonly number[] {
        return pageObject
            .getAllByAutomationId(`${testContext.prefix}element`)
            .map<number>(({nativeElement}) => {
                const text: string = nativeElement.textContent.trim();

                return text === '…' ? 0 : Number(text);
            });
    }

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [provideTaiga()],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);
        pageObject = new TuiPageObject(fixture);
        testComponent = fixture.componentInstance;
        component = testComponent.component();
    });

    it('removes page buttons from the tab order when focusable is false', () => {
        setParams({index: 1, length: 3});

        const buttons = pageObject.getAllByAutomationId(`${testContext.prefix}element`);

        expect(buttons.map(({nativeElement}) => nativeElement.tabIndex)).toEqual([
            -1, 0, -1,
        ]);

        testComponent.focusable = false;
        fixture.detectChanges();

        expect(buttons.map(({nativeElement}) => nativeElement.tabIndex)).toEqual([
            -1, -1, -1,
        ]);
    });

    afterEach(() => document.body.removeAttribute('dir'));

    it.each([
        {page: 'ltr', dir: 'ltr', next: 'ArrowRight', previous: 'ArrowLeft'},
        {page: 'ltr', dir: 'rtl', next: 'ArrowLeft', previous: 'ArrowRight'},
        {page: 'rtl', dir: 'ltr', next: 'ArrowRight', previous: 'ArrowLeft'},
    ])(
        'moves focus in the visual direction in $dir inside $page',
        ({page, dir, next, previous}) => {
            setParams({index: 1, length: 3});
            document.body.dir = page;
            fixture.nativeElement.dir = dir;

            const buttons = pageObject
                .getAllByAutomationId(`${testContext.prefix}element`)
                .map<HTMLElement>(({nativeElement}) => nativeElement);

            const press = (key: string): void => {
                document.activeElement?.dispatchEvent(
                    new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}),
                );
            };

            buttons[1]?.focus();
            press(next);

            expect(document.activeElement?.textContent?.trim()).toBe('3');

            press(previous);
            press(previous);

            expect(document.activeElement?.textContent?.trim()).toBe('1');
        },
    );

    describe('number of points', () => {
        describe('less than length', () => {
            beforeEach(() => {
                setParams({length: 99});
            });

            it('index = 0', () => {
                setParams({index: 0});

                expect(getElements()).toEqual([1, 2, 3, 4, 5, 0, 99]);
            });

            it('index = 2', () => {
                setParams({index: 2});

                expect(getElements()).toEqual([1, 2, 3, 4, 5, 0, 99]);
            });

            it('index = 4', () => {
                setParams({index: 4});

                expect(getElements()).toEqual([1, 0, 4, 5, 6, 0, 99]);
            });

            it('index = 5', () => {
                setParams({index: 5});

                expect(getElements()).toEqual([1, 0, 5, 6, 7, 0, 99]);
            });

            it('index = 97', () => {
                setParams({index: 97});

                expect(getElements()).toEqual([1, 0, 95, 96, 97, 98, 99]);
            });

            it('index = 98', () => {
                setParams({index: 98});

                expect(getElements()).toEqual([1, 0, 95, 96, 97, 98, 99]);
            });
        });

        describe('is equal to length', () => {
            describe('length = 3', () => {
                beforeEach(() => {
                    setParams({length: 3});
                });

                it('index = 0', () => {
                    setParams({index: 0});

                    expect(getElements()).toEqual([1, 2, 3]);
                });

                it('index = 1', () => {
                    setParams({index: 1});

                    expect(getElements()).toEqual([1, 2, 3]);
                });

                it('index = 2', () => {
                    setParams({index: 2});

                    expect(getElements()).toEqual([1, 2, 3]);
                });
            });

            describe('length = 5', () => {
                beforeEach(() => {
                    setParams({length: 5});
                });

                it('index = 0', () => {
                    setParams({index: 0});

                    expect(getElements()).toEqual([1, 2, 3, 4, 5]);
                });

                it('index = 2', () => {
                    setParams({index: 2});

                    expect(getElements()).toEqual([1, 2, 3, 4, 5]);
                });

                it('index = 4', () => {
                    setParams({index: 4});

                    expect(getElements()).toEqual([1, 2, 3, 4, 5]);
                });
            });
        });
    });

    describe('Page switching arrow behavior', () => {
        it.each([
            {disabled: true, index: 1, length: 3},
            {disabled: false, index: 0, length: 0},
        ])(
            'disables both arrows with disabled=$disabled and length=$length',
            ({disabled, index, length}) => {
                testComponent.disabled = disabled;
                setParams({index, length});

                const root: HTMLElement = fixture.nativeElement;
                const arrows = Array.from(
                    root.querySelectorAll<HTMLButtonElement>('button[tuiIconButton]'),
                );

                for (const arrow of arrows) {
                    arrow.click();
                    expect(testComponent.index).toBe(index);
                }

                expect(arrows.map((arrow) => arrow.disabled)).toEqual([true, true]);
            },
        );

        it('if the first item is selected, the left arrow is disabled, the right arrow is enabled', () => {
            setParams({index: 0});

            const leftArrowDisabledState = component.arrowIsDisabledLeft();
            const rightArrowDisabledState = component.arrowIsDisabledRight();

            expect(leftArrowDisabledState).toBe(true);
            expect(rightArrowDisabledState).toBe(false);
        });

        it('if the second item is selected, the left arrow is on, as well as the right', () => {
            setParams({index: 1});

            const leftArrowDisabledState = component.arrowIsDisabledLeft();
            const rightArrowDisabledState = component.arrowIsDisabledRight();

            expect(leftArrowDisabledState).toBe(false);
            expect(rightArrowDisabledState).toBe(false);
        });

        it('if the last item is selected, the right arrow is disabled, the left arrow is enabled', () => {
            setParams({index: 49});

            const leftArrowDisabledState = component.arrowIsDisabledLeft();
            const rightArrowDisabledState = component.arrowIsDisabledRight();

            expect(leftArrowDisabledState).toBe(false);
            expect(rightArrowDisabledState).toBe(true);
        });

        it('if the penultimate item is selected, the right arrow is on, as well as the left', () => {
            setParams({index: 48});

            const leftArrowDisabledState = component.arrowIsDisabledLeft();
            const rightArrowDisabledState = component.arrowIsDisabledRight();

            expect(leftArrowDisabledState).toBe(false);
            expect(rightArrowDisabledState).toBe(false);
        });
    });
});
