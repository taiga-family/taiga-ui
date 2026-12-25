import"./chunk-LQ6M4NCU.js";var e=`<table tuiTable>
    <thead>
        <tr>
            <th tuiTh></th>
            <th tuiTh>Name</th>
            <th tuiTh>Status</th>
        </tr>
    </thead>
    <tbody tuiTbody>
        <tr>
            <td tuiTd>
                <button
                    appearance="flat-grayscale"
                    size="xs"
                    tuiIconButton
                    type="button"
                    [tuiChevron]="expand.expanded()"
                    (click)="expand.toggle()"
                >
                    Toggle
                </button>
            </td>
            <td tuiTd>Parent row</td>
            <td tuiTd>Active</td>
        </tr>
    </tbody>
    <tbody
        #expand
        tuiTableExpand
        [expanded]="false"
    >
        <tr>
            <td tuiTd></td>
            <td tuiTd>A long description that wraps across multiple lines.</td>
            <td tuiTd>Active</td>
        </tr>
        <tr>
            <td tuiTd></td>
            <td tuiTd>Another child row with text that wraps onto several lines.</td>
            <td tuiTd>Active</td>
        </tr>
    </tbody>
    <tbody tuiTbody>
        <tr>
            <td tuiTd></td>
            <td tuiTd>Next row</td>
            <td tuiTd>Active</td>
        </tr>
    </tbody>
</table>
`;export{e as default};
