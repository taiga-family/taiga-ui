import {type HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {
    type ComponentFixture,
    fakeAsync,
    flushMicrotasks,
    TestBed,
} from '@angular/core/testing';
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
import {firstValueFrom, NEVER, Subject} from 'rxjs';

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

    it('completes after the leave animation and lets the subscriber move focus', fakeAsync(() => {
        const content: HTMLElement = fixture.debugElement.query(
            By.css('.t-root-content'),
        ).nativeElement;

        const target = document.createElement('input');
        const animation = new Subject<void>();
        const complete = jest.fn();

        content.append(target);
        service.open('Test').subscribe({
            complete: () => {
                target.focus();

                complete(
                    content.hasAttribute('inert'),
                    document.querySelector('tui-modal'),
                );
            },
        });

        const modal: HTMLElement = fixture.debugElement.query(
            By.css('tui-modal'),
        ).nativeElement;

        modal.getAnimations = jest
            .fn()
            .mockReturnValue([{finished: firstValueFrom(animation)}]);
        flushMicrotasks();
        modal.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
        flushMicrotasks();

        expect(complete).not.toHaveBeenCalled();
        expect(modal.isConnected).toBe(true);

        animation.next();
        flushMicrotasks();

        expect(complete).toHaveBeenCalledTimes(1);
        expect(complete).toHaveBeenCalledWith(false, null);
        expect(document.activeElement).toBe(target);
    }));

    it('delivers the result after closing and ignores later values', fakeAsync(() => {
        const content = jest.fn<string, [TuiDialogContext<number, unknown>]>(
            () => 'Test',
        );

        const next = jest.fn();
        const complete = jest.fn();

        service.open<number>(content).subscribe({next, complete});

        const [context] = content.mock.lastCall!;

        context.$implicit.next(1);
        context.completeWith(2);
        context.$implicit.next(3);

        expect(next.mock.calls).toEqual([[1]]);

        flushMicrotasks();

        expect(next.mock.calls).toEqual([[1], [2]]);
        expect(complete).toHaveBeenCalledTimes(1);
    }));

    it('can close while an infinite animation is running', fakeAsync(() => {
        const complete = jest.fn();

        service.open('Test').subscribe({complete});

        const modal: HTMLElement = fixture.debugElement.query(
            By.css('tui-modal'),
        ).nativeElement;

        modal.getAnimations = jest.fn().mockReturnValue([
            {
                effect: {getComputedTiming: () => ({endTime: Infinity})},
                finished: firstValueFrom(NEVER),
            },
        ]);
        flushMicrotasks();
        modal.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
        flushMicrotasks();

        expect(modal.isConnected).toBe(false);
        expect(complete).toHaveBeenCalledTimes(1);
    }));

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
