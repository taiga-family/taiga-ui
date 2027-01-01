import {type HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {TuiActiveZone} from '@taiga-ui/cdk';
import {
    provideTaiga,
    type TuiDialogContext,
    tuiDialogOptionsProvider,
    TuiDialogService,
    TuiRoot,
} from '@taiga-ui/core';
import {TuiDialogHarness} from '@taiga-ui/testing';

describe('Dialogs', () => {
    @Component({
        imports: [TuiActiveZone, TuiRoot],
        template: `
            <tui-root>
                <div (tuiActiveZoneChange)="onActive($event)">
                    <button
                        type="button"
                        (click)="dialogs.open('Dialog').subscribe()"
                    >
                        Open dialog
                    </button>
                </div>
            </tui-root>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public dialogs = inject(TuiDialogService);
        public onActive = jest.fn();
    }

    const closable = false;
    let fixture: ComponentFixture<Test>;
    let service: TuiDialogService;
    let loader: HarnessLoader;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [tuiDialogOptionsProvider({closable}), provideTaiga()],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);
        loader = TestbedHarnessEnvironment.loader(fixture);
        service = TestBed.inject(TuiDialogService);
        fixture.detectChanges();
    });

    describe('close button', () => {
        it('when closable = false is absent', async () => {
            service.open('Test').subscribe();
            fixture.detectChanges();

            const dialog = await loader.getHarness(TuiDialogHarness);

            expect(await dialog.getCloseButton()).toBeNull();
        });
    });

    describe('size', () => {
        it('supports content-driven width', () => {
            service.open('Test', {size: null}).subscribe();
            fixture.detectChanges();

            const dialog = fixture.debugElement.query(By.css('tui-dialog'));

            expect(dialog.nativeElement.getAttribute('data-size')).toBeNull();
        });
    });

    it.each([
        ['fullscreen', 120, '120px'],
        ['fullscreen', 0, ''],
        ['taiga', 120, '120px'],
    ])(
        'captures the modal scroll offset before the leave animation for %s at %i',
        (appearance, offset, expected) => {
            const subscription = service.open('Test', {appearance}).subscribe();

            fixture.detectChanges();

            const dialog: HTMLElement = fixture.debugElement.query(
                By.css('tui-dialog'),
            ).nativeElement;

            const modal: HTMLElement = fixture.debugElement.query(
                By.css('tui-modal'),
            ).nativeElement;

            const animation = {animationName: 'leave', finished: Promise.resolve()};
            const getScrollOffset = jest.fn(() =>
                modal.style.getPropertyValue('--t-scrolled'),
            );

            modal.firstElementChild!.scrollTop = offset;
            Object.defineProperty(dialog, 'getAnimations', {
                value: () => {
                    if (!dialog.classList.contains('tui-leave')) {
                        return [];
                    }

                    getScrollOffset();

                    return [animation];
                },
            });
            subscription.unsubscribe();

            expect(dialog.isConnected).toBe(true);
            expect(getScrollOffset).toHaveReturnedWith(expected);
        },
    );

    it('releases the page before completing on Escape', () => {
        const root: HTMLElement = fixture.nativeElement;
        const inert = (): Element[] => Array.from(root.querySelectorAll('[inert]'));
        const complete = jest.fn(inert);

        service.open('Test').subscribe({complete});

        const modal = root.querySelector('tui-modal')!;

        expect(inert()).toEqual([root.querySelector('.t-root-content')]);
        modal.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
        expect(complete).toHaveReturnedWith([modal]);
    });

    it('ignores reentrant values while delivering the closing result', () => {
        const next = jest.fn();
        const complete = jest.fn();

        service.open<number>('Test').subscribe({next, complete});

        const context: TuiDialogContext<number> = fixture.debugElement.query(
            By.css('tui-modal'),
        ).componentInstance.context;

        context.$implicit.next(1);
        next.mockImplementationOnce(() => context.$implicit.next(3));
        context.completeWith(2);

        expect(next.mock.calls).toEqual([[1], [2]]);
        expect(complete).toHaveBeenCalledTimes(1);
    });

    it('keeps the page inert until the last modal starts closing', async () => {
        const root: HTMLElement = fixture.nativeElement;
        const content = root.querySelector('.t-root-content')!;
        const outer = service.open('Outer').subscribe();
        const inner = service.open('Inner').subscribe();

        fixture.detectChanges();
        expect(content.hasAttribute('inert')).toBe(true);
        expect(root.querySelectorAll('tui-modal')).toHaveLength(2);

        inner.unsubscribe();
        await fixture.whenStable();

        expect(root.querySelectorAll('tui-modal')).toHaveLength(1);
        expect(content.hasAttribute('inert')).toBe(true);

        outer.unsubscribe();
        await fixture.whenStable();

        expect(root.querySelector('tui-modal')).toBeNull();
        expect(content.hasAttribute('inert')).toBe(false);
    });

    it('keeps a modal opened by the completion callback active', async () => {
        const root: HTMLElement = fixture.nativeElement;
        const content = root.querySelector('.t-root-content')!;
        const open = jest.fn(() => service.open('Next').subscribe());

        service.open('First').subscribe({complete: open});
        fixture.detectChanges();

        const context: TuiDialogContext<unknown> = fixture.debugElement.query(
            By.css('tui-modal'),
        ).componentInstance.context;

        context.$implicit.complete();
        await fixture.whenStable();

        expect(open).toHaveBeenCalledTimes(1);
        expect(root.querySelectorAll('tui-modal')).toHaveLength(1);
        expect(content.hasAttribute('inert')).toBe(true);
        open.mock.results[0]!.value.unsubscribe();
    });

    it('restores focus when the focused modal is destroyed', async () => {
        const root: HTMLElement = fixture.nativeElement;
        const trigger = root.querySelector('button')!;

        trigger.focus();

        const subscription = service.open('Test').subscribe();

        fixture.detectChanges();
        await fixture.whenStable();

        const modal = root.querySelector<HTMLElement>('tui-modal')!;

        modal.focus();
        expect(document.activeElement).toBe(modal);

        subscription.unsubscribe();
        await fixture.whenStable();

        expect(root.querySelector('tui-modal')).toBeNull();
        expect(document.activeElement).toBe(trigger);
    });

    describe('active zone', () => {
        it('stays true when dialog is activated', () => {
            const button = fixture.debugElement.query(By.css('button'));

            button.nativeElement.focus();
            button.nativeElement.click();
            fixture.detectChanges();
            fixture.debugElement.query(By.css('tui-dialog button')).nativeElement.focus();

            expect(fixture.componentInstance.onActive).toHaveBeenCalledTimes(1);
            expect(fixture.componentInstance.onActive).toHaveBeenCalledWith(true);
        });
    });
});
