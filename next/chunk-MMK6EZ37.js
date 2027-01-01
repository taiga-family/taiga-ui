import"./chunk-LQ6M4NCU.js";var a=`import {Component} from '@angular/core';
import {changeDetection} from '@demo/emulate/change-detection';
import {type TuiEmoji, TuiEmojiPicker} from '@taiga-ui/experimental';

@Component({
    imports: [TuiEmojiPicker],
    templateUrl: './index.html',
    changeDetection,
})
export default class Example {
    protected readonly emojis: TuiEmoji[] = [
        {unicode: 'assets/images/taiga.svg', label: 'Taiga UI', group: 'Custom emojis'},
        {unicode: 'assets/icons/angular.svg', label: 'Angular', group: 'Custom emojis'},
        {unicode: 'assets/icons/ts.svg', label: 'TypeScript', group: 'Custom emojis'},
        {unicode: 'assets/images/avatar.jpg', label: 'Avatar', group: 'Custom emojis'},
        {
            unicode: 'assets/images/party-parrot.gif',
            label: 'Party Parrot',
            group: 'Custom emojis',
        },
    ];
}
`;export{a as default};
