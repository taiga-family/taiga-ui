import {PLATFORM_ID, RendererFactory2} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {TUI_REMOVED_ELEMENT} from '@taiga-ui/cdk/tokens';
import {firstValueFrom} from 'rxjs';

describe('TUI_REMOVED_ELEMENT', () => {
    it('leaves the renderer prototype intact on the server', async () => {
        const removeChild = jest.fn();
        const prototype = {removeChild};

        TestBed.configureTestingModule({
            providers: [
                {provide: PLATFORM_ID, useValue: 'server'},
                {
                    provide: RendererFactory2,
                    useValue: {createRenderer: () => Object.create(prototype)},
                },
            ],
        });

        const removedElement$ = TestBed.inject(TUI_REMOVED_ELEMENT);

        expect(prototype.removeChild).toBe(removeChild);
        await expect(firstValueFrom(removedElement$)).resolves.toBeNull();
    });
});
