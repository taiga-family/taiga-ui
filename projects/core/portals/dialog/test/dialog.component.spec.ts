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
        const content = jest.fn<string, [TuiDialogContext<number, unknown>]>(
            () => 'Test',
        );

        const next = jest.fn((value: number) => {
            if (value === 2) {
                content.mock.lastCall![0].$implicit.next(3);
            }
        });

        const complete = jest.fn();

        service.open<number>(content).subscribe({next, complete});

        const [context] = content.mock.lastCall!;

        context.$implicit.next(1);
        context.completeWith(2);

        expect(next.mock.calls).toEqual([[1], [2]]);
        expect(complete).toHaveBeenCalledTimes(1);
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
