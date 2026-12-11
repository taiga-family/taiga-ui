import {ChangeDetectionStrategy, Component, type ElementRef} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {provideTaiga, TuiDropdown, TuiRoot} from '@taiga-ui/core';
import {PolymorpheusTemplate} from '@taiga-ui/polymorpheus';
import {TuiPageObject} from '@taiga-ui/testing';

describe('TuiDropdownDirective', () => {
    @Component({
        imports: [PolymorpheusTemplate, TuiDropdown, TuiRoot],
        template: `
            <tui-root>
                <button
                    automation-id="tui-dropdown-directive__button"
                    type="button"
                >
                    Element content
                </button>
                <div
                    [tuiDropdown]="dropdown"
                    [tuiDropdownManual]="open"
                >
                    Hosty host
                    <button
                        automation-id="tui-dropdown-directive__host"
                        type="button"
                    >
                        Element content
                    </button>
                </div>
                <div
                    tuiDropdown="Automatic dropdown"
                    tuiDropdownAuto
                    [tuiDropdownEnabled]="enabled"
                >
                    <button
                        automation-id="tui-dropdown-directive__trigger"
                        type="button"
                    >
                        Open
                    </button>
                    <button
                        automation-id="tui-dropdown-directive__other"
                        type="button"
                    >
                        Other
                    </button>
                </div>
                <ng-template
                    #dropdown="polymorpheus"
                    polymorpheus
                >
                    <div automation-id="tui-dropdown-directive__item">
                        Droppy down
                        <input automation-id="tui-dropdown-directive__input" />
                    </div>
                </ng-template>
            </tui-root>
        `,
        // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
        changeDetection: ChangeDetectionStrategy.Default,
    })
    class Test {
        public enabled = true;
        public open = false;
    }

    let fixture: ComponentFixture<Test>;
    let pageObject: TuiPageObject<Test>;
    let testComponent: Test;

    const testContext = {
        get prefix() {
            return 'tui-dropdown-directive__';
        },
    };

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [provideTaiga()],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);
        pageObject = new TuiPageObject(fixture);
        testComponent = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('when tuiDropdownManual = false, dropdown is not shown', () => {
        expect(getDropdown()).toBeNull();
    });

    it('when tuiDropdownManual = true, dropdown is shown', () => {
        testComponent.open = true;
        fixture.detectChanges();

        expect(getDropdown()?.nativeElement.textContent?.trim()).toBe('Droppy down');
    });

    it('closes an existing automatic dropdown on focus loss after opening is disabled', () => {
        const trigger = pageObject.getByAutomationId('tui-dropdown-directive__trigger')!;
        const other = pageObject.getByAutomationId('tui-dropdown-directive__other')!;
        const dropdown = (): HTMLElement | null =>
            fixture.nativeElement.querySelector('tui-dropdown');

        trigger.nativeElement.click();
        fixture.detectChanges();
        expect(dropdown()).not.toBeNull();

        testComponent.enabled = false;
        fixture.detectChanges();
        expect(dropdown()).not.toBeNull();

        other.nativeElement.dispatchEvent(new FocusEvent('focusin', {bubbles: true}));
        fixture.detectChanges();
        expect(dropdown()).toBeNull();
    });

    function getDropdown(): ElementRef<HTMLDivElement> | null {
        return pageObject.getByAutomationId(`${testContext.prefix}item`);
    }
});
