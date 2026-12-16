import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {TuiCarousel} from '@taiga-ui/core';

@Component({
    imports: [TuiCarousel],
    template: `
        <button
            type="button"
            (click)="update()"
        >
            Update bounds
        </button>
        <tui-carousel
            [index]="index()"
            [max]="max()"
            [min]="min()"
            (indexChange)="onIndexChange($event)"
        >
            <ng-container *tuiItem="let index">{{ index }}</ng-container>
        </tui-carousel>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class TestCarousel {
    protected readonly index = signal(4);
    protected readonly min = signal(0);
    protected readonly max = signal(8);

    public onIndexChange(index: number): void {
        this.index.set(index);
    }

    protected update(): void {
        this.min.set(5);
        this.max.set(10);
        this.index.set(5);
    }
}

describe('Carousel', () => {
    it('shows the first slide when the active index becomes the minimum', () => {
        cy.mount(TestCarousel).then(({component}) => {
            cy.spy(component, 'onIndexChange').as('indexChange');
        });

        cy.get('tui-carousel').should(([carousel]) => {
            expect(carousel?.clientWidth).to.be.greaterThan(0);
            expect(carousel?.scrollLeft).to.equal(carousel?.clientWidth);
        });

        cy.contains('button', 'Update bounds').click();

        cy.get('tui-carousel').should(([carousel]) => {
            expect(carousel?.scrollLeft).to.equal(0);
            expect(carousel?.querySelector('.t-item')?.textContent?.trim()).to.equal('5');
        });

        // Give the intersection observer and its scheduled frame time to respond.
        cy.window().then(
            async (win) =>
                new Promise<void>((resolve) => {
                    win.requestAnimationFrame(() =>
                        win.requestAnimationFrame(() => resolve()),
                    );
                }),
        );

        cy.get('@indexChange').should('not.have.been.called');
    });
});
