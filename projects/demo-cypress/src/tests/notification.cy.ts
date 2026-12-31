import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {TuiNotification} from '@taiga-ui/core';

@Component({
    imports: [TuiNotification],
    template: `
        @for (message of messages; track message) {
            <div
                tuiNotification
                [innerText]="message"
                [size]="size()"
            ></div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class Test {
    protected readonly messages = ['One', 'One\nTwo', 'One\nTwo\nThree'];

    public readonly size = input.required<'l' | 'm' | 's'>();
}

function iconCenter(element: HTMLElement): number {
    const icon = getComputedStyle(element, '::before');

    return (
        Number.parseFloat(icon.top) +
        new DOMMatrix(icon.transform).m42 +
        Number.parseFloat(icon.height) / 2
    );
}

describe('Notification', () => {
    for (const size of ['s', 'm', 'l'] as const) {
        it(`centers the ${size} icon for up to two lines and top-aligns it for three`, () => {
            cy.mount(Test, {componentProperties: {size}});
            cy.get('[tuiNotification]').should(([one, two, three]) => {
                expect(iconCenter(one!)).to.be.closeTo(one!.clientHeight / 2, 0.5);
                expect(iconCenter(two!)).to.be.closeTo(two!.clientHeight / 2, 0.5);
                expect(iconCenter(three!)).to.equal(iconCenter(one!));
            });
        });
    }
});
