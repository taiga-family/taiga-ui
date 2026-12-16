import {nxComponentTestingPreset} from '@nx/angular/plugins/component-testing';
import {defineConfig} from 'cypress';

const preset = {
    ...nxPreset(),
    devServerPublicPathRoute: '/',
};

export default defineConfig({
    video: false,
    fixturesFolder: 'src/fixtures',
    viewportWidth: 500,
    viewportHeight: 900,
    responseTimeout: 60000,
    pageLoadTimeout: 120000,
    defaultCommandTimeout: 10000,
    component: {
        ...preset,
        devServer: {
            ...preset.devServer,
            webpackConfig: {
                optimization: {
                    runtimeChunk: false,
                    splitChunks: false,
                },
            },
            options: {
                ...preset.devServer?.options,
                projectConfig: {
                    ...preset.devServer?.options?.projectConfig,
                    root: preset.devServer?.options?.projectConfig.root ?? '',
                    sourceRoot: preset.devServer?.options?.projectConfig.sourceRoot ?? '',
                    buildOptions: {
                        ...preset.devServer?.options?.projectConfig?.buildOptions,
                        buildLibsFromSource: true,
                        progress: false,
                        optimization: false,
                        verbose: false,
                        tsConfig: './tsconfig.json',
                        assets: [
                            {
                                glob: '**/*',
                                input: 'projects/demo-cypress/src/fixtures/',
                                output: './assets/',
                            },
                            {
                                glob: '**/*',
                                input: 'projects/demo/src/assets/',
                                output: './assets/',
                            },
                            {
                                glob: '**/*',
                                input: 'projects/icons/src',
                                output: 'assets/taiga-ui/icons',
                            },
                        ],
                        baseHref: '/',
                        styles: [
                            'projects/demo/src/styles/styles.less',
                            // TODO: Only necessary because Cypress uses webpack and lib sources,
                            // not esbuild or compiled lib code, remove when we switch to esbuild:
                            'projects/styles/components/appearance.less',
                            'projects/styles/components/button.less',
                            'projects/styles/components/group.less',
                            'projects/styles/components/icon.less',
                            'projects/styles/components/icons.less',
                            'projects/styles/components/label.less',
                            'projects/styles/components/link.less',
                            'projects/styles/components/notification.less',
                            'projects/styles/components/textfield.less',
                            'projects/core/components/textfield/textfield-multi/textfield-multi.style.less',
                            'projects/styles/components/title.less',
                            'projects/styles/components/avatar.less',
                            'projects/styles/components/badge.less',
                            'projects/styles/components/block.less',
                            'projects/styles/components/checkbox.less',
                            'projects/styles/components/chip.less',
                            'projects/styles/components/comment.less',
                            'projects/styles/components/compass.less',
                            'projects/styles/components/like.less',
                            'projects/styles/components/card.less',
                            'projects/styles/components/card-large.less',
                            'projects/styles/components/floating-container.less',
                            'projects/styles/components/list.less',
                            'projects/styles/components/message.less',
                            'projects/styles/components/pin.less',
                            'projects/styles/components/progress-bar.less',
                            'projects/styles/components/radio.less',
                            'projects/styles/components/status.less',
                            'projects/styles/components/switch.less',
                            'projects/styles/components/toast.less',
                            'projects/kit/components/accordion/accordion.style.less',
                            'projects/kit/components/files/input-files/input-files.style.less',
                            'projects/kit/components/input-date/input-date.style.less',
                            'projects/kit/components/input-number/step/input-number-step.style.less',
                            'projects/kit/components/input-phone-international/input-phone-international.style.less',
                            'projects/kit/components/preview/dialog/preview-dialog.style.less',
                            'projects/kit/components/tabs/tabs.style.less',
                            'projects/kit/components/textarea/textarea.style.less',
                            'projects/addon-mobile/directives/dropdown-mobile/dropdown-mobile.style.less',
                            'projects/core/portals/modal/modal.style.less',
                            'projects/styles/components/cell.less',
                            'projects/core/components/data-list/data-list.style.less',
                            'projects/core/components/scrollbar/scroll-ref.style.less',
                            'projects/core/portals/dialog/dialog.style.less',
                            'projects/kit/directives/chevron/chevron.style.less',
                            'projects/kit/components/input-slider/input-slider.styles.less',
                        ],
                    },
                },
            },
        },
        supportFile: 'src/support/component.ts',
        indexHtmlFile: 'src/support/component-index.html',
        specPattern: 'src/tests/**/*.cy.ts',
        experimentalSingleTabRunMode: true,
        justInTimeCompile: false,
        setupNodeEvents(on, config) {
            // NOTE: new nx version sets process.cwd() to workspace root, but the plugin reads
            // cypress-image-diff.config.js relative to cwd at module load time.
            // Changing cwd before require() ensures the project-level config is found:
            process.chdir(__dirname);

            const getCompareSnapshotsPlugin: (
                on: Cypress.PluginEvents,
                config: Cypress.PluginConfigOptions,
            ) => Cypress.PluginConfigOptions = require('cypress-image-diff-js/plugin');

            getCompareSnapshotsPlugin(on, config);

            on('before:browser:launch', (browser, launchOptions) => {
                if (browser.name === 'chrome') {
                    launchOptions.args.push(
                        '--font-render-hinting=none', // prevent inconsistent text rendering in headless mode
                        '--force-device-scale-factor=2', // force screen to be retina
                        '--high-dpi-support=1',
                        '--force-prefers-reduced-motion',
                        '--force-color-profile=srgb',
                        '--disable-dev-shm-usage',
                        '--disable-gpu',
                        '--incognito',
                    );
                }

                return launchOptions;
            });

            return config;
        },
    },
});

/**
 * If we run that file using `npx knip`, we get an error.
 *
 * This is likely due to not running via nx. i.e. 'nx component-test my-project'.
 * Please open an issue if this error persists.
 * Error: [readCachedProjectGraph] ERROR: No cached ProjectGraph is available
 */
interface Preset {
    devServer: Cypress.DevServerConfigOptions & {
        bundler: 'webpack';
        framework: 'angular';
        options?: {
            projectConfig: Cypress.AngularDevServerProjectConfig;
        };
    };
}

function nxPreset(): Preset {
    try {
        return nxComponentTestingPreset(__filename);
    } catch {
        return {} as unknown as Preset;
    }
}
