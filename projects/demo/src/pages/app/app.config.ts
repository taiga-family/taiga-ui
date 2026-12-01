import {LocationStrategy, PathLocationStrategy, ViewportScroller} from '@angular/common';
import {HttpClient, provideHttpClient, withFetch} from '@angular/common/http';
import {
    type ApplicationConfig,
    inject,
    provideExperimentalZonelessChangeDetection,
    signal,
} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {provideClientHydration} from '@angular/platform-browser';
import {
    NavigationStart,
    provideRouter,
    Router,
    type UrlTree,
    withInMemoryScrolling,
    withViewTransitions,
} from '@angular/router';
import {environment} from '@demo/environments/environment';
import {WA_LOCAL_STORAGE, WA_WINDOW} from '@ng-web-apis/common';
import {WA_IS_E2E} from '@ng-web-apis/platform';
import {
    TUI_DOC_ACTIONS,
    TUI_DOC_CODE_EDITOR,
    TUI_DOC_DEFAULT_TABS,
    TUI_DOC_EXAMPLE_CONTENT_PROCESSOR,
    TUI_DOC_LOGO,
    TUI_DOC_PAGES,
    TUI_DOC_PAGES_ICONS,
    TUI_DOC_SEARCH_ENABLED,
    TUI_DOC_SEE_ALSO,
    TUI_DOC_SOURCE_CODE,
    TUI_DOC_SOURCE_CODE_TEXT,
    TUI_DOC_TITLE,
    TUI_DOC_TYPE_REFERENCE_HANDLER,
    TUI_DOC_URL_STATE_HANDLER,
    TUI_DOC_VERSION,
    TUI_EXAMPLE_PRIMARY_FILE_NAME,
    tuiDocExampleOptionsProvider,
    tuiDocIconsProvider,
    type TuiDocSourceCodePathOptions,
    tuiSortPages,
    TuiViewportScroller,
} from '@taiga-ui/addon-doc';
import {TUI_FALSE_HANDLER, TUI_PLATFORM, TUI_VERSION} from '@taiga-ui/cdk';
import {
    provideTaiga,
    TUI_DIALOGS_CLOSE,
    TUI_DROPDOWN_HOVER_DEFAULT_OPTIONS,
    TUI_DROPDOWN_HOVER_OPTIONS,
    TUI_HINT_DEFAULT_OPTIONS,
    TUI_HINT_OPTIONS,
    tuiNotificationOptionsProvider,
} from '@taiga-ui/core';
import {TUI_POPOUT_CONFIG} from '@taiga-ui/experimental';
import {type TuiLanguageName, tuiLanguageSwitcher} from '@taiga-ui/i18n';
import {provideHighlightOptions} from 'ngx-highlightjs';
import {catchError, filter, map, merge, of} from 'rxjs';

import {TUI_PLATFORM_KEY} from '../../components/settings/platform-key';
import {AuthService} from '../components/dialog/examples/5/service';
import {DOC_PAGES_ICONS, SEE_ALSO_GROUPS} from './app.const';
import {ROUTES} from './app.routes';
import {PAGE_ACTIONS_CONTENT} from './copy-page/copy-page.component';
import {LOGO_CONTENT} from './logo/logo.component';
import {metrikaOptionsProvider} from './metrika/metrika.service';
import {pages} from './pages';
import {SEARCH_CONFIG} from './search/env';
import {TuiStackblitzService} from './stackblitz/stackblitz.service';
import {exampleContentProcessor} from './utils';

