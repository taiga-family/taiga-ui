import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {TuiItem} from '@taiga-ui/cdk';
import {provideTaiga, TuiExpand, TuiTextfield} from '@taiga-ui/core';

describe('TuiExpand', () => {
    @Component({
        imports: [TuiExpand, TuiItem, TuiTextfield],
        template: `
            <tui-expand
                id="own"
                [expanded]="expanded()"
            >
                @if (true) {
                    <ng-container>
                        <p *tuiItem>Lazy content</p>
                    </ng-container>
                }
            </tui-expand>

            <tui-expand
                id="textfield"
                [expanded]="expanded()"
            >
                <tui-textfield multi>
                    <p *tuiItem>Textfield item</p>
                </tui-textfield>
            </tui-expand>

            <tui-expand
                id="nested"
                [expanded]="expanded()"
            >
                <tui-expand>
                    <p *tuiItem>Nested lazy content</p>
                </tui-expand>
            </tui-expand>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly expanded = signal(false);
    }

    let fixture: ComponentFixture<Test>;

    beforeEach(() => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});
        fixture = TestBed.createComponent(Test);
        fixture.detectChanges();
    });

    it('renders its own item only when expanded', () => {
        expect(getItems('#own')).toHaveLength(0);

        expand();

        expect(getItems('#own')).toHaveLength(1);
    });

    it.each(['#textfield', '#nested'])(
        'does not render an item of another component inside %s',
        (selector) => {
            expand();

            expect(getItems(selector)).toHaveLength(0);
        },
    );

    function expand(): void {
        fixture.componentInstance.expanded.set(true);
        fixture.detectChanges();
    }

    function getItems(selector: string): NodeListOf<HTMLElement> {
        return fixture.nativeElement.querySelectorAll(`${selector} p`);
    }
});
