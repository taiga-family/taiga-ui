import {ChangeDetectionStrategy, Component, type ElementRef} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {provideTaiga, TUI_DROPDOWN_ANCHOR, TuiDropdown, TuiRoot} from '@taiga-ui/core';
import {PolymorpheusTemplate} from '@taiga-ui/polymorpheus';
import {TuiPageObject} from '@taiga-ui/testing';

describe('TuiDropdownDirective', () => {
    @Component({
        imports: [PolymorpheusTemplate, TuiDropdown, TuiRoot],
        template: `
            <tui-root>
                <button
                    automation-id="tui-dropdown-directive__button"
                    tuiDropdownContext
                    type="button"
                    [tuiDropdown]="dropdown"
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

    it('attaches the context anchor on first use and keeps it on close', () => {
        const button = fixture.debugElement.query(By.css('[tuiDropdownContext]'));
        const ref = button.injector.get(TUI_DROPDOWN_ANCHOR);

        expect(fixture.nativeElement.querySelector('tui-anchor')).toBeNull();
        button.triggerEventHandler('longtap', {detail: {clientX: 10, clientY: 20}});
        fixture.detectChanges();

        const anchor = ref.nativeElement;

        expect(anchor.nextElementSibling?.localName).toBe('tui-dropdown');

        document.dispatchEvent(new Event('pointerdown'));
        fixture.detectChanges();
        expect(getDropdown()).toBeNull();
        expect(fixture.nativeElement.querySelector('tui-anchor')).toBe(anchor);
        anchor.remove();
        expect(ref.nativeElement.isConnected).toBe(true);
        fixture.destroy();
        expect(anchor.isConnected).toBe(false);
    });

    function getDropdown(): ElementRef<HTMLDivElement> | null {
        return pageObject.getByAutomationId(`${testContext.prefix}item`);
    }
});
