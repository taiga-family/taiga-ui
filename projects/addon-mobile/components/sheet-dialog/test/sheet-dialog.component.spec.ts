import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {TuiSheetDialogService} from '@taiga-ui/addon-mobile';
import {provideTaiga, TuiRoot} from '@taiga-ui/core';
import {lastValueFrom} from 'rxjs';

describe('TuiSheetDialog swipe-to-dismiss', () => {
    @Component({
        imports: [TuiRoot],
        template: '<tui-root />',
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {}

    let fixture: ComponentFixture<Test>;
    let service: TuiSheetDialogService;

    async function setup(): Promise<void> {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [provideTaiga()],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);
        service = TestBed.inject(TuiSheetDialogService);
        fixture.detectChanges();
    }

    it('closes when the sheet reaches the top after a real touch gesture', async () => {
        await setup();

        const closed = lastValueFrom(service.open('content'), {defaultValue: null});

        fixture.detectChanges();

        const doc = TestBed.inject(DOCUMENT);

        doc.dispatchEvent(new Event('touchstart'));
        doc.dispatchEvent(new Event('touchend'));
        fixture.detectChanges();

        await expect(closed).resolves.toBeNull();
    });
});