export const config: ApplicationConfig = {
    providers: [
        ngDevMode ? [] : provideClientHydration(),
        provideRouter(
            ROUTES,
            withInMemoryScrolling({
                scrollPositionRestoration: 'enabled',
                anchorScrolling: 'enabled',
            }),
            withViewTransitions({
                skipInitialTransition: true,
                onViewTransitionCreated: ({transition}) => {
                    if (
                        inject(WA_WINDOW).matchMedia('(prefers-reduced-motion: reduce)')
                            .matches
                    ) {
                        transition.skipTransition();

                        return;
                    }

                    const router = inject(Router);
                    const targetUrl = router.getCurrentNavigation()?.finalUrl;

                    if (
                        targetUrl &&
                        router.isActive(targetUrl, {
                            paths: 'exact',
                            matrixParams: 'exact',
                            queryParams: 'ignored',
                            fragment: 'ignored',
                        })
                    ) {
                        transition.skipTransition();
                    }
                },
            }),
        ),
        provideTaiga({themeColors: ['#f6f6f6', '#333333']}),
        tuiNotificationOptionsProvider({size: 'm'}),
        provideHttpClient(withFetch()),
        {
            provide: ViewportScroller,
            useClass: TuiViewportScroller,
        },
        {
            provide: TUI_PLATFORM,
            useFactory: () => {
                const stored = inject(WA_LOCAL_STORAGE)?.getItem(TUI_PLATFORM_KEY);

                return stored === 'ios' || stored === 'android' ? stored : 'web';
            },
        },
        provideHighlightOptions({
            coreLibraryLoader: async () => import('highlight.js/lib/core'),
            lineNumbersLoader: async () => import('ngx-highlightjs/line-numbers'),
            languages: {
                typescript: async () => import('highlight.js/lib/languages/typescript'),
                less: async () => import('highlight.js/lib/languages/less'),
                xml: async () => import('highlight.js/lib/languages/xml'),
                bash: async () => import('highlight.js/lib/languages/bash'),
            },
        }),
        {
            provide: TUI_DOC_SOURCE_CODE,
            useValue: ({
                type,
                path,
                header,
                package: pkg,
            }: TuiDocSourceCodePathOptions) => {
                const link =
                    'https://github.com/taiga-family/taiga-ui/tree/main/projects';

                if (!pkg) {
                    return null;
                }

                return path
                    ? `${link}/${path}`
                    : `${link}/${pkg.toLowerCase()}/${type.toLowerCase()}/${(
                          (header[0]?.toLowerCase() ?? '') + header.slice(1)
                      ).replaceAll(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`;
            },
        },
        {
            provide: LocationStrategy,
            useClass: PathLocationStrategy,
        },
        {
            provide: TUI_DOC_TITLE,
            useValue: 'Taiga UI: ',
        },
        {
            provide: TUI_DOC_VERSION,
            useValue: TUI_VERSION,
        },
        {
            provide: TUI_DOC_PAGES,
            useValue: tuiSortPages(
                pages,
                new Set(['AI tools', 'Documentation', 'Foundations', 'Icons']),
            ),
        },
        {
            provide: TUI_DOC_SEE_ALSO,
            useValue: SEE_ALSO_GROUPS,
        },
        {
            provide: TUI_DOC_DEFAULT_TABS,
            useValue: ['Examples', 'API', 'Setup', 'How to use'],
        },
        {
            provide: TUI_DOC_ACTIONS,
            useValue: PAGE_ACTIONS_CONTENT,
        },
        {
            provide: TUI_DOC_LOGO,
            useValue: LOGO_CONTENT,
        },
        {
            provide: TUI_DOC_SEARCH_ENABLED,
            deps: [HttpClient, SEARCH_CONFIG],
            useFactory: (
                client: HttpClient,
                {appId, apiKey}: {appId: string; apiKey: string},
            ) =>
                toSignal(
                    client
                        .post(
                            `https://${appId}-dsn.algolia.net/1/indexes/*/queries?&x-algolia-api-key=${apiKey}&x-algolia-application-id=${appId.toUpperCase()}`,
                            {requests: []},
                        )
                        .pipe(
                            map(TUI_FALSE_HANDLER),
                            catchError(() => of(true)),
                        ),
                    {initialValue: false},
                ),
        },
        {
            provide: TUI_DOC_CODE_EDITOR,
            useClass: TuiStackblitzService,
        },
        {
            provide: TUI_DOC_EXAMPLE_CONTENT_PROCESSOR,
            useValue: exampleContentProcessor,
        },
        {
            provide: TUI_HINT_OPTIONS,
            useFactory: () =>
                inject(WA_IS_E2E)
                    ? {...TUI_HINT_DEFAULT_OPTIONS, showDelay: 0, hideDelay: 0}
                    : TUI_HINT_DEFAULT_OPTIONS,
        },
        {
            provide: TUI_DROPDOWN_HOVER_OPTIONS,
            useFactory: () =>
                inject(WA_IS_E2E)
                    ? {...TUI_DROPDOWN_HOVER_DEFAULT_OPTIONS, showDelay: 0, hideDelay: 0}
                    : TUI_DROPDOWN_HOVER_DEFAULT_OPTIONS,
        },
        {
            provide: TUI_DOC_URL_STATE_HANDLER,
            useFactory: () => (tree: UrlTree) =>
                String(tree).replace(/^\/(?:next|v\d+)\//, ''),
        },
        {
            provide: TUI_DOC_TYPE_REFERENCE_HANDLER,
            useValue: (type: string) => {
                switch (type) {
                    case 'any':
                    case 'bigint':
                    case 'boolean':
                    case 'Map':
                    case 'null':
                    case 'number':
                    case 'Set':
                    case 'string':
                    case 'undefined':
                    case 'unknown':
                    case 'void':
                        return null;
                    case 'CustomEvent':
                    case 'Element':
                        return `https://developer.mozilla.org/en-US/docs/Web/API/${type}`;
                    case 'PolymorpheusContent':
                        return 'https://github.com/taiga-family/ng-polymorpheus';
                    case 'SafeResourceUrl':
                        return 'https://angular.dev/api/platform-browser/SafeResourceUrl';
                    case 'TrackByFunction':
                        return 'https://angular.dev/api/core/TrackByFunction';
                    default:
                        return `https://github.com/search?q=%2F%28enum%7Ctype%7Cinterface%7Cclass%7Cfunction%7Cconst%29+${type}%28%3C%7C%5Cs%29%2F+language%3ATypeScript+org%3Ataiga-family&type=code`;
                }
            },
        },
        tuiDocExampleOptionsProvider({
            fullsize: false,
            tabTitles: new Map([
                [TUI_EXAMPLE_PRIMARY_FILE_NAME.CSS, 'Styles'],
                [TUI_EXAMPLE_PRIMARY_FILE_NAME.HTML, 'Layout'],
                [TUI_EXAMPLE_PRIMARY_FILE_NAME.LESS, 'Styles'],
                [TUI_EXAMPLE_PRIMARY_FILE_NAME.TS, 'Code'],
            ]),
        }),
        metrikaOptionsProvider({id: environment.ym}),
        tuiLanguageSwitcher(async (language: TuiLanguageName): Promise<unknown> => {
            switch (language) {
                case 'arabic':
                    return import('@taiga-ui/i18n/languages/arabic');
                case 'belarusian':
                    return import('@taiga-ui/i18n/languages/belarusian');
                case 'chinese':
                    return import('@taiga-ui/i18n/languages/chinese');
                case 'dutch':
                    return import('@taiga-ui/i18n/languages/dutch');
                case 'english':
                    return import('@taiga-ui/i18n/languages/english');
                case 'french':
                    return import('@taiga-ui/i18n/languages/french');
                case 'german':
                    return import('@taiga-ui/i18n/languages/german');
                case 'greek':
                    return import('@taiga-ui/i18n/languages/greek');
                case 'hebrew':
                    return import('@taiga-ui/i18n/languages/hebrew');
                case 'italian':
                    return import('@taiga-ui/i18n/languages/italian');
                case 'japanese':
                    return import('@taiga-ui/i18n/languages/japanese');
                case 'kazakh':
                    return import('@taiga-ui/i18n/languages/kazakh');
                case 'korean':
                    return import('@taiga-ui/i18n/languages/korean');
                case 'lithuanian':
                    return import('@taiga-ui/i18n/languages/lithuanian');
                case 'malay':
                    return import('@taiga-ui/i18n/languages/malay');
                case 'polish':
                    return import('@taiga-ui/i18n/languages/polish');
                case 'portuguese':
                    return import('@taiga-ui/i18n/languages/portuguese');
                case 'russian':
                    return import('@taiga-ui/i18n/languages/russian');
                case 'spanish':
                    return import('@taiga-ui/i18n/languages/spanish');
                case 'tajik':
                    return import('@taiga-ui/i18n/languages/tajik');
                case 'turkish':
                    return import('@taiga-ui/i18n/languages/turkish');
                case 'ukrainian':
                    return import('@taiga-ui/i18n/languages/ukrainian');
                case 'vietnamese':
                    return import('@taiga-ui/i18n/languages/vietnamese');
                default:
                    return import('@taiga-ui/i18n/languages/english');
            }
        }),
        provideExperimentalZonelessChangeDetection(),
        {
            provide: TUI_POPOUT_CONFIG,
            useValue: {providers: [provideExperimentalZonelessChangeDetection()]},
        },
        {
            provide: TUI_DIALOGS_CLOSE,
            useFactory: () =>
                merge(
                    inject(AuthService),
                    inject(Router).events.pipe(
                        filter((e) => e instanceof NavigationStart),
                    ),
                ),
        },
        {
            provide: TUI_DOC_PAGES_ICONS,
            useValue: DOC_PAGES_ICONS,
        },
        {
            provide: TUI_DOC_SOURCE_CODE_TEXT,
            useValue: signal('GitHub'),
        },
        tuiDocIconsProvider({code: '@tui.github'}),
    ],
};
