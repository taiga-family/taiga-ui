import {type HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {TuiActiveZone} from '@taiga-ui/cdk';
import {
    provideTaiga,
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

        it('detaches dialog when parent zone is activated again', () => {
            const button = fixture.debugElement.query(By.css('button'));

            button.nativeElement.focus();
            button.nativeElement.click();
            fixture.detectChanges();

            const dialogButton = fixture.debugElement.query(By.css('tui-dialog button'));

            dialogButton.nativeElement.focus();
            button.nativeElement.focus();
            dialogButton.nativeElement.focus();

            expect(fixture.componentInstance.onActive).toHaveBeenCalledTimes(2);
            expect(fixture.componentInstance.onActive).toHaveBeenNthCalledWith(1, true);
            expect(fixture.componentInstance.onActive).toHaveBeenNthCalledWith(2, false);
        });
    });
});
