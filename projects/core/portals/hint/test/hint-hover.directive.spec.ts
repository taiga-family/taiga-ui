import {
    ChangeDetectionStrategy,
    Component,
    inject,
    signal,
    type TemplateRef,
    viewChild,
} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {
    type ComponentFixture,
    discardPeriodicTasks,
    fakeAsync,
    TestBed,
    tick,
} from '@angular/core/testing';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {EMPTY_CLIENT_RECT, TuiHoveredService} from '@taiga-ui/cdk';
import {
    provideTaiga,
    TUI_HINT_COMPONENT,
    TuiDialogService,
    TuiDropdown,
    TuiHint,
    TuiHintDirective,
    TuiHintHover,
    TuiRoot,
} from '@taiga-ui/core';
import {PolymorpheusOutlet} from '@taiga-ui/polymorpheus';

describe('TuiHintHover', () => {
    describe('on mobile', () => {
        @Component({
            imports: [TuiHint, TuiRoot],
            template: `
                <tui-root>
                    <button
                        id="hint-host"
                        tuiHint="Tooltip text"
                        type="button"
                        [tuiHintShowDelay]="showDelay()"
                        (click)="onClick()"
                    >
                        Tooltip host
                    </button>
                    <span
                        id="non-interactive-hint-host"
                        tuiHint="Hint on a non-interactive host"
                    >
                        Tooltip host without a primary action
                    </span>
                    <ng-template #dialogContent>
                        <button
                            id="dialog-hint-host"
                            tuiHint="Hint inside dialog"
                            type="button"
                        >
                            Tooltip host inside dialog
                        </button>
                    </ng-template>
                </tui-root>
            `,
            changeDetection: ChangeDetectionStrategy.OnPush,
        })
        class Test {
            private readonly dialogs = inject(TuiDialogService);

            public readonly showDelay = signal(500);
            public readonly dialogContent =
                viewChild.required<TemplateRef<unknown>>('dialogContent');

            public openDialog = false;

            protected onClick(): void {
                if (this.openDialog) {
                    this.dialogs.open('Dialog').subscribe();
                }
            }
        }

        let fixture: ComponentFixture<Test>;

        beforeEach(async () => {
            TestBed.configureTestingModule({
                imports: [Test],
                providers: [provideTaiga(), {provide: WA_IS_MOBILE, useValue: true}],
            });
            await TestBed.compileComponents();
            fixture = TestBed.createComponent(Test);
            fixture.detectChanges();
        });

        afterEach(() => {
            jest.restoreAllMocks();
        });

        it.each([0, 500, 750])(
            'shows immediately on longtap when tuiHintShowDelay is %i',
            fakeAsync((showDelay: number) => {
                fixture.componentInstance.showDelay.set(showDelay);
                fixture.detectChanges();

                document.querySelector('#hint-host')!.dispatchEvent(new Event('longtap'));
                tick(0);
                fixture.detectChanges();
                discardPeriodicTasks();

                expect(document.querySelector('tui-hint')).not.toBeNull();
            }),
        );

        it('does not show over a dialog opened by the same tap', fakeAsync(() => {
            const host = document.querySelector<HTMLElement>('#hint-host')!;

            jest.spyOn(host, 'getBoundingClientRect').mockReturnValue({
                ...EMPTY_CLIENT_RECT,
                right: 40,
                bottom: 40,
                width: 40,
                height: 40,
            });
            jest.spyOn(document, 'elementFromPoint').mockImplementation(
                () => document.querySelector('tui-modal') || host,
            );
            fixture.componentInstance.openDialog = true;

            host.dispatchEvent(new Event('mouseenter'));
            tick(0);
            host.click();
            fixture.detectChanges();
            tick(0);
            fixture.detectChanges();
            discardPeriodicTasks();

            expect(document.querySelector('tui-dialog')).not.toBeNull();
            expect(document.querySelector('tui-hint')).toBeNull();
        }));

        it('hides on outside pointerdown and reopens on longtap', fakeAsync(() => {
            const host = document.querySelector<HTMLElement>('#hint-host')!;

            host.dispatchEvent(new Event('longtap'));
            tick(0);
            fixture.detectChanges();

            expect(document.querySelector('tui-hint')).not.toBeNull();

            document.body.dispatchEvent(new Event('pointerdown', {bubbles: true}));
            tick(100);
            fixture.detectChanges();

            expect(document.querySelector('tui-hint')).toBeNull();

            host.dispatchEvent(new Event('longtap'));
            tick(0);
            fixture.detectChanges();
            discardPeriodicTasks();

            expect(document.querySelector('tui-hint')).not.toBeNull();
        }));

        it('shows for a host inside the open dialog', fakeAsync(() => {
            TestBed.inject(TuiDialogService)
                .open(fixture.componentInstance.dialogContent())
                .subscribe();
            fixture.detectChanges();
            tick(0);
            fixture.detectChanges();

            const host = document.querySelector<HTMLElement>('#dialog-hint-host')!;
            const modal = document.querySelector('tui-modal');

            expect(modal).not.toBeNull();

            jest.spyOn(host, 'getBoundingClientRect').mockReturnValue({
                ...EMPTY_CLIENT_RECT,
                right: 40,
                bottom: 40,
                width: 40,
                height: 40,
            });
            jest.spyOn(document, 'elementFromPoint').mockReturnValue(modal);

            host.dispatchEvent(new Event('longtap'));
            tick(0);
            fixture.detectChanges();
            discardPeriodicTasks();

            expect(document.querySelector('tui-hint')?.textContent?.trim()).toBe(
                'Hint inside dialog',
            );
        }));

        it('hides after the second longtap with the mobile hide delay', fakeAsync(() => {
            const host = document.querySelector<HTMLElement>('#hint-host')!;

            host.dispatchEvent(new Event('longtap'));
            tick(0);
            fixture.detectChanges();

            expect(document.querySelector('tui-hint')).not.toBeNull();

            host.dispatchEvent(new Event('longtap'));
            tick(99);
            fixture.detectChanges();

            expect(document.querySelector('tui-hint')).not.toBeNull();

            tick(1);
            fixture.detectChanges();
            discardPeriodicTasks();

            expect(document.querySelector('tui-hint')).toBeNull();
        }));

        it('stays open after the first tap which also emulates mouseenter', fakeAsync(() => {
            const host = document.querySelector('#non-interactive-hint-host')!;

            host.dispatchEvent(new Event('mouseenter'));
            tick(0);
            host.dispatchEvent(new Event('click'));
            tick(500);
            fixture.detectChanges();
            discardPeriodicTasks();

            expect(document.querySelector('tui-hint')).not.toBeNull();
        }));
    });

    describe('inside dropdown', () => {
        @Component({
            imports: [TuiDropdown, TuiHint, TuiRoot],
            template: `
                <tui-root>
                    <button
                        id="dropdown-host"
                        tuiHint="button hint"
                        type="button"
                        [tuiDropdown]="dropdown"
                        [tuiDropdownManual]="true"
                    >
                        Dropdown
                    </button>
                    <ng-template #dropdown>
                        <span
                            id="dropdown-hint-host"
                            tuiHint="span hint"
                        >
                            Span
                        </span>
                    </ng-template>
                </tui-root>
            `,
            changeDetection: ChangeDetectionStrategy.OnPush,
        })
        class Test {}

        it('does not show the dropdown host hint', fakeAsync(async () => {
            TestBed.configureTestingModule({
                imports: [Test],
                providers: [provideTaiga()],
            });
            await TestBed.compileComponents();
            const fixture = TestBed.createComponent(Test);

            fixture.detectChanges();
            tick(0);
            fixture.detectChanges();

            document
                .querySelector('#dropdown-hint-host')!
                .dispatchEvent(new Event('mouseenter'));
            tick(500);
            fixture.detectChanges();

            const hint = document.querySelector('tui-hint');

            expect(hint?.textContent?.trim()).toBe('span hint');

            hint!.dispatchEvent(new Event('mouseenter'));
            tick(500);
            fixture.detectChanges();
            discardPeriodicTasks();

            expect(
                Array.from(document.querySelectorAll('tui-hint')).map((el) =>
                    el.textContent?.trim(),
                ),
            ).toEqual(['span hint']);
        }));
    });

    describe('nested in a custom hint component', () => {
        @Component({
            selector: 'test-hint',
            imports: [PolymorpheusOutlet],
            template:
                '<span *polymorpheusOutlet="hint.content() as text">{{ text }}</span>',
            changeDetection: ChangeDetectionStrategy.OnPush,
            providers: [TuiHoveredService],
        })
        class CustomHint {
            protected readonly hint = inject(TuiHintDirective);

            constructor() {
                const hover = inject(TuiHintHover);

                inject(TuiHoveredService)
                    .pipe(takeUntilDestroyed())
                    .subscribe((value) => hover.toggle(value));
            }
        }

        @Component({
            imports: [TuiHint, TuiRoot],
            template: `
                <tui-root>
                    <span
                        id="custom-outer-host"
                        [tuiHint]="outerHint"
                    >
                        Outer
                        <ng-template #outerHint>
                            <span
                                id="custom-inner-host"
                                tuiHint="inner hint"
                            >
                                Hover again
                            </span>
                        </ng-template>
                    </span>
                </tui-root>
            `,
            changeDetection: ChangeDetectionStrategy.OnPush,
            providers: [{provide: TUI_HINT_COMPONENT, useValue: CustomHint}],
        })
        class Test {}

        it('keeps the outer custom hint open while hovering the inner tooltip', fakeAsync(async () => {
            TestBed.configureTestingModule({
                imports: [Test],
                providers: [provideTaiga()],
            });
            await TestBed.compileComponents();
            const fixture = TestBed.createComponent(Test);

            fixture.detectChanges();
            tick(0);
            fixture.detectChanges();

            document
                .querySelector('#custom-outer-host')!
                .dispatchEvent(new Event('mouseenter'));
            tick(500);
            fixture.detectChanges();

            const outerHint = document.querySelector('test-hint')!;

            expect(outerHint.querySelector('#custom-inner-host')).not.toBeNull();

            outerHint.dispatchEvent(new Event('mouseenter'));
            document
                .querySelector('#custom-inner-host')!
                .dispatchEvent(new Event('mouseenter'));
            tick(500);
            fixture.detectChanges();

            const innerHint = Array.from(document.querySelectorAll('test-hint')).find(
                (el) => el !== outerHint,
            )!;

            expect(innerHint.textContent?.trim()).toBe('inner hint');

            outerHint.dispatchEvent(new Event('mouseleave'));
            document
                .querySelector('#custom-inner-host')!
                .dispatchEvent(new Event('mouseleave'));
            innerHint.dispatchEvent(new Event('mouseenter'));
            tick(500);
            fixture.detectChanges();
            discardPeriodicTasks();

            expect(document.querySelectorAll('test-hint')).toHaveLength(2);
        }));
    });

    describe('nested', () => {
        @Component({
            imports: [TuiHint, TuiRoot],
            template: `
                <tui-root>
                    <span
                        id="outer-hint-host"
                        [tuiHint]="outerHint"
                    >
                        Outer
                        <ng-template #outerHint>
                            <a
                                id="inner-hint-host"
                                tuiHint="inner hint"
                            >
                                Hover again
                            </a>
                        </ng-template>
                    </span>
                </tui-root>
            `,
            changeDetection: ChangeDetectionStrategy.OnPush,
        })
        class Test {}

        it('keeps the outer hint open when entering the inner hint', fakeAsync(async () => {
            TestBed.configureTestingModule({
                imports: [Test],
                providers: [provideTaiga()],
            });
            await TestBed.compileComponents();
            const fixture = TestBed.createComponent(Test);

            fixture.detectChanges();
            tick(0);
            fixture.detectChanges();

            document
                .querySelector('#outer-hint-host')!
                .dispatchEvent(new Event('mouseenter'));
            tick(500);
            fixture.detectChanges();

            const outerHint = document.querySelector('tui-hint')!;

            expect(outerHint.querySelector('#inner-hint-host')).not.toBeNull();

            outerHint.dispatchEvent(new Event('mouseenter'));
            document
                .querySelector('#inner-hint-host')!
                .dispatchEvent(new Event('mouseenter'));
            tick(500);
            fixture.detectChanges();

            const hints = Array.from(document.querySelectorAll('tui-hint'));
            const innerHint = hints.find((el) => el !== outerHint)!;

            expect(innerHint.textContent?.trim()).toBe('inner hint');

            outerHint.dispatchEvent(new Event('mouseleave'));
            document
                .querySelector('#inner-hint-host')!
                .dispatchEvent(new Event('mouseleave'));
            innerHint.dispatchEvent(new Event('mouseenter'));
            tick(500);
            fixture.detectChanges();
            discardPeriodicTasks();

            expect(document.querySelectorAll('tui-hint')).toHaveLength(2);
        }));
    });
});
