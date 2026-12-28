# Changelog

All notable changes to this project will be documented in this file. See
[standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [5.39.0](https://github.com/taiga-family/taiga-ui/compare/v5.38.0...v5.39.0) (2026-12-28)

### 🐞 Bug Fixes

- **addon-mobile:** `SheetDialog` centers on the physical screen in wide landscape PWAs
  ([#15666](https://github.com/taiga-family/taiga-ui/issues/15666))
  ([ce0e159](https://github.com/taiga-family/taiga-ui/commit/ce0e15911eccb838c8ff8bf258006f56f0b75cff))
- **core:** `Dialog` prevent from reaching into safe zones
  ([#15648](https://github.com/taiga-family/taiga-ui/issues/15648))
  ([0accf70](https://github.com/taiga-family/taiga-ui/commit/0accf70d46387e2163f88c326358bdeb95508cc2))
- **kit:** `Toast` should be centered within the safe area on devices with asymmetric safe-area insets
  ([#15672](https://github.com/taiga-family/taiga-ui/issues/15672))
  ([05400cf](https://github.com/taiga-family/taiga-ui/commit/05400cf656938372cc9e78ddc6ae914a383963f8))

### 🚀 Features

- **kit:** `File`, `InputFiles` update styles and support small drop zones
  ([#15659](https://github.com/taiga-family/taiga-ui/issues/15659))
  ([8f286a6](https://github.com/taiga-family/taiga-ui/commit/8f286a6e3ea730c31d8b0706a04b3d52dfd6f6b2))

## [5.38.0](https://github.com/taiga-family/taiga-ui/compare/v5.37.0...v5.38.0) (2026-12-21)

### 🚀 Features

- **addon-commerce:** `InputCardGroup` add size S ([#15613](https://github.com/taiga-family/taiga-ui/issues/15613))
  ([3ffaa86](https://github.com/taiga-family/taiga-ui/commit/3ffaa869c756c4c8df45c3536d9c92fe5731d0d4))
- **core:** `Dialog` fullscreen slide from the bottom ([#15616](https://github.com/taiga-family/taiga-ui/issues/15616))
  ([0f79462](https://github.com/taiga-family/taiga-ui/commit/0f794626f2532039daaa513a144599aed9cabe18))
- **core:** `Hint` use anchor positioning ([#15518](https://github.com/taiga-family/taiga-ui/issues/15518))
  ([f5dd9c4](https://github.com/taiga-family/taiga-ui/commit/f5dd9c4d190ccfdad48aa3ea6962c3caec677539))
- **core:** `Textfield` add scaling workaround to disable iOS auto zoom
  ([#15609](https://github.com/taiga-family/taiga-ui/issues/15609))
  ([1c317c5](https://github.com/taiga-family/taiga-ui/commit/1c317c5a8b1f7c6181671ba840e7a8426b1a6e46))
- **core:** `tuiSyncAuxiliary` add helper ([#15634](https://github.com/taiga-family/taiga-ui/issues/15634))
  ([626a1f2](https://github.com/taiga-family/taiga-ui/commit/626a1f2568f442ced1bb663341c331e8b8367703))
- **experimental:** `CalendarMobile` add month view ([#15642](https://github.com/taiga-family/taiga-ui/issues/15642))
  ([6adf596](https://github.com/taiga-family/taiga-ui/commit/6adf5962c2f3560e607479346525e5ba07d2660b))
- **experimental:** `MonthPicker` add new directive ([#15637](https://github.com/taiga-family/taiga-ui/issues/15637))
  ([ec853d5](https://github.com/taiga-family/taiga-ui/commit/ec853d59e8fcdadbe1fa54a73338624dcb4c2e14))
- **experimental:** `TimePicker` allow using with controls
  ([#15635](https://github.com/taiga-family/taiga-ui/issues/15635))
  ([72b9225](https://github.com/taiga-family/taiga-ui/commit/72b922572a74cccb90adc3c24ea13d9aa02f5081))
- **kit:** `InputDate`/`InputTime` react to programmatic change via `TUI_TEXTFIELD_VALUE`
  ([#15633](https://github.com/taiga-family/taiga-ui/issues/15633))
  ([bc66655](https://github.com/taiga-family/taiga-ui/commit/bc6665510fb92ca94f766f93acace7ccd29ba8c6))

### 🐞 Bug Fixes

- **addon-doc:** optimize performance for `LineChart` / `LineDaysChart` hints
  ([#15401](https://github.com/taiga-family/taiga-ui/issues/15401))
  ([6982e3c](https://github.com/taiga-family/taiga-ui/commit/6982e3c129c848ec278e792149e7e83d2f7f72c8))
- **addon-mobile:** `DropdownMobile` prevent from reaching into horizontal safe zones
  ([#15647](https://github.com/taiga-family/taiga-ui/issues/15647))
  ([1b848dd](https://github.com/taiga-family/taiga-ui/commit/1b848dd227fc9bdff363b819d2032dbcedbc6a79))
- **addon-mobile:** `DropdownMobile` should show options above keyboard in SwiftUI `WebView`
  ([#15658](https://github.com/taiga-family/taiga-ui/issues/15658))
  ([d42a1ae](https://github.com/taiga-family/taiga-ui/commit/d42a1ae1a14a0247d935a69304abd7a39d9a2249))
- **addon-mobile:** `SheetDialog` prevent from reaching into horizontal safe zones
  ([#15644](https://github.com/taiga-family/taiga-ui/issues/15644))
  ([ae1d07a](https://github.com/taiga-family/taiga-ui/commit/ae1d07ae09bb967192a6f523b2096a1c59d8bc0c))
- **core:** `Popups` applies horizontal safe-area insets to matching sides
  ([#15624](https://github.com/taiga-family/taiga-ui/issues/15624))
  ([5cb9c0b](https://github.com/taiga-family/taiga-ui/commit/5cb9c0b4620553e2555c4ad151f70fc24b5ef6c5))
- **core:** fix nested dropdown anchor positioning ([#15653](https://github.com/taiga-family/taiga-ui/issues/15653))
  ([032ce8b](https://github.com/taiga-family/taiga-ui/commit/032ce8b4acc320ebcbdef7003cb43a4c0f7f98da))
- **kit:** `Toast` should be centered on devices with asymmetric safe-area insets
  ([#15625](https://github.com/taiga-family/taiga-ui/issues/15625))
  ([f35c574](https://github.com/taiga-family/taiga-ui/commit/f35c57419f9a58fad07dc391f52de546d70750a5))
- **kit:** respect RTL direction when scrolling Tabs, Scrollbar and Stepper into view
  ([#15478](https://github.com/taiga-family/taiga-ui/issues/15478))
  ([dcbb089](https://github.com/taiga-family/taiga-ui/commit/dcbb089bc78ceef806b99b4d915de90c81d9cfe6))

## [5.37.0](https://github.com/taiga-family/taiga-ui/compare/v5.36.0...v5.37.0) (2026-12-14)

### 🐞 Bug Fixes

- **addon-table:** measure expandable rows in table layout
  ([#15602](https://github.com/taiga-family/taiga-ui/issues/15602))
  ([61df6fa](https://github.com/taiga-family/taiga-ui/commit/61df6faed0a91c5f2212f77dbadf54002b99148c))
- **cdk:** `tuiValue` tracks `valueAsNumber` and `valueAsDate` assignments
  ([#15582](https://github.com/taiga-family/taiga-ui/issues/15582))
  ([b3a2216](https://github.com/taiga-family/taiga-ui/commit/b3a221617a818d55ab56dec0e555a3be47c1e1ab))
- **core:** ignore validator events before error field initialization
  ([#15590](https://github.com/taiga-family/taiga-ui/issues/15590))
  ([269bd93](https://github.com/taiga-family/taiga-ui/commit/269bd93b4f8468a958a02c2f937c8236d834e83c))
- **core:** preserve line breaks in notification alert ([#15592](https://github.com/taiga-family/taiga-ui/issues/15592))
  ([1cad762](https://github.com/taiga-family/taiga-ui/commit/1cad7625ebca4a396ca5b5615e6a05edd844cf30))
- **experimental:** `Calendar` make chevrons larger on mobile
  ([#15599](https://github.com/taiga-family/taiga-ui/issues/15599))
  ([8ed6289](https://github.com/taiga-family/taiga-ui/commit/8ed6289bb49ea265181428181392dc3429e642f1))
- **kit:** hide redundant InputColor swatch from assistive technology
  ([#15588](https://github.com/taiga-family/taiga-ui/issues/15588))
  ([5685988](https://github.com/taiga-family/taiga-ui/commit/5685988dd14a247148e06e2560402e39eee96470))

### 🚀 Features

- **experimental:** `DataGrid` add keyboard navigation ([#15596](https://github.com/taiga-family/taiga-ui/issues/15596))
  ([e369dd5](https://github.com/taiga-family/taiga-ui/commit/e369dd56a091f68fce9024889c2a3a35bc6ea256))
- **experimental:** `EmojiPicker` add new component ([#15578](https://github.com/taiga-family/taiga-ui/issues/15578))
  ([314fd5f](https://github.com/taiga-family/taiga-ui/commit/314fd5f74137be710e505cb4e19be39d15745b24))
- **experimental:** `TimePicker` add new component ([#15593](https://github.com/taiga-family/taiga-ui/issues/15593))
  ([c20410c](https://github.com/taiga-family/taiga-ui/commit/c20410c5991dd97b823d9be05b21ae3d7ef33684))

## [5.36.0](https://github.com/taiga-family/taiga-ui/compare/v5.35.0...v5.36.0) (2026-12-07)

### 🚀 Features

- **core:** `Cell` update design spec ([#15566](https://github.com/taiga-family/taiga-ui/issues/15566))
  ([17dd96f](https://github.com/taiga-family/taiga-ui/commit/17dd96f857ac2e7b0829aebdd922f53854e305df))
- **kit:** `DataListGroupWrapper` with single unlabeled group shows `Select all` checkbox-option
  ([#15495](https://github.com/taiga-family/taiga-ui/issues/15495))
  ([b8efc90](https://github.com/taiga-family/taiga-ui/commit/b8efc908d443598594cb442598f442c6887836b0))

### 🐞 Bug Fixes

- **addon-mobile:** `DropdownSheet` no longer closes right away inside a custom portal host
  ([#15371](https://github.com/taiga-family/taiga-ui/issues/15371))
  ([7fd8d38](https://github.com/taiga-family/taiga-ui/commit/7fd8d385f31da1c10afccc675247bc84492aebf4))
- **addon-mobile:** `SheetDialog` fix JIT compilation ([#15550](https://github.com/taiga-family/taiga-ui/issues/15550))
  ([c148d19](https://github.com/taiga-family/taiga-ui/commit/c148d19c2a872c18fbf7dc7182ddb8e96dbda7a3))
- **addon-mobile:** let nested gestures take precedence over `PullToRefresh`
  ([#15545](https://github.com/taiga-family/taiga-ui/issues/15545))
  ([41c30ea](https://github.com/taiga-family/taiga-ui/commit/41c30ead97742fc5bcf81ff69e0b98f144d31afa))
- **addon-table:** preserve items when reordering with keyboard
  ([#15449](https://github.com/taiga-family/taiga-ui/issues/15449))
  ([9d3e64a](https://github.com/taiga-family/taiga-ui/commit/9d3e64a86ac4690c0ed75b04009791453892f9c9))
- **cdk:** `NativeValidator` keeps existing `aria-describedby` ids
  ([#15560](https://github.com/taiga-family/taiga-ui/issues/15560))
  ([926cd41](https://github.com/taiga-family/taiga-ui/commit/926cd41afe2eb73a6fb6e81bd3c69e80066e40f9))
- **cdk:** skip patching `removeChild` during SSR ([#15574](https://github.com/taiga-family/taiga-ui/issues/15574))
  ([b19d825](https://github.com/taiga-family/taiga-ui/commit/b19d825a3860de52e74f4958ddc3f4fcbb6dda0a))
- **core:** `Calendar` year picker ignores inherited `disabledItemHandler`
  ([#15563](https://github.com/taiga-family/taiga-ui/issues/15563))
  ([60d1084](https://github.com/taiga-family/taiga-ui/commit/60d10846b41481caf4c1480bbe078fef1bf20207))
- **core:** `Carousel` update scroll on index manual change
  ([#15551](https://github.com/taiga-family/taiga-ui/issues/15551))
  ([916b484](https://github.com/taiga-family/taiga-ui/commit/916b4846f01ab3244c0a668f6b554b5a2f5bc188))
- **core:** `Textfield` fix dropdown opening on touchstart
  ([#15559](https://github.com/taiga-family/taiga-ui/issues/15559))
  ([ff8d1f1](https://github.com/taiga-family/taiga-ui/commit/ff8d1f1df4bc72bb9a09a1d8b2d5995540a76120))
- **core:** prevent calendar day click emit after destroy
  ([#15565](https://github.com/taiga-family/taiga-ui/issues/15565))
  ([7157cff](https://github.com/taiga-family/taiga-ui/commit/7157cff973ed7021756c8f33f5d4f33d50546bdc))
- **core:** stop word range at the selection boundary ([#15456](https://github.com/taiga-family/taiga-ui/issues/15456))
  ([cebc71e](https://github.com/taiga-family/taiga-ui/commit/cebc71e8dfd4da2694e40702a7e4b96e881bf80d))
- **i18n:** correct Korean mistranslations ([#15576](https://github.com/taiga-family/taiga-ui/issues/15576))
  ([5bb9900](https://github.com/taiga-family/taiga-ui/commit/5bb99001ce37a2e95e9febbbd600e9d6802f84d1))
- **kit:** `InputDate` adjust visible month to limits when dropdown opens
  ([#15552](https://github.com/taiga-family/taiga-ui/issues/15552))
  ([195d6cc](https://github.com/taiga-family/taiga-ui/commit/195d6cc1a0c4814b349d6a1d1757266041103c2d))
- **kit:** `InputDate` fix focus loss on date pick ([#15541](https://github.com/taiga-family/taiga-ui/issues/15541))
  ([1e0be1c](https://github.com/taiga-family/taiga-ui/commit/1e0be1c33f064e1af9346c7d256b8cb459f3c362))
- **kit:** clip file previews to rounded corners in Safari
  ([#15546](https://github.com/taiga-family/taiga-ui/issues/15546))
  ([e7c838d](https://github.com/taiga-family/taiga-ui/commit/e7c838d62e8802d04e74141dc7328cd52b7ebda6))
- **kit:** keep the InputNumber end icon inside the field
  ([#15522](https://github.com/taiga-family/taiga-ui/issues/15522))
  ([2d5e514](https://github.com/taiga-family/taiga-ui/commit/2d5e514a934e996acad7fb69d1bc8a3452c7b386))
- **layout:** `InputSearch` fix destroy cleanup ([#15557](https://github.com/taiga-family/taiga-ui/issues/15557))
  ([4a0f794](https://github.com/taiga-family/taiga-ui/commit/4a0f794ea8e11da8ecdc35b362a1893a84ef0063))

## [5.35.0](https://github.com/taiga-family/taiga-ui/compare/v5.34.1...v5.35.0) (2026-11-30)

### 🐞 Bug Fixes

- **addon-mobile:** restore variable mobile calendar height
  ([#14983](https://github.com/taiga-family/taiga-ui/issues/14983))
  ([9763e54](https://github.com/taiga-family/taiga-ui/commit/9763e54a854032e038c7cbf8376b51a24bb01676))
- **core:** center the Safari password Caps Lock indicator
  ([#15514](https://github.com/taiga-family/taiga-ui/issues/15514))
  ([5529f97](https://github.com/taiga-family/taiga-ui/commit/5529f970c367653bcd9e07899c26be91d1e36512))
- **core:** preserve modals during native video fullscreen
  ([#15475](https://github.com/taiga-family/taiga-ui/issues/15475))
  ([3dabeed](https://github.com/taiga-family/taiga-ui/commit/3dabeedfaf769029492a026c33f1c417d8a638dd))
- **core:** show focus on chips during keyboard navigation in Safari
  ([#15432](https://github.com/taiga-family/taiga-ui/issues/15432))
  ([62ad589](https://github.com/taiga-family/taiga-ui/commit/62ad589afc04cc50f9f267af210fd70c0e44397a))
- **kit:** `InputDateRange` prevent preset text overlap
  ([#15476](https://github.com/taiga-family/taiga-ui/issues/15476))
  ([f7c65d7](https://github.com/taiga-family/taiga-ui/commit/f7c65d783a85e96f2591869074c9af02bf9f1db2))
- **kit:** disable `Pagination` arrows when disabled or empty
  ([#15421](https://github.com/taiga-family/taiga-ui/issues/15421))
  ([882c061](https://github.com/taiga-family/taiga-ui/commit/882c061285337ab6ac12bfc7135679d8622a784d))
- **kit:** make `InputDateMulti` imports statically analyzable
  ([#15507](https://github.com/taiga-family/taiga-ui/issues/15507))
  ([d3e3a48](https://github.com/taiga-family/taiga-ui/commit/d3e3a48292749f9177f1f9d891e7e4a4b04d2ff2))

### 🚀 Features

- **core:** `Hint` show on longtap on mobile if host is an interactive element with its own clicks
  ([#15513](https://github.com/taiga-family/taiga-ui/issues/15513))
  ([343809d](https://github.com/taiga-family/taiga-ui/commit/343809d9c42fee9301dae4ce4dc8f5a458f8ea1f))
- **kit:** `File`, `InputFiles` update design spec ([#15286](https://github.com/taiga-family/taiga-ui/issues/15286))
  ([4ac1a4c](https://github.com/taiga-family/taiga-ui/commit/4ac1a4c83608ee571aff4bb68df8d61ed59a6500))

### [5.34.1](https://github.com/taiga-family/taiga-ui/compare/v5.34.0...v5.34.1) (2026-11-24)

### 🐞 Bug Fixes

- **core:** `Hint` announce content on screen reader ([#15500](https://github.com/taiga-family/taiga-ui/issues/15500))
  ([c4718f9](https://github.com/taiga-family/taiga-ui/commit/c4718f940412cf5c899e548ea7cf60c4ca990db6))
- **core:** `Hint` fix incorrect pointer capture ([#15503](https://github.com/taiga-family/taiga-ui/issues/15503))
  ([327d228](https://github.com/taiga-family/taiga-ui/commit/327d2284f3f4d6d4c344de57ddae44ef6126d5d3))
- **core:** `Textfield` fix light mode background ([#15511](https://github.com/taiga-family/taiga-ui/issues/15511))
  ([221a2b6](https://github.com/taiga-family/taiga-ui/commit/221a2b63bc5c051409691c1830a3c8eed3e13f72))

## [5.34.0](https://github.com/taiga-family/taiga-ui/compare/v5.33.0...v5.34.0) (2026-11-23)

### 🚀 Features

- **addon-mobile:** `DropdownMobile` improve `FloatingContainer` DX
  ([#15465](https://github.com/taiga-family/taiga-ui/issues/15465))
  ([add0be1](https://github.com/taiga-family/taiga-ui/commit/add0be1b9de2bfa30e71a1ebbdc9f838a5eaa07d))
- **addon-mobile:** expose liquid glass app bar height as CSS variable
  ([#15496](https://github.com/taiga-family/taiga-ui/issues/15496))
  ([9f20921](https://github.com/taiga-family/taiga-ui/commit/9f2092112e64c5bacecda1fbde9dc36a0ef921a3))
- **core:** `Hint` make arrow offset configurable ([#15490](https://github.com/taiga-family/taiga-ui/issues/15490))
  ([5eeb9c8](https://github.com/taiga-family/taiga-ui/commit/5eeb9c8949f4ac3e5180eec4217ddf5006045072))
- **core:** `Popups` handle theme color automatically for modals
  ([#15450](https://github.com/taiga-family/taiga-ui/issues/15450))
  ([ab285cd](https://github.com/taiga-family/taiga-ui/commit/ab285cd4dbd29341eacf019a8dd03231bccd6b2b))

### 🐞 Bug Fixes

- **addon-doc:** `Example` fullscreen padding no longer leaks into example content
  ([#15487](https://github.com/taiga-family/taiga-ui/issues/15487))
  ([5a1a2e1](https://github.com/taiga-family/taiga-ui/commit/5a1a2e114dfbfab7b95f20259e8517bdfd73e18f))
- **addon-table:** `Reorder` hide action after mouse focus
  ([#15467](https://github.com/taiga-family/taiga-ui/issues/15467))
  ([e63175e](https://github.com/taiga-family/taiga-ui/commit/e63175ed57584e3876d32f229a983d10286c0777))
- **addon-table:** `TablePagination` improve text contrast for a11y
  ([#15484](https://github.com/taiga-family/taiga-ui/issues/15484))
  ([73a069b](https://github.com/taiga-family/taiga-ui/commit/73a069b5fc0e1a7ac54fb57b0b40ecf72ad4452d))
- **addon-table:** clamp `TablePagination` to the last available page
  ([#15454](https://github.com/taiga-family/taiga-ui/issues/15454))
  ([3aa3a4f](https://github.com/taiga-family/taiga-ui/commit/3aa3a4f6f7ef140a202ef699e630f01fe5cdc9e7))
- **core:** `Form` increase min width inside fieldset ([#15497](https://github.com/taiga-family/taiga-ui/issues/15497))
  ([e8f907c](https://github.com/taiga-family/taiga-ui/commit/e8f907ca998bb51fa595b5ce185692e40b959527))
- **core:** improve action text contrast for a11y ([#15482](https://github.com/taiga-family/taiga-ui/issues/15482))
  ([42cb320](https://github.com/taiga-family/taiga-ui/commit/42cb320925ec5cad294cd36fbcb659c33ca0adae))
- **core:** improve dark mode action color contrast for a11y
  ([#15473](https://github.com/taiga-family/taiga-ui/issues/15473))
  ([0ec89de](https://github.com/taiga-family/taiga-ui/commit/0ec89dec40190e4d70acaffa02098ee99af805bb))
- **core:** improve negative text contrast for a11y ([#15461](https://github.com/taiga-family/taiga-ui/issues/15461))
  ([9727970](https://github.com/taiga-family/taiga-ui/commit/97279708d47aa54cf1db334a7476c5b9ac9f16e8))
- **core:** respect local dir in RTL detection ([#15439](https://github.com/taiga-family/taiga-ui/issues/15439))
  ([78be653](https://github.com/taiga-family/taiga-ui/commit/78be653a3ba4676400c04ad09905377530e72b9a))
- **kit:** `File` improve size contrast for a11y ([#15485](https://github.com/taiga-family/taiga-ui/issues/15485))
  ([3358df0](https://github.com/taiga-family/taiga-ui/commit/3358df0f0d2aee96bd5f05361f0a44c5e0a118f6))
- **kit:** `Pagination` honor the `focusable` input ([#15415](https://github.com/taiga-family/taiga-ui/issues/15415))
  ([ec856a4](https://github.com/taiga-family/taiga-ui/commit/ec856a4bf61261b14e17c9c9ef90dd4380289e14))
- **kit:** `Toast` prevents excessive offsets on devices with large safe areas
  ([#15483](https://github.com/taiga-family/taiga-ui/issues/15483))
  ([d657069](https://github.com/taiga-family/taiga-ui/commit/d65706913c4c6dc0a5ecc16e9484683c8d3d78e8))
- **kit:** ignore empty file lists in `InputFiles` ([#15431](https://github.com/taiga-family/taiga-ui/issues/15431))
  ([eac5cd2](https://github.com/taiga-family/taiga-ui/commit/eac5cd26d649410f0a0385e9709e8f6bf6f8e572))
- **kit:** preserve selection anchors with hints ([#15233](https://github.com/taiga-family/taiga-ui/issues/15233))
  ([7ca29e1](https://github.com/taiga-family/taiga-ui/commit/7ca29e1ca63a643b869289220d0e80e2246683b7))
- **kit:** select zero and false on Enter in `ComboBox`
  ([#15436](https://github.com/taiga-family/taiga-ui/issues/15436))
  ([87090b5](https://github.com/taiga-family/taiga-ui/commit/87090b55bcfa2f8eea64cc8b5d978b2d9fe00ea7))
- **layout:** `BlockStatus` do not resize images inside nested components
  ([#15481](https://github.com/taiga-family/taiga-ui/issues/15481))
  ([a0c685e](https://github.com/taiga-family/taiga-ui/commit/a0c685eba986465bfdba6478e12aa93b60496b56))
- **layout:** `FloatingContainer` has unexpected scroll inside fullscreen dialog
  ([#15460](https://github.com/taiga-family/taiga-ui/issues/15460))
  ([36e8a3f](https://github.com/taiga-family/taiga-ui/commit/36e8a3f02acb71a35ace7a96b6c79bc8ad9934b2))

## [5.33.0](https://github.com/taiga-family/taiga-ui/compare/v5.32.0...v5.33.0) (2026-11-16)

### 🚀 Features

- **addon-mobile:** `TabBar` enable liquid glass overlay by class and limit width
  ([#15408](https://github.com/taiga-family/taiga-ui/issues/15408))
  ([562173e](https://github.com/taiga-family/taiga-ui/commit/562173e455c1ee6701a5478f2b0c33054918a4ca))
- **styles:** ship precompiled theme and mobile CSS ([#15392](https://github.com/taiga-family/taiga-ui/issues/15392))
  ([eb45a97](https://github.com/taiga-family/taiga-ui/commit/eb45a97ad679e21ae4e6bb86f14ca4b337fb59dd))

### 🐞 Bug Fixes

- **addon-charts:** `BarChart` support negative values ([#15397](https://github.com/taiga-family/taiga-ui/issues/15397))
  ([3cbb0df](https://github.com/taiga-family/taiga-ui/commit/3cbb0df173491a44dd772baa3c6154ea79cc03e0))
- **addon-doc:** optimize CSS performance for `DocPage`
  ([#15393](https://github.com/taiga-family/taiga-ui/issues/15393))
  ([9dcdce3](https://github.com/taiga-family/taiga-ui/commit/9dcdce3ca0682cde1dab412a7a48cb4b0e057443))
- **addon-mobile:** `Header` fix description line height for small sizes
  ([#15406](https://github.com/taiga-family/taiga-ui/issues/15406))
  ([c120405](https://github.com/taiga-family/taiga-ui/commit/c120405d62c4d01f6db483d496ef4b3407ff8a37))
- **addon-mobile:** `radio` make android color styles independent from appearance
  ([#15386](https://github.com/taiga-family/taiga-ui/issues/15386))
  ([9bd72d1](https://github.com/taiga-family/taiga-ui/commit/9bd72d1416550c3f360f69c567a7257b429f57a9))
- **addon-mobile:** bump contrast of checkbox and radio borders
  ([#15380](https://github.com/taiga-family/taiga-ui/issues/15380))
  ([a3141dd](https://github.com/taiga-family/taiga-ui/commit/a3141ddd16eecc195b723538733746d1a9047d2f))
- **cdk:** count calendar days in UTC in `TuiDay.lengthBetween`
  ([#15424](https://github.com/taiga-family/taiga-ui/issues/15424))
  ([bb8e528](https://github.com/taiga-family/taiga-ui/commit/bb8e52857c6af775c34afe40bf71a166cc67ac60))
- **cdk:** preserve years below 100 in UTC dates ([#15250](https://github.com/taiga-family/taiga-ui/issues/15250))
  ([a4419f2](https://github.com/taiga-family/taiga-ui/commit/a4419f220211ff1d13688127653d710c19caf2b1))
- **core:** `Hint` animate custom hint closing ([#15245](https://github.com/taiga-family/taiga-ui/issues/15245))
  ([86554c0](https://github.com/taiga-family/taiga-ui/commit/86554c0f09490dbc1fa6cb06296c30221630c3f4))
- **core:** prevent textfield chip arrow navigation error with internal label
  ([#15404](https://github.com/taiga-family/taiga-ui/issues/15404))
  ([c288de0](https://github.com/taiga-family/taiga-ui/commit/c288de04c95d4af873c0febea943dff6a1de71cc))
- **core:** prevent translation of textfield measuring elements
  ([#15366](https://github.com/taiga-family/taiga-ui/issues/15366))
  ([8c86a15](https://github.com/taiga-family/taiga-ui/commit/8c86a154db3796ed135f7ab70c5f2dc99b9fa83d))
- **core:** scrollbar respect TUI_ANCHOR_SUPPORT ([#15382](https://github.com/taiga-family/taiga-ui/issues/15382))
  ([dff7aa6](https://github.com/taiga-family/taiga-ui/commit/dff7aa656989bf00e1d3df2c281ef4ef3be81985))
- **kit:** `InputFiles` accept compound file extensions
  ([#15417](https://github.com/taiga-family/taiga-ui/issues/15417))
  ([bcff101](https://github.com/taiga-family/taiga-ui/commit/bcff1011706f6db1e0b650ba3cddb0e9b20c5045))
- **kit:** `InputSlider` preserve value with event coalescing
  ([#15336](https://github.com/taiga-family/taiga-ui/issues/15336))
  ([b4f6220](https://github.com/taiga-family/taiga-ui/commit/b4f6220917e93b10ac998e2a82ead888a5641266))
- **kit:** allow Tab navigation in read-only `Rating` ([#15441](https://github.com/taiga-family/taiga-ui/issues/15441))
  ([c4d6e4e](https://github.com/taiga-family/taiga-ui/commit/c4d6e4e98e04854b32204db7181ac22926fad49a))
- **kit:** distinguish midnight from empty time in `InputDateTime`
  ([#15434](https://github.com/taiga-family/taiga-ui/issues/15434))
  ([c3933c3](https://github.com/taiga-family/taiga-ui/commit/c3933c3b0135a466e1e2d6722a9d86993c73c87d))
- **kit:** handle null time in `InputDateTime` bounds ([#15426](https://github.com/taiga-family/taiga-ui/issues/15426))
  ([371ae7b](https://github.com/taiga-family/taiga-ui/commit/371ae7be16706b717a11fcc0e4e24bccea55cbda))
- **kit:** preserve horizontal InputChip height in Safari
  ([#15225](https://github.com/taiga-family/taiga-ui/issues/15225))
  ([54316fb](https://github.com/taiga-family/taiga-ui/commit/54316fb2a4e91889250f41c94fe0dd4c2f49c6b3))
- **kit:** preserve Tree expansion state for falsy values
  ([#15331](https://github.com/taiga-family/taiga-ui/issues/15331))
  ([e0a019c](https://github.com/taiga-family/taiga-ui/commit/e0a019c4816644a4c1356bce88d28600377978f4))
- **kit:** prevent copy mask seam at fractional pixel ratios
  ([#15290](https://github.com/taiga-family/taiga-ui/issues/15290))
  ([e69c845](https://github.com/taiga-family/taiga-ui/commit/e69c8453fac4b61d3137329cfc0066cfa89b0f53))
- **kit:** stop `Range` drag on pointer cancellation ([#15444](https://github.com/taiga-family/taiga-ui/issues/15444))
  ([b04d91d](https://github.com/taiga-family/taiga-ui/commit/b04d91def99135fe4c3282ffd75475f0866bda86))
- **layout:** `FloatingContainer` fix hole underneath iOS26 actions
  ([#15422](https://github.com/taiga-family/taiga-ui/issues/15422))
  ([8a04a2e](https://github.com/taiga-family/taiga-ui/commit/8a04a2e67c0b34129cfe3489e8a6a96e3ff28855))
- **schematics:** migrate closeable in typed assertions
  ([#14873](https://github.com/taiga-family/taiga-ui/issues/14873))
  ([ee28b39](https://github.com/taiga-family/taiga-ui/commit/ee28b395272612b8af5280b97c0db10de34c99e7))

## [5.32.0](https://github.com/taiga-family/taiga-ui/compare/v5.31.0...v5.32.0) (2026-11-09)

### 🚀 Features

- **addon-mobile:** `BottomSheet` update radius for new iOS
  ([#15375](https://github.com/taiga-family/taiga-ui/issues/15375))
  ([d075891](https://github.com/taiga-family/taiga-ui/commit/d075891d0129c272464e94ff8f0d9efc2dbad182))
- **addon-mobile:** `SheetDialog` scroll to stop ([#15343](https://github.com/taiga-family/taiga-ui/issues/15343))
  ([06e7c2d](https://github.com/taiga-family/taiga-ui/commit/06e7c2d1ea4561cfab6975a884ead99029d43f21))
- **addon-mobile:** `SheetDialog` update radius for new iOS
  ([#15360](https://github.com/taiga-family/taiga-ui/issues/15360))
  ([a6f3dc9](https://github.com/taiga-family/taiga-ui/commit/a6f3dc9bc75b49ff35af6a9bcb647945f155fadb))

### 🐞 Bug Fixes

- **cdk:** clamp leap day when changing years ([#15252](https://github.com/taiga-family/taiga-ui/issues/15252))
  ([cd58c64](https://github.com/taiga-family/taiga-ui/commit/cd58c64833d59669f9650e49b5a4d9c36d312265))
- **core:** `Dropdown` fix anchor positioning when GPU styles are used
  ([#15373](https://github.com/taiga-family/taiga-ui/issues/15373))
  ([30b92e6](https://github.com/taiga-family/taiga-ui/commit/30b92e604d6e4dc8b5d0db6f70eed5fa0abaaca1))
- **core:** stop word range at the first newline ([#15333](https://github.com/taiga-family/taiga-ui/issues/15333))
  ([e5327e7](https://github.com/taiga-family/taiga-ui/commit/e5327e7fe50259bfabd97d4a657dde7f2618f8ed))
- **experimental:** `ScrollWheel` fix initial jitter and blank screen in safari
  ([#15346](https://github.com/taiga-family/taiga-ui/issues/15346))
  ([0bc74ea](https://github.com/taiga-family/taiga-ui/commit/0bc74eaf8bef0fe03044a3a57c608a0c862af876))
- **kit:** `ComboBox` use `identityMatcher` when matching an option to the value
  ([#15384](https://github.com/taiga-family/taiga-ui/issues/15384))
  ([d4d1060](https://github.com/taiga-family/taiga-ui/commit/d4d106065a652304c7ba36a634efebf2f97c4646))
- **kit:** `InputDateMulti` loses days picked in quick succession
  ([#15347](https://github.com/taiga-family/taiga-ui/issues/15347))
  ([0b728b2](https://github.com/taiga-family/taiga-ui/commit/0b728b2290f779de74b36d6bd3b01012b408c00d))
- **kit:** `ItemsWithMore` fix items jumping in multiline mode
  ([#15339](https://github.com/taiga-family/taiga-ui/issues/15339))
  ([8281ae4](https://github.com/taiga-family/taiga-ui/commit/8281ae4d3a0bf1e57730bca35ebc5d387144084d))
- **kit:** `Switch` fix visual artifacts in Firefox when page is zoomed
  ([#15370](https://github.com/taiga-family/taiga-ui/issues/15370))
  ([a859b25](https://github.com/taiga-family/taiga-ui/commit/a859b256b7d7d71320c657b0701304cc2bb3163f))
- **kit:** `Tree` not updating non-first children after async load
  ([#15358](https://github.com/taiga-family/taiga-ui/issues/15358))
  ([4e47601](https://github.com/taiga-family/taiga-ui/commit/4e4760111275f2adfe408baa8aeb50d9b6e3ef28))
- **kit:** preserve non-strict combo box reactive form initial value
  ([#15277](https://github.com/taiga-family/taiga-ui/issues/15277))
  ([e957425](https://github.com/taiga-family/taiga-ui/commit/e957425f097749a0c0eba9dc9f25c3873e0f2d55))
- **schematics:** migrate kit i18n token providers to signal (v5)
  ([#14894](https://github.com/taiga-family/taiga-ui/issues/14894))
  ([e50833d](https://github.com/taiga-family/taiga-ui/commit/e50833dd79474e205a85402761d1b91eac219e9b))

## [5.31.0](https://github.com/taiga-family/taiga-ui/compare/v5.30.0...v5.31.0) (2026-11-02)

### 🐞 Bug Fixes

- **core:** `Hint` and `Dropdown` respect CSS zoom via shared `TuiCSSZoomService`
  ([#15293](https://github.com/taiga-family/taiga-ui/issues/15293))
  ([90c4bc1](https://github.com/taiga-family/taiga-ui/commit/90c4bc1fd4959ec78b669332e70bcf2e9e358d5f))
- **core:** `TextfieldMulti` ignore zero item height ([#15309](https://github.com/taiga-family/taiga-ui/issues/15309))
  ([e819bad](https://github.com/taiga-family/taiga-ui/commit/e819bad89a27ddc82b7d1dc27048a9b54a929e96))
- declare jest-preset-angular as a direct dev dependency
  ([#15307](https://github.com/taiga-family/taiga-ui/issues/15307))
  ([0a91b3a](https://github.com/taiga-family/taiga-ui/commit/0a91b3a68c3a386bfe9e9af6594e9e18483b705c))
- **kit:** `Tiles` keep order when drag skips lines ([#15287](https://github.com/taiga-family/taiga-ui/issues/15287))
  ([e393eca](https://github.com/taiga-family/taiga-ui/commit/e393eca2e8f1e22b90e73c7b580f288b838800fd))
- **kit:** preserve route injector in routable dialog ([#15114](https://github.com/taiga-family/taiga-ui/issues/15114))
  ([afdf341](https://github.com/taiga-family/taiga-ui/commit/afdf341e56bc8cba37b1aa1756309b161a0d0e6a))
- **kit:** round negative bigint values to the closest quantum
  ([#15312](https://github.com/taiga-family/taiga-ui/issues/15312))
  ([0f89460](https://github.com/taiga-family/taiga-ui/commit/0f89460538a5d87a6ce771be45b8949aba100b23))
- **kit:** sync tabs active item index when items change
  ([#15281](https://github.com/taiga-family/taiga-ui/issues/15281))
  ([1ff20ee](https://github.com/taiga-family/taiga-ui/commit/1ff20eead66c36b86e4ae53929a6baf3fbdd5fdc))

## [5.30.0](https://github.com/taiga-family/taiga-ui/compare/v5.29.0...v5.30.0) (2026-10-26)

### 🐞 Bug Fixes

- **addon-charts:** `LineChart`, `PieChart`, `BarChart` respect `tuiHintDirection`
  ([#15224](https://github.com/taiga-family/taiga-ui/issues/15224))
  ([abcaa5a](https://github.com/taiga-family/taiga-ui/commit/abcaa5ad7903e09d67374991ec325a60ea884615))
- **addon-mobile:** `AppBar` use `body-m` font for subtitle on Android
  ([#15285](https://github.com/taiga-family/taiga-ui/issues/15285))
  ([a04b709](https://github.com/taiga-family/taiga-ui/commit/a04b70928866bce82979b2b8558fa7ec2b2e495d))
- **cdk:** `TuiDayRange` use UTC in `toArray` ([#15221](https://github.com/taiga-family/taiga-ui/issues/15221))
  ([b02f655](https://github.com/taiga-family/taiga-ui/commit/b02f65516536d2eae550f13fae43c63f23c969ec))
- **cdk:** respect short TuiTime format modes ([#15275](https://github.com/taiga-family/taiga-ui/issues/15275))
  ([fedf07b](https://github.com/taiga-family/taiga-ui/commit/fedf07b3b60ceeefea9ed6b4dd740af072976d77))
- **core:** `DropdownSelection` do not reopen from stale range when selection is cleared
  ([#15278](https://github.com/taiga-family/taiga-ui/issues/15278))
  ([fd58532](https://github.com/taiga-family/taiga-ui/commit/fd58532909efc3905858461c8d2ff4a140a8cfc5))
- **core:** correct bottom-aligned hint positioning ([#15280](https://github.com/taiga-family/taiga-ui/issues/15280))
  ([c244be7](https://github.com/taiga-family/taiga-ui/commit/c244be731856b7f9e80224de87253814f2ad1071))
- **kit:** `InputNumber` preserve appearance with step in dropdowns
  ([#15228](https://github.com/taiga-family/taiga-ui/issues/15228))
  ([8833820](https://github.com/taiga-family/taiga-ui/commit/8833820c80e4faa460d751c9478e2f9b1a28df2e))
- **kit:** `Tree` respect `hasChildren` for the start item
  ([#15272](https://github.com/taiga-family/taiga-ui/issues/15272))
  ([c46c5ca](https://github.com/taiga-family/taiga-ui/commit/c46c5caef398d2bb0d350825f064c6705175359e))

## [5.29.0](https://github.com/taiga-family/taiga-ui/compare/v5.28.0...v5.29.0) (2026-10-19)

### 🚀 Features

- **addon-mobile:** `SearchBar` add options ([#15235](https://github.com/taiga-family/taiga-ui/issues/15235))
  ([82afbe2](https://github.com/taiga-family/taiga-ui/commit/82afbe253cc4afb2f815c681e8cf82d454707819))
- **addon-mobile:** add ability to use separate buttons in liquid glass app bar
  ([#15226](https://github.com/taiga-family/taiga-ui/issues/15226))
  ([1e9bb71](https://github.com/taiga-family/taiga-ui/commit/1e9bb7124d0950f68cebf5929afaf497b7c0524a))

### 🐞 Bug Fixes

- **addon-charts:** render SVG sectors synchronously with reduced motion
  ([#15215](https://github.com/taiga-family/taiga-ui/issues/15215))
  ([46a3d01](https://github.com/taiga-family/taiga-ui/commit/46a3d0191e47d611c9d9d656f92256741c0b8856))
- **addon-mobile:** `AppBar` fix liquid glass button padding
  ([#15223](https://github.com/taiga-family/taiga-ui/issues/15223))
  ([7552778](https://github.com/taiga-family/taiga-ui/commit/7552778a5e1d3fefc3975bfd9d6d7bdb4c8b1f3a))
- **addon-mobile:** `DropdownSheet` no longer closes and reopens in a loop under a hovering pointer
  ([#15248](https://github.com/taiga-family/taiga-ui/issues/15248))
  ([65b019c](https://github.com/taiga-family/taiga-ui/commit/65b019c3b76f10413ae85dd6048e5d5c325856c5))
- **addon-mobile:** `Searchbar` sync icon color ([#15230](https://github.com/taiga-family/taiga-ui/issues/15230))
  ([7d9f62f](https://github.com/taiga-family/taiga-ui/commit/7d9f62ff72edbd816bff67d4914241ddfdcdbb60))
- **addon-mobile:** fix `LiquidGlass` button brightness
  ([#15238](https://github.com/taiga-family/taiga-ui/issues/15238))
  ([8249323](https://github.com/taiga-family/taiga-ui/commit/8249323a7f7c4175050501a413f6edcff43a06e0))
- **cdk:** round negative values to the closest quantum
  ([#15214](https://github.com/taiga-family/taiga-ui/issues/15214))
  ([779b362](https://github.com/taiga-family/taiga-ui/commit/779b362bcd1b0a1cb56aa18d240a899594813c72))
- **kit:** `Switch` use native safari switch only with liquid glass option
  ([#15243](https://github.com/taiga-family/taiga-ui/issues/15243))
  ([0938bc6](https://github.com/taiga-family/taiga-ui/commit/0938bc6a9fd78a03b3c563170cd39b44abecf6e6))
- **kit:** fix Copy button and wrapped text rendering in Safari
  ([#15183](https://github.com/taiga-family/taiga-ui/issues/15183))
  ([238275f](https://github.com/taiga-family/taiga-ui/commit/238275f7de9cfbbbff0c70d1526afc506a1e7661))
- **layout:** `AppBar` align title to start when it overflows on iOS liquid glass
  ([#15166](https://github.com/taiga-family/taiga-ui/issues/15166))
  ([d4850a6](https://github.com/taiga-family/taiga-ui/commit/d4850a6a469fa8ccef4bd9f9cb9840110906e64d))

## [5.28.0](https://github.com/taiga-family/taiga-ui/compare/v5.27.0...v5.28.0) (2026-10-12)

### 🚀 Features

- **addon-table:** `TableControl` add ability to disable row checkbox
  ([#15185](https://github.com/taiga-family/taiga-ui/issues/15185))
  ([124e51c](https://github.com/taiga-family/taiga-ui/commit/124e51c8f1206dfaa21c84472958e06cf855a087))

### 🐞 Bug Fixes

- **addon-charts:** add resize observer dependency ([#15154](https://github.com/taiga-family/taiga-ui/issues/15154))
  ([269b10a](https://github.com/taiga-family/taiga-ui/commit/269b10abc26418a212fd8c6d7fc82038bad14c16))
- **addon-mobile:** align invalid native Switch tint ([#15197](https://github.com/taiga-family/taiga-ui/issues/15197))
  ([8b82617](https://github.com/taiga-family/taiga-ui/commit/8b826173e259543fb6ec2e3c1cd4c46366b180a9))
- **cdk:** `tuiValue` keeps unparsed text of number inputs
  ([#15181](https://github.com/taiga-family/taiga-ui/issues/15181))
  ([9ae1a87](https://github.com/taiga-family/taiga-ui/commit/9ae1a87665d1e256fa8176b2c6edf6a42d7dc79f))
- **cdk:** prevent SheetDialog jump on iOS autofocus ([#15179](https://github.com/taiga-family/taiga-ui/issues/15179))
  ([7173290](https://github.com/taiga-family/taiga-ui/commit/7173290f255d6821a40bc79d285a47bd18a95c6e))
- **core:** `Root` remove CSS inertness under modals ([#15193](https://github.com/taiga-family/taiga-ui/issues/15193))
  ([02e91f6](https://github.com/taiga-family/taiga-ui/commit/02e91f6ef4b295560636c6af06ef19048b3d2b77))
- **experimental:** use pressed colors for calendar cells
  ([#15199](https://github.com/taiga-family/taiga-ui/issues/15199))
  ([279d828](https://github.com/taiga-family/taiga-ui/commit/279d828747658799642eed2c89018967c58a5e64))
- **kit:** avoid duplicate InputDateRange value changes outside bounds
  ([#15205](https://github.com/taiga-family/taiga-ui/issues/15205))
  ([9b9e89e](https://github.com/taiga-family/taiga-ui/commit/9b9e89e8c56c8e447f2c60b27f9822e55a98b821))
- **kit:** prevent initial shimmer animation ([#15175](https://github.com/taiga-family/taiga-ui/issues/15175))
  ([f2207e4](https://github.com/taiga-family/taiga-ui/commit/f2207e4d2dccaf14cbac064d3d59394c4b75c5ab))
- **kit:** prevent InputChip from mutating value ([#15168](https://github.com/taiga-family/taiga-ui/issues/15168))
  ([b524cd7](https://github.com/taiga-family/taiga-ui/commit/b524cd786cce4343b6b471cdc8f181ba735bc846))
- **kit:** process Copy text before copying ([#15189](https://github.com/taiga-family/taiga-ui/issues/15189))
  ([8a158e3](https://github.com/taiga-family/taiga-ui/commit/8a158e3b2d38307f32072a858b6df57c51f07ccf))
- **layout:** elevate surface inside drawer ([#15198](https://github.com/taiga-family/taiga-ui/issues/15198))
  ([75efc81](https://github.com/taiga-family/taiga-ui/commit/75efc8122fe6ad1d90f8c6c39b045dcccc83e43a))
- **layout:** scope `PdfViewer` loader style to t-content
  ([#15160](https://github.com/taiga-family/taiga-ui/issues/15160))
  ([17c7950](https://github.com/taiga-family/taiga-ui/commit/17c79508051612084e147740aba0951c4491583b))
- **styles:** minor styling fixes ([#15187](https://github.com/taiga-family/taiga-ui/issues/15187))
  ([9d80d01](https://github.com/taiga-family/taiga-ui/commit/9d80d01e85c512e91b345184ad7a4007c13b43cc))

## [5.27.0](https://github.com/taiga-family/taiga-ui/compare/v5.26.0...v5.27.0) (2026-10-05)

### 🚀 Features

- **addon-mobile:** `SearchBar` support progressive blur
  ([#15145](https://github.com/taiga-family/taiga-ui/issues/15145))
  ([8d0c3cb](https://github.com/taiga-family/taiga-ui/commit/8d0c3cb4e4c989bc5d594a0f7fcadcf55aa0b60e))
- **kit:** `LineClamp` use anchor positioning when possible
  ([#15110](https://github.com/taiga-family/taiga-ui/issues/15110))
  ([32752fd](https://github.com/taiga-family/taiga-ui/commit/32752fde94b78f5d52adaa0d39b1016260558b3e))

### 🐞 Bug Fixes

- **addon-table:** `TableControl` supports Signal Forms
  ([#15090](https://github.com/taiga-family/taiga-ui/issues/15090))
  ([89f46ad](https://github.com/taiga-family/taiga-ui/commit/89f46ad993ad14e48dbb618a75a935b8b1eaae1a))
- **addon-table:** prevent initial tuiSortChange emit ([#15081](https://github.com/taiga-family/taiga-ui/issues/15081))
  ([ae5b993](https://github.com/taiga-family/taiga-ui/commit/ae5b993238292fb23a49f7a3d654262d70f9e44b))
- **cdk:** preserve synchronous control value resets ([#15128](https://github.com/taiga-family/taiga-ui/issues/15128))
  ([123114d](https://github.com/taiga-family/taiga-ui/commit/123114d91c1a6bd1613fadb71583d870f3f3374e))
- **core:** `Cell` respect appearance background on hover
  ([#15123](https://github.com/taiga-family/taiga-ui/issues/15123))
  ([1cce3a8](https://github.com/taiga-family/taiga-ui/commit/1cce3a8801c47b514c6cd632fafd4b35ab457c24))
- **core:** `Hint` prevent showing over dialogs ([#15142](https://github.com/taiga-family/taiga-ui/issues/15142))
  ([f7748a4](https://github.com/taiga-family/taiga-ui/commit/f7748a47f411591e2e4815b70eccaf16a457f88b))
- **demo:** caption mismatched ([#15086](https://github.com/taiga-family/taiga-ui/issues/15086))
  ([d1c85cd](https://github.com/taiga-family/taiga-ui/commit/d1c85cdf2c5adaeb457c3950bfca8751d0b4dc27))
- **kit:** `Textarea` with `min` => `minRows` / `max` => `maxRows` props supports signal forms
  ([#15078](https://github.com/taiga-family/taiga-ui/issues/15078))
  ([5fd5455](https://github.com/taiga-family/taiga-ui/commit/5fd5455f1bce41fbcaac3b520b54b3254f023518))
- **kit:** preserve digits when filling input number with postfix
  ([#15146](https://github.com/taiga-family/taiga-ui/issues/15146))
  ([afbd4a4](https://github.com/taiga-family/taiga-ui/commit/afbd4a4a65d2c32df7bc276796c7d92a8095bb98))
- **kit:** prevent phone country dropdown reopening ([#15073](https://github.com/taiga-family/taiga-ui/issues/15073))
  ([0927ede](https://github.com/taiga-family/taiga-ui/commit/0927ede51d22da0633018d08902bbc58aafb4bad))
- **kit:** prevent status dot from shrinking ([#15136](https://github.com/taiga-family/taiga-ui/issues/15136))
  ([c759586](https://github.com/taiga-family/taiga-ui/commit/c759586244140e4aaa76c1cace00628c245ab0c7))
- **kit:** render long Copy text in Safari ([#15120](https://github.com/taiga-family/taiga-ui/issues/15120))
  ([7f3244c](https://github.com/taiga-family/taiga-ui/commit/7f3244c8eac6d4c8cffbd1961a4d98eb38295ee4))
- **layout:** tui-list margin-inline-start fix for v5 ([#15134](https://github.com/taiga-family/taiga-ui/issues/15134))
  ([2005144](https://github.com/taiga-family/taiga-ui/commit/2005144208acebbfdd872cb6afca6235f1d65c41))

## [5.26.0](https://github.com/taiga-family/taiga-ui/compare/v5.25.0...v5.26.0) (2026-09-28)

### 🚀 Features

- **addon-mobile:** update liquid glass styles ([#15069](https://github.com/taiga-family/taiga-ui/issues/15069))
  ([c41720c](https://github.com/taiga-family/taiga-ui/commit/c41720ca6230830bd61063c7a10726bf153814f1))
- **cdk:** `Portals` allow Node addition ([#15068](https://github.com/taiga-family/taiga-ui/issues/15068))
  ([2b008f8](https://github.com/taiga-family/taiga-ui/commit/2b008f84659545e584ba114273c88d0fa10c8189))
- **core:** `Dropdown` use anchor positioning when possible
  ([#15032](https://github.com/taiga-family/taiga-ui/issues/15032))
  ([3fb67e2](https://github.com/taiga-family/taiga-ui/commit/3fb67e26b7716f6f340c72cd5f98cd714a44128f))
- **kit:** `InputTime` & `InputDateTime` support `[tuiTimeFormat]="{separators}"`
  ([#15057](https://github.com/taiga-family/taiga-ui/issues/15057))
  ([21e3a70](https://github.com/taiga-family/taiga-ui/commit/21e3a7052c23dceb17ab8cb8932b66c412be2729))
- **testing:** add dropdown mobile locators ([#15044](https://github.com/taiga-family/taiga-ui/issues/15044))
  ([59f66d3](https://github.com/taiga-family/taiga-ui/commit/59f66d3bc24e65a35d735d080641b2afd47307b6))
- **testing:** add radio harness ([#15091](https://github.com/taiga-family/taiga-ui/issues/15091))
  ([65b0734](https://github.com/taiga-family/taiga-ui/commit/65b07348ce9c1f57ba35d8b2871aa4a2f87a36ff))
- **testing:** implement locators to use in testing ([#14673](https://github.com/taiga-family/taiga-ui/issues/14673))
  ([8492908](https://github.com/taiga-family/taiga-ui/commit/849290889541b30aedf57187b7b7795d8d2533aa))

### 🐞 Bug Fixes

- **addon-doc:** code fix text selection reset in firefox when pressing cmd/ctrl
  ([#15054](https://github.com/taiga-family/taiga-ui/issues/15054))
  ([6a7ee5d](https://github.com/taiga-family/taiga-ui/commit/6a7ee5d8ac7111302e79afb9b496ef3b9d8307a5))
- **addon-mobile:** `SheetDialog` close immediately on fast swipe
  ([#15067](https://github.com/taiga-family/taiga-ui/issues/15067))
  ([cb3e040](https://github.com/taiga-family/taiga-ui/commit/cb3e04043cbf56b33ae341e295bf6155023bee88))
- **addon-mobile:** reset BottomSheet height on resize ([#15094](https://github.com/taiga-family/taiga-ui/issues/15094))
  ([ae2268c](https://github.com/taiga-family/taiga-ui/commit/ae2268caba47c5d36757391a079bbbbabd966d8d))
- **addon-table:** `CheckboxRow` fix indeterminate flickering
  ([#15076](https://github.com/taiga-family/taiga-ui/issues/15076))
  ([b0d0662](https://github.com/taiga-family/taiga-ui/commit/b0d0662b77e7f48b44e50a48707d9e3859c4f417))
- **core:** `Hint` should not close right after first tap on iOS
  ([#15060](https://github.com/taiga-family/taiga-ui/issues/15060))
  ([10c5f2a](https://github.com/taiga-family/taiga-ui/commit/10c5f2af8d29858e9cd109801dc292db6ad29a31))
- **core:** `Scrollbar` fix bounce on rubberband overscroll
  ([#15048](https://github.com/taiga-family/taiga-ui/issues/15048))
  ([d2dbf0b](https://github.com/taiga-family/taiga-ui/commit/d2dbf0b3eff479f46947d76a0e8427e970de20d6))
- **core:** safari animation fix for pie/ring charts ([#15039](https://github.com/taiga-family/taiga-ui/issues/15039))
  ([ee619e8](https://github.com/taiga-family/taiga-ui/commit/ee619e8a25524d09d49fe71e1402c033e7a0bef9))
- **kit:** `InputNumber` prevent press and hold on disabled buttons
  ([#15035](https://github.com/taiga-family/taiga-ui/issues/15035))
  ([405e17f](https://github.com/taiga-family/taiga-ui/commit/405e17fb9bc1e1453b3dcfe5df5f22787cf6f8e6))
- **kit:** `Push` hide empty header ([#15098](https://github.com/taiga-family/taiga-ui/issues/15098))
  ([d3ca9dc](https://github.com/taiga-family/taiga-ui/commit/d3ca9dc7d23d9470cf0ff787600292d697802148))
- **kit:** `Tooltip` fix size selector ([#15095](https://github.com/taiga-family/taiga-ui/issues/15095))
  ([65a15ff](https://github.com/taiga-family/taiga-ui/commit/65a15ffd015bd6a2bb1fb20baf38ed577d463067))
- **kit:** scroll CalendarRange period items ([#15063](https://github.com/taiga-family/taiga-ui/issues/15063))
  ([f9e00ed](https://github.com/taiga-family/taiga-ui/commit/f9e00ed987cda6b483c8705eac0ce9e38d562d24))

## [5.25.0](https://github.com/taiga-family/taiga-ui/compare/v5.24.0...v5.25.0) (2026-09-21)

### 🚀 Features

- **addon-doc:** add "Copy page" action to documentation pages
  ([#14936](https://github.com/taiga-family/taiga-ui/issues/14936))
  ([1db305f](https://github.com/taiga-family/taiga-ui/commit/1db305ffac3d9d565ad050a5a0e9d862612416d8))
- **addon-doc:** version-driven New/Updated navigation badges
  ([#14971](https://github.com/taiga-family/taiga-ui/issues/14971))
  ([bb107a8](https://github.com/taiga-family/taiga-ui/commit/bb107a803380a89df802baff66c850a80393f2bb))
- **kit:** `InputTime` & `InputDateTime` support `[tuiTimeFormat]="{dayPeriod}"`
  ([#15001](https://github.com/taiga-family/taiga-ui/issues/15001))
  ([84573ff](https://github.com/taiga-family/taiga-ui/commit/84573ff4f818bfe76af2e50f34a8ca181a93fd0d))

### 🐞 Bug Fixes

- **addon-commerce:** `InputCardGroup` allow overriding compact width
  ([#15005](https://github.com/taiga-family/taiga-ui/issues/15005))
  ([e2f81ba](https://github.com/taiga-family/taiga-ui/commit/e2f81ba43455cb0902f8810f3c54593d1c1ec094))
- **addon-doc:** track code blocks by index to avoid NG0956
  ([#15015](https://github.com/taiga-family/taiga-ui/issues/15015))
  ([87be0a8](https://github.com/taiga-family/taiga-ui/commit/87be0a804e3c232ff8616c0cf99dc658952e3657))
- **addon-mobile:** cancel pending month scroll ([#14993](https://github.com/taiga-family/taiga-ui/issues/14993))
  ([27d4ed9](https://github.com/taiga-family/taiga-ui/commit/27d4ed99ca204d9702bcb041396eec564d15de4d))
- **core:** `Scrollbar` properly react to 'native' option
  ([#15009](https://github.com/taiga-family/taiga-ui/issues/15009))
  ([8d3dc7a](https://github.com/taiga-family/taiga-ui/commit/8d3dc7a7de73c66414427a584dfbd7c3df4cf624))
- **kit:** `Present` emit presence changes once ([#14221](https://github.com/taiga-family/taiga-ui/issues/14221))
  ([#15018](https://github.com/taiga-family/taiga-ui/issues/15018))
  ([ec7deca](https://github.com/taiga-family/taiga-ui/commit/ec7decaee8a00560d1ada8b4c79905695c664804))
- **kit:** file validator does not throw when filename is empty
  ([#15000](https://github.com/taiga-family/taiga-ui/issues/15000))
  ([51d7c08](https://github.com/taiga-family/taiga-ui/commit/51d7c08d7e036237120a280dfef9e14e89d96860))
- **layout:** `Header` align text to the center next to bigger content
  ([#15012](https://github.com/taiga-family/taiga-ui/issues/15012))
  ([8a9f557](https://github.com/taiga-family/taiga-ui/commit/8a9f5579d1a17808f3d50dc186feb707343f263d))
- **schematics:** add TODO for removed tui-group__auto-width-item class in v5
  ([#14945](https://github.com/taiga-family/taiga-ui/issues/14945))
  ([6e7912e](https://github.com/taiga-family/taiga-ui/commit/6e7912e121d1f7d6f2dbfe8a3363842e8df47716))
- **schematics:** keep nested element migrations inside *tuiSidebar in v5
  ([#14920](https://github.com/taiga-family/taiga-ui/issues/14920))
  ([82f9053](https://github.com/taiga-family/taiga-ui/commit/82f90530db259eb24fa0ba630b4dbc1efb80519b))
- **schematics:** migrate `[tuiDropdownMobile]` binding to `[tuiDropdownSheet]` in v5
  ([#14918](https://github.com/taiga-family/taiga-ui/issues/14918))
  ([63685aa](https://github.com/taiga-family/taiga-ui/commit/63685aa4d9fd02bfcc51926ed2ae129aace66c62))
- **schematics:** warn on opaque dynamic `[tuiHeader]` bindings in v5 migration
  ([#14919](https://github.com/taiga-family/taiga-ui/issues/14919))
  ([e516f42](https://github.com/taiga-family/taiga-ui/commit/e516f42dec20a28d23299ca634c7bda32b69dc50))
- **styles:** improve contrast ratio of light theme `text-positive` and `text-negative`
  ([#15017](https://github.com/taiga-family/taiga-ui/issues/15017))
  ([68844a2](https://github.com/taiga-family/taiga-ui/commit/68844a2681aea54bfb7b56420bde258c3f1e8749))
- **styles:** restore StackBlitz Less compatibility ([#14998](https://github.com/taiga-family/taiga-ui/issues/14998))
  ([73e65f6](https://github.com/taiga-family/taiga-ui/commit/73e65f6dbec52929e8bd16ccf167f6a73c5dc39b))

## [5.24.0](https://github.com/taiga-family/taiga-ui/compare/v5.23.0...v5.24.0) (2026-09-14)

### 🐞 Bug Fixes

- **addon-charts:** support custom pie chart hint appearance
  ([#14957](https://github.com/taiga-family/taiga-ui/issues/14957))
  ([ae06194](https://github.com/taiga-family/taiga-ui/commit/ae0619472e2df50316edfdf91185442f2d8980fb))
- **addon-commerce:** `InputCardGroup` should become `touched` only on blur
  ([#14944](https://github.com/taiga-family/taiga-ui/issues/14944))
  ([b7bb263](https://github.com/taiga-family/taiga-ui/commit/b7bb2637bafe85c15cbb34cd617661964d1e80f8))
- **addon-mobile:** `DropdownSheet` reliably reopens after dismiss
  ([#14965](https://github.com/taiga-family/taiga-ui/issues/14965))
  ([a178c55](https://github.com/taiga-family/taiga-ui/commit/a178c55803e48c291b14187555b2a29306b2d22f))
- **addon-mobile:** `SheetDialog` only dismiss on a real touch gesture
  ([#14979](https://github.com/taiga-family/taiga-ui/issues/14979))
  ([5a7e9fd](https://github.com/taiga-family/taiga-ui/commit/5a7e9fd7259fe8c25859fc89772ed6ee48c90831))
- **core:** `InputPhoneInternational` & `InputNumber[step]` should ignore `:invalid` appearance until the control is
  `touched` ([#14955](https://github.com/taiga-family/taiga-ui/issues/14955))
  ([17424a1](https://github.com/taiga-family/taiga-ui/commit/17424a14293f43acc145af6f49b8625910be5f4f))
- **core:** `Scrollbar` fix horizontal thumb size ([#14953](https://github.com/taiga-family/taiga-ui/issues/14953))
  ([dd294f6](https://github.com/taiga-family/taiga-ui/commit/dd294f62db911c2e66aae165a7b5be8c483cba4c))
- **core:** `SelectLike` should reset form control value on Backspace/Delete
  ([#14958](https://github.com/taiga-family/taiga-ui/issues/14958))
  ([56161b0](https://github.com/taiga-family/taiga-ui/commit/56161b05de47889f9e047bdbb3400fe3086ac311))
- **core:** `Textfield` open dropdown after cleaner click
  ([#14790](https://github.com/taiga-family/taiga-ui/issues/14790))
  ([d91835b](https://github.com/taiga-family/taiga-ui/commit/d91835b122fd04fd5072b3723c21410f7d221311))
- **kit:** `InputColor` remove warnings for empty values
  ([#14943](https://github.com/taiga-family/taiga-ui/issues/14943))
  ([60437ea](https://github.com/taiga-family/taiga-ui/commit/60437ea1941809e91ce89f94b00892c8ef228996))
- **kit:** `LineClamp` fix animation in ssr ([#14956](https://github.com/taiga-family/taiga-ui/issues/14956))
  ([8277851](https://github.com/taiga-family/taiga-ui/commit/8277851778b98ed273da47e9f0d6ebecfc5dbb79))
- **kit:** `UnfinishedValidator` supports signal forms ([#14931](https://github.com/taiga-family/taiga-ui/issues/14931))
  ([f1e6f5d](https://github.com/taiga-family/taiga-ui/commit/f1e6f5d19b56d6cb9e9dffb6ba5f9cdde6a93204))
- **kit:** make controls with `min`/`max` & `{min,max}Length` input-props typing-compatible with signal forms
  ([#14939](https://github.com/taiga-family/taiga-ui/issues/14939))
  ([7b029ab](https://github.com/taiga-family/taiga-ui/commit/7b029ab61d1d52fa7ddcf2450ea16788e6768a7f))
- **kit:** prevent line clamp emit after destroy ([#14951](https://github.com/taiga-family/taiga-ui/issues/14951))
  ([2c11684](https://github.com/taiga-family/taiga-ui/commit/2c1168410069e73dfc7ef85c741c476b0db31d8c))
- **schematics:** migrate inline *tuiLet templates in v5 update
  ([#14901](https://github.com/taiga-family/taiga-ui/issues/14901))
  ([912c7fa](https://github.com/taiga-family/taiga-ui/commit/912c7fa8999788dcf70bfd261d1d82346b406ec3))
- **schematics:** report the file and step when a migration crashes
  ([#14898](https://github.com/taiga-family/taiga-ui/issues/14898))
  ([c1045d7](https://github.com/taiga-family/taiga-ui/commit/c1045d72250e3e52f2f67df824af880ddc60d62b))

### 🚀 Features

- **addon-commerce:** add configurable currency symbols
  ([#14710](https://github.com/taiga-family/taiga-ui/issues/14710))
  ([ffcb08d](https://github.com/taiga-family/taiga-ui/commit/ffcb08dbc420394d073292a6a8b1a4d2ce457b21))
- **addon-commerce:** extend currency enums with new codes
  ([#14987](https://github.com/taiga-family/taiga-ui/issues/14987))
  ([2c32e67](https://github.com/taiga-family/taiga-ui/commit/2c32e67ad0e064f992b789ad24652f214b38a564))
- **addon-mobile:** support markers in MobileCalendar ([#14908](https://github.com/taiga-family/taiga-ui/issues/14908))
  ([6457d73](https://github.com/taiga-family/taiga-ui/commit/6457d73eb53938172ee4246817208476c28f712d))
- **core:** `TUI_ANCHOR_SUPPORT` add new token ([#14903](https://github.com/taiga-family/taiga-ui/issues/14903))
  ([5d3b84a](https://github.com/taiga-family/taiga-ui/commit/5d3b84a9591b2aea2176559305b10cf913fa9276))
- **i18n:** add tajik ([#14932](https://github.com/taiga-family/taiga-ui/issues/14932))
  ([6e6d0b9](https://github.com/taiga-family/taiga-ui/commit/6e6d0b97c59280d60eb596242c780fe98accb573))
- **kit:** `InputNumber` supports `thousandSeparatorPattern`
  ([#14961](https://github.com/taiga-family/taiga-ui/issues/14961))
  ([5d5baaa](https://github.com/taiga-family/taiga-ui/commit/5d5baaa47b709c4241c69dc672eefe62ca2352a0))
- **kit:** `Tooltip` add tuiHintVisible to tuiHintDirective
  ([#14986](https://github.com/taiga-family/taiga-ui/issues/14986))
  ([b51104f](https://github.com/taiga-family/taiga-ui/commit/b51104f0bde81485852336934e54979f5d7866c6))
- **styles:** add mixin detecting iOS26+ ([#14947](https://github.com/taiga-family/taiga-ui/issues/14947))
  ([a7b5be2](https://github.com/taiga-family/taiga-ui/commit/a7b5be2b576e4460d77395e7d7f057e65783de76))

## [5.23.0](https://github.com/taiga-family/taiga-ui/compare/v5.22.0...v5.23.0) (2026-09-07)

### 🐞 Bug Fixes

- **cdk:** `Animated` differentiate between CSS and JS animations
  ([#14874](https://github.com/taiga-family/taiga-ui/issues/14874))
  ([7c35aae](https://github.com/taiga-family/taiga-ui/commit/7c35aae08147a7ca3078e1eed9201e3d97b99b77))
- **core:** `Error` supports errors from validator directives with signal forms
  ([#14897](https://github.com/taiga-family/taiga-ui/issues/14897))
  ([0193c78](https://github.com/taiga-family/taiga-ui/commit/0193c783e33de92d45b007801d4c27eb791598e9))
- **core:** `Textfield` fix click listeners on options with values
  ([#14922](https://github.com/taiga-family/taiga-ui/issues/14922))
  ([3f1ab82](https://github.com/taiga-family/taiga-ui/commit/3f1ab8277f59267ddedc82aaf2dcd7e56ffe1a85))
- **experimental:** `SearchHistory` supports signal forms
  ([#14895](https://github.com/taiga-family/taiga-ui/issues/14895))
  ([bf733a2](https://github.com/taiga-family/taiga-ui/commit/bf733a2112b732633940152b811010a80e46b452))
- **kit:** `Confirm` make context public ([#14886](https://github.com/taiga-family/taiga-ui/issues/14886))
  ([c66f388](https://github.com/taiga-family/taiga-ui/commit/c66f3888e410d619b1640d88e047f76e67a87901))
- **kit:** `InputFiles` support `accept` / `maxFileSize` validation with signal forms
  ([#14889](https://github.com/taiga-family/taiga-ui/issues/14889))
  ([4f98807](https://github.com/taiga-family/taiga-ui/commit/4f9880750ff4dce595088079b05867918f9c86f9))
- **kit:** `Textarea` remove excessive end padding ([#14841](https://github.com/taiga-family/taiga-ui/issues/14841))
  ([a3a8f9c](https://github.com/taiga-family/taiga-ui/commit/a3a8f9c646c79a7e4e0e64f2c1a5e41b85d51a12))
- **kit:** controls with `min` / `max` / `maxLength` input-properties support signal forms
  ([#14905](https://github.com/taiga-family/taiga-ui/issues/14905))
  ([601e621](https://github.com/taiga-family/taiga-ui/commit/601e621f2c55371ea205547b540e2157949b0949))
- **kit:** reflect unfinished date range picking ([#14861](https://github.com/taiga-family/taiga-ui/issues/14861))
  ([afed99a](https://github.com/taiga-family/taiga-ui/commit/afed99a9be9dca75f34f2395e3f5ba823010192a))
- **schematics:** ng add fix collection error ([#14916](https://github.com/taiga-family/taiga-ui/issues/14916))
  ([282d63b](https://github.com/taiga-family/taiga-ui/commit/282d63b6f7a0acaa5f9bf87024f1a664c76e26da))
- **schematics:** prevent tuiLet migration crash on nested formatting elements
  ([#14891](https://github.com/taiga-family/taiga-ui/issues/14891))
  ([82beb8e](https://github.com/taiga-family/taiga-ui/commit/82beb8e49083bb1e679fe73e5b0f2655d6ad5de7))
- **schematics:** remove dangling migrateTuiLet entry from collection
  ([#14893](https://github.com/taiga-family/taiga-ui/issues/14893))
  ([7c269e9](https://github.com/taiga-family/taiga-ui/commit/7c269e9ca7d9ce0d4c13fea7a624352c599feafb))
- **schematics:** warn about removed TUI_DIALOGS token (v5)
  ([#14854](https://github.com/taiga-family/taiga-ui/issues/14854))
  ([63d971a](https://github.com/taiga-family/taiga-ui/commit/63d971a9e2ae57e5936327eeec24f1a5a80d06f9))

### 🚀 Features

- **core:** allow content-sized dialogs ([#14858](https://github.com/taiga-family/taiga-ui/issues/14858))
  ([da77fba](https://github.com/taiga-family/taiga-ui/commit/da77fba15a22734780fa18a477d0b9baf83cb381))
- **experimental:** `Calendar` add mobile version ([#14882](https://github.com/taiga-family/taiga-ui/issues/14882))
  ([27b16bc](https://github.com/taiga-family/taiga-ui/commit/27b16bc5a64c84e42be16435953363d55af27618))
- **kit:** `LineClamp` improve performance ([#14888](https://github.com/taiga-family/taiga-ui/issues/14888))
  ([109301c](https://github.com/taiga-family/taiga-ui/commit/109301c9eb4444f8ef95c945625496674be6dccd))

## [5.22.0](https://github.com/taiga-family/taiga-ui/compare/v5.21.0...v5.22.0) (2026-08-31)

### 🐞 Bug Fixes

- **addon-mobile:** `MobileCalendar` closes only its own dropdown, not the enclosing dialog
  ([#14835](https://github.com/taiga-family/taiga-ui/issues/14835))
  ([075bd33](https://github.com/taiga-family/taiga-ui/commit/075bd337832881af4031faa0e530d769c660bd5f))
- **addon-mobile:** `SheetDialog` opens at the top with async content
  ([#14859](https://github.com/taiga-family/taiga-ui/issues/14859))
  ([e31885c](https://github.com/taiga-family/taiga-ui/commit/e31885c55e7ab147e413b212fdaa6828818db763))
- **addon-table:** improve tuiCell selector specificity
  ([#14823](https://github.com/taiga-family/taiga-ui/issues/14823))
  ([4adb053](https://github.com/taiga-family/taiga-ui/commit/4adb05316b622b9875dd95136773d8a795582ce4))
- **cdk:** `AutoFocus` defer iOS focus until entrance animation ends to prevent dialog jump
  ([#14833](https://github.com/taiga-family/taiga-ui/issues/14833))
  ([1084275](https://github.com/taiga-family/taiga-ui/commit/10842754babfc16f209d2add325ccb9925e1f0d0))
- **cdk:** `TuiControl` should ignore `[invalid]` input hijacked by signal forms
  ([#14819](https://github.com/taiga-family/taiga-ui/issues/14819))
  ([55afbac](https://github.com/taiga-family/taiga-ui/commit/55afbac4be2e674b97d7488c9042cfd794a591aa))
- **cdk:** `tuiControlValue` utility supports `NgControl` from signal forms
  ([#14824](https://github.com/taiga-family/taiga-ui/issues/14824))
  ([b156163](https://github.com/taiga-family/taiga-ui/commit/b156163b5d1288ccb6117da0dde09d17b6e8c481))
- **cdk:** replace spread merge with `tuiOverride` in portals and `tuiProvideOptions`
  ([#14850](https://github.com/taiga-family/taiga-ui/issues/14850))
  ([e65a411](https://github.com/taiga-family/taiga-ui/commit/e65a411ca10fb1ac8e2bbaca09cb2dbbe07532d9))
- **core:** `Dialog` fix minor fullscreen appearance issues
  ([#14848](https://github.com/taiga-family/taiga-ui/issues/14848))
  ([db6c554](https://github.com/taiga-family/taiga-ui/commit/db6c55408f7bb32393a09bc6f61ac708fdbd9047))
- **core:** `tuiDropdownHover` no longer opens when obscured by a dialog
  ([#14868](https://github.com/taiga-family/taiga-ui/issues/14868))
  ([6b22a41](https://github.com/taiga-family/taiga-ui/commit/6b22a418dd946d99b4f7da07916be979154e6ea3))
- **kit:** `Stepper` inside `CardLarge` ([#14846](https://github.com/taiga-family/taiga-ui/issues/14846))
  ([c4afa56](https://github.com/taiga-family/taiga-ui/commit/c4afa564a1be0d86ac8fe6a96759a3aeabe68cd1))
- **kit:** `Tiles` fix SSR ([#14809](https://github.com/taiga-family/taiga-ui/issues/14809))
  ([85e03f6](https://github.com/taiga-family/taiga-ui/commit/85e03f6ec443cbf1da21ebf6dfcc4b0ab4b5e93d))
- **kit:** `Toast` close button localization ([#14829](https://github.com/taiga-family/taiga-ui/issues/14829))
  ([3927696](https://github.com/taiga-family/taiga-ui/commit/392769602028862d2d475c5f62a249530616edd5))
- **kit:** close routable dialog after route params change
  ([#14866](https://github.com/taiga-family/taiga-ui/issues/14866))
  ([5f3cf4e](https://github.com/taiga-family/taiga-ui/commit/5f3cf4e691a23fbc7efad9329d44aa4ffe1fc452))
- **kit:** increase `Toast` block inset to prevent shadow clipping at screen edges
  ([#14838](https://github.com/taiga-family/taiga-ui/issues/14838))
  ([6af80d8](https://github.com/taiga-family/taiga-ui/commit/6af80d8438246ccc838ddf3bbd56b154f3c936cc))
- **kit:** prevent form submit on `TuiInputChip` edit ([#14826](https://github.com/taiga-family/taiga-ui/issues/14826))
  ([dc9727e](https://github.com/taiga-family/taiga-ui/commit/dc9727e1a54e101696e7e165708afdbfd4a8de8e))
- **kit:** sync tabs when items change ([#14862](https://github.com/taiga-family/taiga-ui/issues/14862))
  ([b81f261](https://github.com/taiga-family/taiga-ui/commit/b81f261fc89a977e75006c2dbb22c44574dd56a5))
- **layout:** `AppBar` fix icon size according to specs
  ([#14837](https://github.com/taiga-family/taiga-ui/issues/14837))
  ([5ad616a](https://github.com/taiga-family/taiga-ui/commit/5ad616ad9082f607e583620790c80fd9090d0f8c))
- **layout:** `FloatingContainer` fix width of actions nested in `tui-expand`
  ([#14813](https://github.com/taiga-family/taiga-ui/issues/14813))
  ([000f81d](https://github.com/taiga-family/taiga-ui/commit/000f81dbc4a7282b48b973eb65304011b3bce950))

### 🚀 Features

- **addon-mobile:** `Searchbar` add new component ([#14803](https://github.com/taiga-family/taiga-ui/issues/14803))
  ([843e421](https://github.com/taiga-family/taiga-ui/commit/843e42111f0323a7590f38ffc33851956a0685f5))
- **kit:** `Meter` add new component ([#14818](https://github.com/taiga-family/taiga-ui/issues/14818))
  ([32f4ac2](https://github.com/taiga-family/taiga-ui/commit/32f4ac2d4f7117a2f38516117877b39fde8cfe3b))
- **kit:** new version of `tuiFormatNumber` utility & `TuiFormatNumberPipe`
  ([#14692](https://github.com/taiga-family/taiga-ui/issues/14692))
  ([3cc8130](https://github.com/taiga-family/taiga-ui/commit/3cc8130dd8643e94616008482c7bceac2edadba4))
- **layout:** `List` add definition list support ([#14867](https://github.com/taiga-family/taiga-ui/issues/14867))
  ([7a2af14](https://github.com/taiga-family/taiga-ui/commit/7a2af1485dfc69890efa70142a779ed52f7bd9e0))

## [5.21.0](https://github.com/taiga-family/taiga-ui/compare/v5.20.0...v5.21.0) (2026-08-24)

### 🚀 Features

- **addon-mobile:** `BottomSheet` add `bar` input to hide drag bar
  ([#14777](https://github.com/taiga-family/taiga-ui/issues/14777))
  ([136a1cb](https://github.com/taiga-family/taiga-ui/commit/136a1cb40040c4366908f59d748b18d1481aa8f6))
- **core:** support labels for buttons ([#14802](https://github.com/taiga-family/taiga-ui/issues/14802))
  ([ea9c09f](https://github.com/taiga-family/taiga-ui/commit/ea9c09f1cbf48981265a2bbb47f143effdfe3dbc))
- **experimental:** `ScrollWheel` add new component ([#14748](https://github.com/taiga-family/taiga-ui/issues/14748))
  ([e1aaa80](https://github.com/taiga-family/taiga-ui/commit/e1aaa80eaafd83ce195ad887652a6d4f8a013a3e))
- **kit:** `ComboBox` abstract value handling so it can be overridden
  ([#14795](https://github.com/taiga-family/taiga-ui/issues/14795))
  ([8a6a600](https://github.com/taiga-family/taiga-ui/commit/8a6a600e4fb5a2c82ef56cdddf3fbfa4bbef7eeb))
- **kit:** update tests and documentation for tui-calendar-range component v5
  ([#14774](https://github.com/taiga-family/taiga-ui/issues/14774))
  ([336bbd6](https://github.com/taiga-family/taiga-ui/commit/336bbd62f2b792f49ec7c093f6937057c9ef3fd4))

### 🐞 Bug Fixes

- **addon-table:** `Table` fix infinite `tuiSortChange` loop on simultaneous sort change
  ([#14801](https://github.com/taiga-family/taiga-ui/issues/14801))
  ([109772a](https://github.com/taiga-family/taiga-ui/commit/109772a3a025596666c132b40b21205df65426ef))
- **core:** `DropdownHover` rollback broken changes ([#14782](https://github.com/taiga-family/taiga-ui/issues/14782))
  ([8ed2faa](https://github.com/taiga-family/taiga-ui/commit/8ed2faa6f0d10409fc2a33889bcd29dc1a916be1))
- **kit:** `CalendarRange` fix month display according to min/max limits
  ([#14786](https://github.com/taiga-family/taiga-ui/issues/14786))
  ([1a45ee8](https://github.com/taiga-family/taiga-ui/commit/1a45ee8fb57f8e247759b0db011e567190301e6d))
- **kit:** `InputInline` fix for updateOn blur/submit ([#14792](https://github.com/taiga-family/taiga-ui/issues/14792))
  ([8f6788c](https://github.com/taiga-family/taiga-ui/commit/8f6788cee5b8c631ac3325b32dd4edb422c1fb65))
- **kit:** `InputNumber` add step support in tables ([#14747](https://github.com/taiga-family/taiga-ui/issues/14747))
  ([ce0a8e5](https://github.com/taiga-family/taiga-ui/commit/ce0a8e5f516d5bfb1aae1af286d4db97540fe372))
- **kit:** empty InputSlider fix ([#14787](https://github.com/taiga-family/taiga-ui/issues/14787))
  ([7686cef](https://github.com/taiga-family/taiga-ui/commit/7686cefc66e1278906f92c0ca6a39eb208671821))
- **kit:** textfield content overflow fix v5 ([#14798](https://github.com/taiga-family/taiga-ui/issues/14798))
  ([c10561c](https://github.com/taiga-family/taiga-ui/commit/c10561c182fb6df7f0aafddf4926f0acdbad8b06))
- **layout:** `BlockDetails` fix alignment in dialog ([#14741](https://github.com/taiga-family/taiga-ui/issues/14741))
  ([a41ba02](https://github.com/taiga-family/taiga-ui/commit/a41ba020642f2f2a6b660467fa47d1e706fb3635))
- **schematics:** skip templateUrl resolution for non-literal expressions
  ([#14793](https://github.com/taiga-family/taiga-ui/issues/14793))
  ([40bfc8b](https://github.com/taiga-family/taiga-ui/commit/40bfc8be900256ce73a85d2748ec6f83c875885a))
- **schematics:** warn on removed legacy TuiTextarea/NativeFocusable/TableBarsHost in v5
  ([#14776](https://github.com/taiga-family/taiga-ui/issues/14776))
  ([4d72ec2](https://github.com/taiga-family/taiga-ui/commit/4d72ec26c4d353af3de01a9e17a35c87a91744a6))

## [5.20.0](https://github.com/taiga-family/taiga-ui/compare/v5.19.0...v5.20.0) (2026-08-17)

### 🚀 Features

- **addon-mobile:** `PullToRefresh` apply overscroll-behavior only on top
  ([#14758](https://github.com/taiga-family/taiga-ui/issues/14758))
  ([745fb17](https://github.com/taiga-family/taiga-ui/commit/745fb17153e208477ab8692f708db80fcd8d70d4))
- **addon-mobile:** `TabBar` add updated styles on android
  ([#14709](https://github.com/taiga-family/taiga-ui/issues/14709))
  ([bb92ead](https://github.com/taiga-family/taiga-ui/commit/bb92ead313fa31b400ff5c3a91ceb6b5c68d3689))
- **core:** `Scrollbar` rely on scroll-driven animations when possible
  ([#14554](https://github.com/taiga-family/taiga-ui/issues/14554))
  ([7845e41](https://github.com/taiga-family/taiga-ui/commit/7845e4190c6eef50ecad8ae334c08f57d899d517))
- **core:** deprecate `readOnly` input-property in favor of `readonly` (signal forms compatible)
  ([#14716](https://github.com/taiga-family/taiga-ui/issues/14716))
  ([87ff4d1](https://github.com/taiga-family/taiga-ui/commit/87ff4d1e1a5815ca27c9e1a95c737d4d16cabea4))
- **experimental:** `Calendar` add multi-month mode ([#14593](https://github.com/taiga-family/taiga-ui/issues/14593))
  ([b454a40](https://github.com/taiga-family/taiga-ui/commit/b454a40d2126055df849685dc666eaf6b8002eeb))
- **kit:** `Counter` add desktop styles ([#14743](https://github.com/taiga-family/taiga-ui/issues/14743))
  ([fb7f41a](https://github.com/taiga-family/taiga-ui/commit/fb7f41a8de21afa11fc038a1a97f1497655417a3))
- **kit:** `InputChip` dispatches `(input)` event when its value is updated programmatically due to user interaction
  ([#14678](https://github.com/taiga-family/taiga-ui/issues/14678))
  ([8dd0c79](https://github.com/taiga-family/taiga-ui/commit/8dd0c7944fa036ab3b6c1c2ee31d5b5d6a621e87))

### 🐞 Bug Fixes

- **addon-mobile:** `SheetDialog` restore `theme-color` on close and make it configurable
  ([#14515](https://github.com/taiga-family/taiga-ui/issues/14515))
  ([3a10024](https://github.com/taiga-family/taiga-ui/commit/3a10024ae2c59b0aaf74a1f93f03a2fa6cf66831))
- **addon-table:** enable text overflow ([#14550](https://github.com/taiga-family/taiga-ui/issues/14550))
  ([be709ac](https://github.com/taiga-family/taiga-ui/commit/be709acd091088b60ca6e3b09e97dcd4064b8f4d))
- **cdk:** `TuiControl` is compatible with `[formField]` (signal forms directive)
  ([#14760](https://github.com/taiga-family/taiga-ui/issues/14760))
  ([2008393](https://github.com/taiga-family/taiga-ui/commit/20083937407af7bc84f683b6c13c803fa03bf1a8))
- **core:** `Error` fix spacings ([#14739](https://github.com/taiga-family/taiga-ui/issues/14739))
  ([758e647](https://github.com/taiga-family/taiga-ui/commit/758e6470a691eeaba187c9914f05e6ace08dcecf))
- **core:** `Input` should prevent premature invalid appearance for untouched state with signal forms
  ([#14737](https://github.com/taiga-family/taiga-ui/issues/14737))
  ([64a9887](https://github.com/taiga-family/taiga-ui/commit/64a98875abf1ad9120bb0eb6f642c354e7083a7a))
- **core:** `Scrollbar` improve drag performance ([#14733](https://github.com/taiga-family/taiga-ui/issues/14733))
  ([3c84e86](https://github.com/taiga-family/taiga-ui/commit/3c84e86f0e842e8ba7ed1132f419891cf4c5aae5))
- **core:** fix TuiDropdownHover inside ShadowDom ([#14699](https://github.com/taiga-family/taiga-ui/issues/14699))
  ([#14701](https://github.com/taiga-family/taiga-ui/issues/14701))
  ([f040176](https://github.com/taiga-family/taiga-ui/commit/f040176c1a3bd66f8d806e006b0102154521116d))
- **core:** prevent fullscreen dialog overflow ([#14768](https://github.com/taiga-family/taiga-ui/issues/14768))
  ([ec79328](https://github.com/taiga-family/taiga-ui/commit/ec7932806c158c3580a61e9cf8fdcf23720233fe))
- **kit:** `Chevron` increase style specificity to prevent font size from resetting
  ([#14763](https://github.com/taiga-family/taiga-ui/issues/14763))
  ([531f899](https://github.com/taiga-family/taiga-ui/commit/531f8998c094ff0a3299888e306670214e8aef05))
- **layout:** support block content in `tuiList` items ([#14698](https://github.com/taiga-family/taiga-ui/issues/14698))
  ([5c18c08](https://github.com/taiga-family/taiga-ui/commit/5c18c08b5f9cfd69c4d1ad60d26156519904e917))
- **schematics:** add missing TuiMultiSelectModule -> TuiMultiSelect v5 rename
  ([#14727](https://github.com/taiga-family/taiga-ui/issues/14727))
  ([f4d7f43](https://github.com/taiga-family/taiga-ui/commit/f4d7f43b539bdcde7d5ab5bc9189721dd52a4e8a))
- **schematics:** add TODO for removed focusedChange output on migrated v5 controls
  ([#14755](https://github.com/taiga-family/taiga-ui/issues/14755))
  ([852582c](https://github.com/taiga-family/taiga-ui/commit/852582c9a66a9ac47267ae281d231bacdce80c88))
- **schematics:** avoid self-referential [@let](https://github.com/let) when migrating \*tuiLet (v5)
  ([#14736](https://github.com/taiga-family/taiga-ui/issues/14736))
  ([c0c5a76](https://github.com/taiga-family/taiga-ui/commit/c0c5a76a2a0528753bedd2ab46782148470653d0))
- **schematics:** finish tui-input-tag v5 migration and drop unused AsyncPipe
  ([#14752](https://github.com/taiga-family/taiga-ui/issues/14752))
  ([e8e83da](https://github.com/taiga-family/taiga-ui/commit/e8e83da25bbc113e2d29dafc4ed86f2a524017b2))
- **schematics:** migrate `[(tuiDropdownOpen)]` to `[(open)]` on textfield inputs in v5
  ([#14754](https://github.com/taiga-family/taiga-ui/issues/14754))
  ([aa72a8b](https://github.com/taiga-family/taiga-ui/commit/aa72a8bbeb6ecd5f6bb70e4344e662d01b319bb4))
- **schematics:** migrate legacy TuiPrimitiveTextfield to TuiTextfield in v5
  ([#14762](https://github.com/taiga-family/taiga-ui/issues/14762))
  ([606964c](https://github.com/taiga-family/taiga-ui/commit/606964ce9d05670a47efe51d89bd52f4659f1a1a))
- **schematics:** spread barrel arrays in NgModule imports (v5)
  ([#14734](https://github.com/taiga-family/taiga-ui/issues/14734))
  ([d2658ef](https://github.com/taiga-family/taiga-ui/commit/d2658efe2505201128b5b0b8c132f1540a27aeda))

## [5.19.0](https://github.com/taiga-family/taiga-ui/compare/v5.18.0...v5.19.0) (2026-08-10)

### 🚀 Features

- **addon-mobile:** `Keypad` add component ([#14088](https://github.com/taiga-family/taiga-ui/issues/14088))
  ([458f676](https://github.com/taiga-family/taiga-ui/commit/458f6763d151f44595edb92284b57b55bdafb814))
- **core:** `Error` support signal forms ([#14629](https://github.com/taiga-family/taiga-ui/issues/14629))
  ([a596451](https://github.com/taiga-family/taiga-ui/commit/a596451196bfbf99823578976b7561413700e630))
- **core:** `Textfield` moves appearance inputs from `<input>` to `<tui-textfield>`
  ([#14708](https://github.com/taiga-family/taiga-ui/issues/14708))
  ([c7f8575](https://github.com/taiga-family/taiga-ui/commit/c7f8575dfa8aae0f0e9e2d90c81748f7e336b185))
- **core:** `Title` minimize style specificity and allow using on `fieldset`
  ([#14720](https://github.com/taiga-family/taiga-ui/issues/14720))
  ([0c11b77](https://github.com/taiga-family/taiga-ui/commit/0c11b77188a07abe068c8e5650981d2da73b7f9c))
- **experimental:** `DatePicker` rename to `Calendar` ([#14717](https://github.com/taiga-family/taiga-ui/issues/14717))
  ([cf1d1fc](https://github.com/taiga-family/taiga-ui/commit/cf1d1fc88474ef8aa0709216cb271dced3e62136))
- **kit:** `Confirm` allow "No" button appearance customization
  ([#14691](https://github.com/taiga-family/taiga-ui/issues/14691))
  ([1c5bb80](https://github.com/taiga-family/taiga-ui/commit/1c5bb807f0858b42dce9227b083e531d82592bc0))

### 🐞 Bug Fixes

- **core:** `Dropdown` fix background color in dark mode according to specs
  ([#14694](https://github.com/taiga-family/taiga-ui/issues/14694))
  ([7a81bfd](https://github.com/taiga-family/taiga-ui/commit/7a81bfda561171097fcae91d04369f434eaaec2a))
- **kit:** `Hint` should close on mobile when scrolling begins
  ([#14675](https://github.com/taiga-family/taiga-ui/issues/14675))
  ([ca38248](https://github.com/taiga-family/taiga-ui/commit/ca3824823c6ab05314b2c188cb5e9e2ce3f82def))
- **kit:** respect animation duration in Pulse ([#14693](https://github.com/taiga-family/taiga-ui/issues/14693))
  ([c9f65a9](https://github.com/taiga-family/taiga-ui/commit/c9f65a95c23de928b93f332420380b577678215b))
- **layout:** support RTL for `tuiList` items ([#14702](https://github.com/taiga-family/taiga-ui/issues/14702))
  ([cb837bd](https://github.com/taiga-family/taiga-ui/commit/cb837bdb463dd26f57406737c843985428371636))
- **schematics:** avoid forgotten-node crash in v5 TuiBreakpointService migration
  ([#14713](https://github.com/taiga-family/taiga-ui/issues/14713))
  ([0fe8500](https://github.com/taiga-family/taiga-ui/commit/0fe8500059cce3316c0257cc5e349144d60790c1))
- **schematics:** keep valid label nesting in combo-box migration with [@if](https://github.com/if)
  ([#14722](https://github.com/taiga-family/taiga-ui/issues/14722))
  ([3df91a9](https://github.com/taiga-family/taiga-ui/commit/3df91a9db8624557ac5688eaeb13cbdde596ad6b))
- **schematics:** migrate TuiBreakpointService constructor injection to TUI_BREAKPOINT
  ([#14726](https://github.com/taiga-family/taiga-ui/issues/14726))
  ([90f799d](https://github.com/taiga-family/taiga-ui/commit/90f799dc68b1851a906497970c318561f64cedad))
- **schematics:** rename closeable->closable in type-annotated dialog option objects
  ([#14723](https://github.com/taiga-family/taiga-ui/issues/14723))
  ([762a6a4](https://github.com/taiga-family/taiga-ui/commit/762a6a440edf15ff2f9bdea41c85b280e07d6f15))
- **schematics:** warn WA_IS_TOUCH is a signal after TUI_IS_TOUCH rename (v5)
  ([#14721](https://github.com/taiga-family/taiga-ui/issues/14721))
  ([20e3b81](https://github.com/taiga-family/taiga-ui/commit/20e3b817ef74f911c72a6125d8d01a71a323a6e3))

## [5.18.0](https://github.com/taiga-family/taiga-ui/compare/v5.17.0...v5.18.0) (2026-08-03)

### 🚀 Features

- **addon-mobile:** `TabBar` add liquid glass support ([#14630](https://github.com/taiga-family/taiga-ui/issues/14630))
  ([84940d4](https://github.com/taiga-family/taiga-ui/commit/84940d4a8d3342a646357aab493d2bce4ffa4127))
- **core:** `Loader` support custom size via `--tui-diameter`
  ([#14645](https://github.com/taiga-family/taiga-ui/issues/14645))
  ([3618af9](https://github.com/taiga-family/taiga-ui/commit/3618af978f58769dcc007e666ae1ce3e03d0a22f))
- **i18n:** add taskList translation for editor toolbar tooltip
  ([#14656](https://github.com/taiga-family/taiga-ui/issues/14656))
  ([706c0d9](https://github.com/taiga-family/taiga-ui/commit/706c0d9a4a5689c54d922af668f22248288bfe55))
- **styles:** mixin-based theme for scoped/micro frontend usage
  ([#14655](https://github.com/taiga-family/taiga-ui/issues/14655))
  ([1518b22](https://github.com/taiga-family/taiga-ui/commit/1518b22faf1100174ff9549513c124c4fe457f17))

### 🐞 Bug Fixes

- **core:** support zero-sized hint hosts ([#14633](https://github.com/taiga-family/taiga-ui/issues/14633))
  ([075270d](https://github.com/taiga-family/taiga-ui/commit/075270d9c865415eaf6aeaf60942cf6fa011e108))
- **kit:** `InputPhone` no longer drops the `8` after country code on paste of `+7 8xx ...`
  ([#14649](https://github.com/taiga-family/taiga-ui/issues/14649))
  ([9219a02](https://github.com/taiga-family/taiga-ui/commit/9219a02fcd100005a9b479cc38b7325e294ed811))
- **kit:** accordion nested trigger descendants ([#14679](https://github.com/taiga-family/taiga-ui/issues/14679))
  ([9c3cbbb](https://github.com/taiga-family/taiga-ui/commit/9c3cbbbc9efcbd202b823efdca2a20a9825f2c2a))
- **legacy:** `TuiWithIcons` is incompatible with legacy global CSS class `tui-skeleton`
  ([#14636](https://github.com/taiga-family/taiga-ui/issues/14636))
  ([dc81e5b](https://github.com/taiga-family/taiga-ui/commit/dc81e5b8a596a6df3606ccd4029d2b1094173957))

## [5.17.0](https://github.com/taiga-family/taiga-ui/compare/v5.16.0...v5.17.0) (2026-07-27)

### 🐞 Bug Fixes

- **kit:** `Textarea` should be resilient to global box-sizing overrides
  ([#14604](https://github.com/taiga-family/taiga-ui/issues/14604))
  ([1636ba5](https://github.com/taiga-family/taiga-ui/commit/1636ba5c1d77aad71aee94f4f5dd4523b37272e1))
- **kit:** preview does not reset zoom/rotation on nested content changes
  ([#14605](https://github.com/taiga-family/taiga-ui/issues/14605))
  ([0b9ac5b](https://github.com/taiga-family/taiga-ui/commit/0b9ac5b7434c15fca0978c32e9c73ade41d7980c))

## [5.16.0](https://github.com/taiga-family/taiga-ui/compare/v5.15.0...v5.16.0) (2026-07-20)

### 🐞 Bug Fixes

- **addon-mobile:** `SwipeActionsOnboarding` add missing version attribute
  ([#14590](https://github.com/taiga-family/taiga-ui/issues/14590))
  ([333e4ed](https://github.com/taiga-family/taiga-ui/commit/333e4ed920c19d7b28031b5c7ef359fa6d3ec540))
- **cdk:** expose "./schematics" subpath in package "exports"
  ([#14585](https://github.com/taiga-family/taiga-ui/issues/14585))
  ([618080f](https://github.com/taiga-family/taiga-ui/commit/618080f32178bf7a5867f1c3f439c51d3a95b194))
- **cdk:** InputColor and InputRange template migrations
  ([#14473](https://github.com/taiga-family/taiga-ui/issues/14473))
  ([e2199ba](https://github.com/taiga-family/taiga-ui/commit/e2199baa62a94ed924756dcdaf92e0462d1e9a36))
- **kit:** `Textarea` fix scroll on ios ([#14569](https://github.com/taiga-family/taiga-ui/issues/14569))
  ([d4b9da5](https://github.com/taiga-family/taiga-ui/commit/d4b9da5ad9d3eb02fb231e1b310fc23b4fa3b1fd))
- **styles:** `Skeleton` has visual black flicker artifact during deactivation
  ([#14581](https://github.com/taiga-family/taiga-ui/issues/14581))
  ([d3a3cfc](https://github.com/taiga-family/taiga-ui/commit/d3a3cfcd38fd3d9baddd50073c7839f619bc65cc))

### 🚀 Features

- **addon-mobile:** `DropdownSheet` add `tuiDropdownSheetOptions` input to customize sheet dialog
  ([#14558](https://github.com/taiga-family/taiga-ui/issues/14558))
  ([454321b](https://github.com/taiga-family/taiga-ui/commit/454321b2f6cd93eb5e07f3d6c8f8232ca40d892b))
- **core:** new `Close` directive ([#14560](https://github.com/taiga-family/taiga-ui/issues/14560))
  ([5d3230e](https://github.com/taiga-family/taiga-ui/commit/5d3230eeadd183aac03e022ae203ea0c6fb38470))

## [5.15.0](https://github.com/taiga-family/taiga-ui/compare/v5.14.0...v5.15.0) (2026-07-13)

### 🚀 Features

- **core:** `Hint` allow positioning non-centered hints
  ([#14491](https://github.com/taiga-family/taiga-ui/issues/14491))
  ([6493b98](https://github.com/taiga-family/taiga-ui/commit/6493b9851c31b2735983a317463283a6b9cd8376))
- **core:** `ScrollControls` automate use with virtual scroll, deprecate `Scrollable`
  ([#14546](https://github.com/taiga-family/taiga-ui/issues/14546))
  ([bef8127](https://github.com/taiga-family/taiga-ui/commit/bef8127f2771af70d1cb02449e406f963af1d2da))
- **core:** `Tooltip` improve a11y ([#14521](https://github.com/taiga-family/taiga-ui/issues/14521))
  ([3423e38](https://github.com/taiga-family/taiga-ui/commit/3423e38370367b16ba7d43bf7f255ab9e6ad2480))
- **layout:** add custom color for tuiList markers ([#14536](https://github.com/taiga-family/taiga-ui/issues/14536))
  ([05aa1ac](https://github.com/taiga-family/taiga-ui/commit/05aa1ac4e43d0df2b60d37350cd8c968a4ee21ab))

### 🐞 Bug Fixes

- **addon-doc:** correct tab order in `Example` after language switch
  ([#14376](https://github.com/taiga-family/taiga-ui/issues/14376))
  ([b4a8b99](https://github.com/taiga-family/taiga-ui/commit/b4a8b9908e23498c576236f168c5c918256b9407))
- **cdk:** `TuiPdfViewer` correct migration ([#14472](https://github.com/taiga-family/taiga-ui/issues/14472))
  ([8505820](https://github.com/taiga-family/taiga-ui/commit/850582049bba2f69a850d49034a9ddea1f29916a))
- **cdk:** flag removed dialog `header` option during v5 migration
  ([#14497](https://github.com/taiga-family/taiga-ui/issues/14497))
  ([bba1773](https://github.com/taiga-family/taiga-ui/commit/bba1773407b7df30911cfb43f93d00c0592e9582))
- **cdk:** flag SafeResourceUrl avatar `src` during v5 migration
  ([#14498](https://github.com/taiga-family/taiga-ui/issues/14498))
  ([cf0168f](https://github.com/taiga-family/taiga-ui/commit/cf0168f76dc9085002837774ef34b7d913b3a2e9))
- **cdk:** keep `tuiRepeatTimes` loop value numeric in [@for](https://github.com/for) blocks
  ([#14499](https://github.com/taiga-family/taiga-ui/issues/14499))
  ([63aaf7c](https://github.com/taiga-family/taiga-ui/commit/63aaf7cc886e2a6f4c3a42040b34f63911d6d18d))
- **core:** `Carousel` no longer duplicates slides during hydration
  ([#14539](https://github.com/taiga-family/taiga-ui/issues/14539))
  ([41d4be7](https://github.com/taiga-family/taiga-ui/commit/41d4be71322257e5ed13fb4d76b00f77093d425c))
- **core:** `HintPointer` fix initial position lag ([#14522](https://github.com/taiga-family/taiga-ui/issues/14522))
  ([579f5e4](https://github.com/taiga-family/taiga-ui/commit/579f5e42a5d40734a5839766607eaceaaa7810c1))
- **core:** `Popup` sync change detection ([#14502](https://github.com/taiga-family/taiga-ui/issues/14502))
  ([83a5e78](https://github.com/taiga-family/taiga-ui/commit/83a5e78be82bdbbf268533430a4f9ab9227997d2))
- **core:** loader fix content height overflow inside grid layout
  ([#14510](https://github.com/taiga-family/taiga-ui/issues/14510))
  ([d4e74c4](https://github.com/taiga-family/taiga-ui/commit/d4e74c4a35002341ca2fbf1a5e7f10a33d0e8209))
- **core:** prevent context rect from leaking into nested dropdowns
  ([#14505](https://github.com/taiga-family/taiga-ui/issues/14505))
  ([5c63027](https://github.com/taiga-family/taiga-ui/commit/5c630275935aa0e8a1d03ba2391c43be8db10317))
- **kit:** `Textarea` bump style specificity ([#14555](https://github.com/taiga-family/taiga-ui/issues/14555))
  ([03deea4](https://github.com/taiga-family/taiga-ui/commit/03deea49abcebf96d401638a5c6c7f12a8396563))
- **kit:** add fallback for dropdown calendar inside tui-drawer
  ([#14531](https://github.com/taiga-family/taiga-ui/issues/14531))
  ([b27b5b0](https://github.com/taiga-family/taiga-ui/commit/b27b5b0b7ba8a8b3b9016dccb3e958c24206c72f))
- **kit:** avoid off-zone textarea in `tuiCopy` ([#14529](https://github.com/taiga-family/taiga-ui/issues/14529))
  ([88324ea](https://github.com/taiga-family/taiga-ui/commit/88324eada255116f1bac5480b294f62d2dc8eabd))
- **kit:** prevent `InputYear` crash on out-of-range control value
  ([#14509](https://github.com/taiga-family/taiga-ui/issues/14509))
  ([cb196b9](https://github.com/taiga-family/taiga-ui/commit/cb196b9183d7011f4fa2770e06778a1de2f02489))
- **kit:** split edited input chip by separator ([#14347](https://github.com/taiga-family/taiga-ui/issues/14347))
  ([ff0829d](https://github.com/taiga-family/taiga-ui/commit/ff0829d86f36e1088d44760b88357e816204d342))

## [5.14.0](https://github.com/taiga-family/taiga-ui/compare/v5.13.0...v5.14.0) (2026-07-06)

### 🚀 Features

- **core:** `Alerts` allow custom portal placement ([#14474](https://github.com/taiga-family/taiga-ui/issues/14474))
  ([2d04454](https://github.com/taiga-family/taiga-ui/commit/2d044548000341ab5739ec2e533b5e9de6849ed8))
- **core:** update animations according to specs ([#14476](https://github.com/taiga-family/taiga-ui/issues/14476))
  ([1222c6e](https://github.com/taiga-family/taiga-ui/commit/1222c6eb91a2267873fb31bcfdfc7174d0866b29))
- **kit:** implement handling of negative values and update template for segments
  ([#14481](https://github.com/taiga-family/taiga-ui/issues/14481))
  ([fb81834](https://github.com/taiga-family/taiga-ui/commit/fb81834ce92a50d4adecb9fde45f42c0f8cef60c))

### 🐞 Bug Fixes

- **addon-doc:** show explicit null option in API table selects
  ([#14392](https://github.com/taiga-family/taiga-ui/issues/14392))
  ([86b300e](https://github.com/taiga-family/taiga-ui/commit/86b300e8bc77db518e2d918c7d24268999b0ea90))
- **addon-mobile:** `DropdownMobile` / `DropdownSheet` should enforce `l`-size for `DataList` regardless of textfield
  size ([#14484](https://github.com/taiga-family/taiga-ui/issues/14484))
  ([0595c77](https://github.com/taiga-family/taiga-ui/commit/0595c772c8d902910404c63453c3e31a69e58271))
- **core:** `Hint` close when host disappears ([#14486](https://github.com/taiga-family/taiga-ui/issues/14486))
  ([618213a](https://github.com/taiga-family/taiga-ui/commit/618213afb7fe51fe420e4d3456148d95d0755adf))
- **core:** `Textfield` fix items displaying over border
  ([#14496](https://github.com/taiga-family/taiga-ui/issues/14496))
  ([2cc8c38](https://github.com/taiga-family/taiga-ui/commit/2cc8c38698ca50c64a3fde047b39d44e199ba079))
- **core:** `TUI_DARK_MODE` persist first theme change on empty storage
  ([#14501](https://github.com/taiga-family/taiga-ui/issues/14501))
  ([23fdec8](https://github.com/taiga-family/taiga-ui/commit/23fdec82cd2cd95811cf5b7de4f9f55bba3c6cf9))
- **core:** fix `tuiSelectLike` on ios safari ([#14469](https://github.com/taiga-family/taiga-ui/issues/14469))
  ([e5613dc](https://github.com/taiga-family/taiga-ui/commit/e5613dc88ba64a12cd26421f7d62ab45b390af84))
- **kit:** `Pincode` ios animation ([#14477](https://github.com/taiga-family/taiga-ui/issues/14477))
  ([35565f7](https://github.com/taiga-family/taiga-ui/commit/35565f75ee290fd51f413fd8c5e1382bcac809d5))
- **layout:** `CardCollapsed` fix transition on Safari and Firefox
  ([#14495](https://github.com/taiga-family/taiga-ui/issues/14495))
  ([7da7420](https://github.com/taiga-family/taiga-ui/commit/7da742034445182faa6336dbfed2afa12e3cefce))

## [5.13.0](https://github.com/taiga-family/taiga-ui/compare/v5.12.0...v5.13.0) (2026-06-30)

### 🚀 Features

- **core:** `Carousel` add dynamic height ([#14444](https://github.com/taiga-family/taiga-ui/issues/14444))
  ([267f6d9](https://github.com/taiga-family/taiga-ui/commit/267f6d96eb9afef029ff50967bff84687540d162))
- **core:** `Root` apply inert to content under modals ([#14401](https://github.com/taiga-family/taiga-ui/issues/14401))
  ([2c5d878](https://github.com/taiga-family/taiga-ui/commit/2c5d8782a3af6126ea4319cf5ee149e2b077c267))
- **experimental:** `DatePicker` add new component ([#14464](https://github.com/taiga-family/taiga-ui/issues/14464))
  ([e3eeb63](https://github.com/taiga-family/taiga-ui/commit/e3eeb639cb68b7a6213e43ae07ad3e4118ec0a4c))
- **kit:** input for programmatically show/hide `line-clamp` hint
  ([#14304](https://github.com/taiga-family/taiga-ui/issues/14304))
  ([ff9dbca](https://github.com/taiga-family/taiga-ui/commit/ff9dbcac2087b0e9ac5c26ca73395eb66c37cd83))

### 🐞 Bug Fixes

- **core:** `Cell` fix margin inside `Label` ([#14433](https://github.com/taiga-family/taiga-ui/issues/14433))
  ([753d57d](https://github.com/taiga-family/taiga-ui/commit/753d57d8b757f69de51862b14593051b8117ef25))
- **core:** `Link` fix font icons ([#14399](https://github.com/taiga-family/taiga-ui/issues/14399))
  ([dfe010d](https://github.com/taiga-family/taiga-ui/commit/dfe010d7c0738f1961ea3e6fed5165c0b1f7be56))
- **core:** fix date-pickers on ios safari ([#14466](https://github.com/taiga-family/taiga-ui/issues/14466))
  ([238d6ba](https://github.com/taiga-family/taiga-ui/commit/238d6ba2aad72fc21f7c17aa1c8411a66320b62f))
- **core:** improve tree shaking of `Hint` entrypoint ([#14436](https://github.com/taiga-family/taiga-ui/issues/14436))
  ([4584b00](https://github.com/taiga-family/taiga-ui/commit/4584b006b086c8a90406b622c4c82eb41b795b36))
- **core:** prevent dropdown context position from leaking into nested dropdowns
  ([#14451](https://github.com/taiga-family/taiga-ui/issues/14451))
  ([d347031](https://github.com/taiga-family/taiga-ui/commit/d3470315cc80e46169b9a6f68427df2e586287c2))
- improve tree shaking of `TuiDay` class for unused `InputDate*` components
  ([#14432](https://github.com/taiga-family/taiga-ui/issues/14432))
  ([ba34a16](https://github.com/taiga-family/taiga-ui/commit/ba34a16361c34e3059051bb5005b39e6ce4486d2))
- **kit:** `InputColor` base color reset when using opacity slider in hexa
  ([#14287](https://github.com/taiga-family/taiga-ui/issues/14287))
  ([691b382](https://github.com/taiga-family/taiga-ui/commit/691b382c1700769307a7116b8c81d8feccec53cf))
- **kit:** `Textarea` hydration ([#14306](https://github.com/taiga-family/taiga-ui/issues/14306))
  ([dbf9a86](https://github.com/taiga-family/taiga-ui/commit/dbf9a86167d2f0da54d6eba04c84144505b4ba40))
- **kit:** `Tooltip` don't close on click with mouse ([#14400](https://github.com/taiga-family/taiga-ui/issues/14400))
  ([534010c](https://github.com/taiga-family/taiga-ui/commit/534010c23b6337add6b358c9ac9b17079b54ac6c))
- **kit:** flip chevron on native select interaction ([#14408](https://github.com/taiga-family/taiga-ui/issues/14408))
  ([79f7c65](https://github.com/taiga-family/taiga-ui/commit/79f7c65ca0443049df55adf7bce3f79c065b714e))
- **kit:** update unfinished validator on input changes
  ([#14420](https://github.com/taiga-family/taiga-ui/issues/14420))
  ([4a1024d](https://github.com/taiga-family/taiga-ui/commit/4a1024d3734dd4be8eb812dc55f58b244b297758))
- **layout:** `AppBar` fix back button appearance ([#14416](https://github.com/taiga-family/taiga-ui/issues/14416))
  ([5bf593f](https://github.com/taiga-family/taiga-ui/commit/5bf593f613f58939cf59c9e16a74d41397a7a6eb))
- **layout:** `InputSearch` hydration ([#14303](https://github.com/taiga-family/taiga-ui/issues/14303))
  ([fb94e9f](https://github.com/taiga-family/taiga-ui/commit/fb94e9f4485463ad16b2f23b7b43e04024166e7c))
- **schematics:** `tui-input-tag` self-closing migration preserves the rest of the template
  ([#14412](https://github.com/taiga-family/taiga-ui/issues/14412))
  ([24b3f04](https://github.com/taiga-family/taiga-ui/commit/24b3f0419b96fd5a3b23a94cd4a94b4275c2886c))

## [5.12.0](https://github.com/taiga-family/taiga-ui/compare/v5.11.0...v5.12.0) (2026-06-22)

### 🚀 Features

- **cdk:** `Id` add auto-id directive ([#14379](https://github.com/taiga-family/taiga-ui/issues/14379))
  ([cefd9fb](https://github.com/taiga-family/taiga-ui/commit/cefd9fb25184a2bb48aaab4948ae3c325d7ab6e3))
- **kit:** `ButtonSelect` allow date picking ([#14364](https://github.com/taiga-family/taiga-ui/issues/14364))
  ([7dc4899](https://github.com/taiga-family/taiga-ui/commit/7dc4899e1b688c8974a1316f42e6840ad7884392))
- **layout:** `AppBar` support liquid glass ([#14210](https://github.com/taiga-family/taiga-ui/issues/14210))
  ([4009f35](https://github.com/taiga-family/taiga-ui/commit/4009f35f3c0ca2f07c691a07f95ea0a5e589f99f))

### 🐞 Bug Fixes

- **core:** `Button` change button S border radius ([#14355](https://github.com/taiga-family/taiga-ui/issues/14355))
  ([5b0e6a2](https://github.com/taiga-family/taiga-ui/commit/5b0e6a2eb3ae046490d4addd05e773f6925a6c9d))
- **kit:** `CalendarRange` consider same day ranges unfinished only if from === to
  ([#14354](https://github.com/taiga-family/taiga-ui/issues/14354))
  ([d28aa4f](https://github.com/taiga-family/taiga-ui/commit/d28aa4ff357f12e64a4e5a71e55793ace7a313ba))
- **kit:** mirror fixed progress gradient in RTL ([#14348](https://github.com/taiga-family/taiga-ui/issues/14348))
  ([d0872b9](https://github.com/taiga-family/taiga-ui/commit/d0872b93676cd12cb11e7ea0ea69e6310c5832a7))
- **styles:** support RTL in date-picker ([#14378](https://github.com/taiga-family/taiga-ui/issues/14378))
  ([e0c87ef](https://github.com/taiga-family/taiga-ui/commit/e0c87ef5bf90fc1d1e1c5c27eb5eb78538e11bb3))

## [5.11.0](https://github.com/taiga-family/taiga-ui/compare/v5.10.0...v5.11.0) (2026-06-16)

### 🐞 Bug Fixes

- **addon-commerce:** keep thumbnails icons visible in disabled content
  ([#14296](https://github.com/taiga-family/taiga-ui/issues/14296))
  ([9984aef](https://github.com/taiga-family/taiga-ui/commit/9984aef6554b5d19e7ea2a4a8f8debf5bc9fe2fd))
- **addon-table:** signals are must be called to retrieve their value
  ([#14280](https://github.com/taiga-family/taiga-ui/issues/14280))
  ([edc5e83](https://github.com/taiga-family/taiga-ui/commit/edc5e83d7ff803d0f2f08f82fa54e6c4a3e84a1d))
- **core:** loader content overflow ([#14273](https://github.com/taiga-family/taiga-ui/issues/14273))
  ([39e31f5](https://github.com/taiga-family/taiga-ui/commit/39e31f51751b47b0d28efcc3870715ae8b735493))
- **kit:** `Badge` fix padding for size S according to specs
  ([#14274](https://github.com/taiga-family/taiga-ui/issues/14274))
  ([25dc9a4](https://github.com/taiga-family/taiga-ui/commit/25dc9a4dd699ae17a637d9c58c1f6e04a03e818d))
- **kit:** `Chip` fix XXS font size according to specs ([#14293](https://github.com/taiga-family/taiga-ui/issues/14293))
  ([2dc9b46](https://github.com/taiga-family/taiga-ui/commit/2dc9b4619fc692e94e65390d000737b83c783e55))
- **kit:** `InputColor` hydration ([#14213](https://github.com/taiga-family/taiga-ui/issues/14213))
  ([0cc6990](https://github.com/taiga-family/taiga-ui/commit/0cc699075492be611689d29c14e94e630b5f46d4))
- **kit:** `InputPhoneInternational` hydration ([#14217](https://github.com/taiga-family/taiga-ui/issues/14217))
  ([db58c54](https://github.com/taiga-family/taiga-ui/commit/db58c547e1f6daa3c78c54e78cd303e91ce5e4fe))
- **kit:** `InputPin` remove latest typed symbol ([#14219](https://github.com/taiga-family/taiga-ui/issues/14219))
  ([4c75250](https://github.com/taiga-family/taiga-ui/commit/4c7525010529e2caa0cf7cd14614fc0fc8eb4e7f))
- **kit:** `Textfield[multi]` cannot update viewed items when `updateOn: submit`
  ([#14275](https://github.com/taiga-family/taiga-ui/issues/14275))
  ([b6d98e6](https://github.com/taiga-family/taiga-ui/commit/b6d98e6f6d74f47cbc96c0e76f3ddf7089b73b25))
- **kit:** `Toast` fix line height on mobile ([#14295](https://github.com/taiga-family/taiga-ui/issues/14295))
  ([b311bc0](https://github.com/taiga-family/taiga-ui/commit/b311bc0e1dae1571a2d0b2b4cba5962964e51175))
- **kit:** prevent input date range from retriggering parent effects
  ([#14250](https://github.com/taiga-family/taiga-ui/issues/14250))
  ([ae2d96d](https://github.com/taiga-family/taiga-ui/commit/ae2d96d2416c2e46944fd2354a6762beef0f6674))
- **kit:** unsubscribe segmented controls on destroy ([#14294](https://github.com/taiga-family/taiga-ui/issues/14294))
  ([6c2bd8f](https://github.com/taiga-family/taiga-ui/commit/6c2bd8fedfdd819ec580bb61c00b4cdcec80c61d))
- **schematics:** exclude nested ignored dirs from schematics globs
  ([#14272](https://github.com/taiga-family/taiga-ui/issues/14272))
  ([b4fb16b](https://github.com/taiga-family/taiga-ui/commit/b4fb16b638df0c285f1dc92d4f8c128dd42428a4))

### 🚀 Features

- **addon-doc:** expose `TuiViewportScroller` ([#14292](https://github.com/taiga-family/taiga-ui/issues/14292))
  ([eed02d1](https://github.com/taiga-family/taiga-ui/commit/eed02d1a33de7776cef4ba00c13f6d2e0b8d6ec8))
- **core:** `Cell` allow nested `Title` ([#14334](https://github.com/taiga-family/taiga-ui/issues/14334))
  ([8f04272](https://github.com/taiga-family/taiga-ui/commit/8f042728aa66e03f2747966895db066a31a5b881))
- **core:** `CellResponsive` add directive ([#14336](https://github.com/taiga-family/taiga-ui/issues/14336))
  ([e347cb1](https://github.com/taiga-family/taiga-ui/commit/e347cb10194fdab70f21e7c0a8613ed1fe1794e7))
- **kit:** `Badge` add font scaling ([#14269](https://github.com/taiga-family/taiga-ui/issues/14269))
  ([f79b110](https://github.com/taiga-family/taiga-ui/commit/f79b11085eb2923c9bfec663ccb6e65f84b0a494))
- **kit:** `BadgeNotification` add font scaling ([#14263](https://github.com/taiga-family/taiga-ui/issues/14263))
  ([7fe9bba](https://github.com/taiga-family/taiga-ui/commit/7fe9bbad8782015816f633832b060ca041e8181c))
- **kit:** `Pin` add font scaling ([#14260](https://github.com/taiga-family/taiga-ui/issues/14260))
  ([d71a325](https://github.com/taiga-family/taiga-ui/commit/d71a325b7a2862899891ac9fc07310334206a4a3))
- **kit:** `Toast` add font scaling ([#14299](https://github.com/taiga-family/taiga-ui/issues/14299))
  ([e90ee5a](https://github.com/taiga-family/taiga-ui/commit/e90ee5a6c79a23a817ba469b1291f2ac9efd729f))

## [5.10.0](https://github.com/taiga-family/taiga-ui/compare/v5.9.0...v5.10.0) (2026-06-08)

### 🐞 Bug Fixes

- **addon-commerce:** `InputCard` hydration ([#14220](https://github.com/taiga-family/taiga-ui/issues/14220))
  ([48be7dd](https://github.com/taiga-family/taiga-ui/commit/48be7dde21240467d28051df76997933e5b4f5a0))
- **addon-table:** `TuiTableExpand` throws error during hydration
  ([#14235](https://github.com/taiga-family/taiga-ui/issues/14235))
  ([2248a8a](https://github.com/taiga-family/taiga-ui/commit/2248a8ae27533a508644c2f08c1571f92880d7a5))
- **core:** `Button` fix font scaling ([#14238](https://github.com/taiga-family/taiga-ui/issues/14238))
  ([ce83afa](https://github.com/taiga-family/taiga-ui/commit/ce83afa7f336dd70e47957fea6b9eb2e1cc5684a))
- **core:** `Hint` fix positioning and focusing issue on mobile
  ([#14227](https://github.com/taiga-family/taiga-ui/issues/14227))
  ([d198bed](https://github.com/taiga-family/taiga-ui/commit/d198bedd7e1285fe95388f9dc5901e4a1c829e26))
- **core:** `Hint` prevent global options mutation in nested providers
  ([#14240](https://github.com/taiga-family/taiga-ui/issues/14240))
  ([c9c9c38](https://github.com/taiga-family/taiga-ui/commit/c9c9c38a1950e516f5d96e5896e08c7d37bb3852))
- **core:** `Icons` fix scaling in older browsers ([#14187](https://github.com/taiga-family/taiga-ui/issues/14187))
  ([627bd3c](https://github.com/taiga-family/taiga-ui/commit/627bd3c14760ea7ebfc62b23a6c9ea9ffa1d7f17))
- **core:** `Label` fix font scaling ([#14205](https://github.com/taiga-family/taiga-ui/issues/14205))
  ([fb3a3e0](https://github.com/taiga-family/taiga-ui/commit/fb3a3e01996c85151ca88ededa3a14b6ec1639b5))
- **core:** `Notification` fix font scaling ([#14223](https://github.com/taiga-family/taiga-ui/issues/14223))
  ([b7d253e](https://github.com/taiga-family/taiga-ui/commit/b7d253e31103407dd591f3ac37d18fb82e178f79))
- **kit:** `(tuiPresent)` looses initial emission after hydration
  ([#14237](https://github.com/taiga-family/taiga-ui/issues/14237))
  ([2420e4a](https://github.com/taiga-family/taiga-ui/commit/2420e4af92573a937c9a3d042d3d83a7c87a0f57))
- **kit:** `Block` fix alignment for custom line height
  ([#14218](https://github.com/taiga-family/taiga-ui/issues/14218))
  ([dbe21b8](https://github.com/taiga-family/taiga-ui/commit/dbe21b83184fd7d28497d895e2a5be346fe7ccc7))
- **kit:** `InputDate` hydration ([#14204](https://github.com/taiga-family/taiga-ui/issues/14204))
  ([d934f9b](https://github.com/taiga-family/taiga-ui/commit/d934f9b0255486060a4ffc3867b732dc2544fe80))
- **kit:** `InputDateTime` hydration ([#14206](https://github.com/taiga-family/taiga-ui/issues/14206))
  ([628b9b5](https://github.com/taiga-family/taiga-ui/commit/628b9b582d7675b81b4b9a65d3e53cf28241a601))
- **kit:** `InputMonth` hydration ([#14209](https://github.com/taiga-family/taiga-ui/issues/14209))
  ([1afdc7a](https://github.com/taiga-family/taiga-ui/commit/1afdc7afd0c8ab708e2f6a8fe7177912d2c99b9e))
- **kit:** `InputNumber` with `decimalMode=always` should not trim trailing zeroes on blur
  ([#14189](https://github.com/taiga-family/taiga-ui/issues/14189))
  ([c314d2c](https://github.com/taiga-family/taiga-ui/commit/c314d2cc0e6b27cd221df9e946917e2f462fbc34))
- **kit:** `InputPin` hydration ([#14193](https://github.com/taiga-family/taiga-ui/issues/14193))
  ([b490433](https://github.com/taiga-family/taiga-ui/commit/b490433d60dabfc6c7ceebe2271ebd4637ecf514))
- **kit:** `InputRange` throws
  `NG01350: ngModel cannot be used to register form controls with a parent formGroup directive`
  ([#14244](https://github.com/taiga-family/taiga-ui/issues/14244))
  ([2442313](https://github.com/taiga-family/taiga-ui/commit/24423131282f44cbcee6a49c5bde16815065fa5c))
- **kit:** `InputTime` hydration ([#14201](https://github.com/taiga-family/taiga-ui/issues/14201))
  ([e552305](https://github.com/taiga-family/taiga-ui/commit/e5523054355e6590e55de61701a8e3cf242707e7))
- **kit:** use CSS variable --tui-status-negative for tui-badge-notification background
  ([#14198](https://github.com/taiga-family/taiga-ui/issues/14198))
  ([1a3ee6a](https://github.com/taiga-family/taiga-ui/commit/1a3ee6a2704797664f1a88cc86dd2328c0750160))

### 🚀 Features

- **addon-commerce:** `ThumbnailCard` add font scaling ([#14203](https://github.com/taiga-family/taiga-ui/issues/14203))
  ([d8c8825](https://github.com/taiga-family/taiga-ui/commit/d8c8825e7308cdc22785fe6a4d7a2e8f5f107742))
- **addon-doc:** make API description visible on desktop
  ([#14243](https://github.com/taiga-family/taiga-ui/issues/14243))
  ([d3c9c5e](https://github.com/taiga-family/taiga-ui/commit/d3c9c5e82a4b37fbf9b9838e0abaefe91cfecfcd))
- **core:** `Cell` add stretch directive ([#14230](https://github.com/taiga-family/taiga-ui/issues/14230))
  ([e49051c](https://github.com/taiga-family/taiga-ui/commit/e49051c88b929ca72897fccf2f044df73005a921))
- **core:** `Error` improve a11y ([#14215](https://github.com/taiga-family/taiga-ui/issues/14215))
  ([6c00aef](https://github.com/taiga-family/taiga-ui/commit/6c00aef2178ad85882c9e8651bfcac844d5ec909))
- **kit:** `Chip` improve font scaling ([#14245](https://github.com/taiga-family/taiga-ui/issues/14245))
  ([90b2236](https://github.com/taiga-family/taiga-ui/commit/90b223632f6220091d094c74cf83f4868b51d3a6))
- **layout:** `CardMedium` add font scaling ([#14202](https://github.com/taiga-family/taiga-ui/issues/14202))
  ([c0c4a5d](https://github.com/taiga-family/taiga-ui/commit/c0c4a5d5bf9ebfeb5bd109da9b41e9ab9b8d9eac))
- **layout:** `Header` add wrapping mode ([#14229](https://github.com/taiga-family/taiga-ui/issues/14229))
  ([723db41](https://github.com/taiga-family/taiga-ui/commit/723db41ccff73a22177584264d324294f6471a88))

## [5.9.0](https://github.com/taiga-family/taiga-ui/compare/v5.8.0...v5.9.0) (2026-06-01)

### 🚀 Features

- **experimental:** `File` add new component ([#13613](https://github.com/taiga-family/taiga-ui/issues/13613))
  ([3573ec7](https://github.com/taiga-family/taiga-ui/commit/3573ec7321eb0131c48a65e8f9cd1ec2e9974fc6))
- **experimental:** `Popout` add configurable providers
  ([#13879](https://github.com/taiga-family/taiga-ui/issues/13879))
  ([#14170](https://github.com/taiga-family/taiga-ui/issues/14170))
  ([fa7f338](https://github.com/taiga-family/taiga-ui/commit/fa7f338d40e3e4d437b5b49e9e19ad258b3589af))
- **kit:** `Pincode` add component ([#14056](https://github.com/taiga-family/taiga-ui/issues/14056))
  ([5f069b5](https://github.com/taiga-family/taiga-ui/commit/5f069b52f1666ca1f2e89ffd5f4c8a904f431998))

### 🐞 Bug Fixes

- **cdk:** `ActiveZone` fix clicking disabled items ([#14164](https://github.com/taiga-family/taiga-ui/issues/14164))
  ([8eba901](https://github.com/taiga-family/taiga-ui/commit/8eba9011c56829fd03478422676b43fccf4dd4e7))
- **core:** `Cell` fix `Avatar` vertical margin and radius.
  ([#14159](https://github.com/taiga-family/taiga-ui/issues/14159))
  ([2b55438](https://github.com/taiga-family/taiga-ui/commit/2b5543803a1d3cd8c157cef958272b1f8e7ba2fd))
- **core:** `Cell` fix font according to specs ([#14165](https://github.com/taiga-family/taiga-ui/issues/14165))
  ([e48e459](https://github.com/taiga-family/taiga-ui/commit/e48e45930d4ec002c8812d79bf461d626ac5ea46))
- **core:** `Dropdown` fix pointer events during animation
  ([#14185](https://github.com/taiga-family/taiga-ui/issues/14185))
  ([5fcce21](https://github.com/taiga-family/taiga-ui/commit/5fcce213bf025276280248ad30e33a644692d458))
- **core:** `Textfield` fix change detection ([#14173](https://github.com/taiga-family/taiga-ui/issues/14173))
  ([20af36f](https://github.com/taiga-family/taiga-ui/commit/20af36f3a7af2fb4d1a848ab52ad9cdc33a0f29f))
- **kit:** `Connected` size ([#14186](https://github.com/taiga-family/taiga-ui/issues/14186))
  ([0cd6509](https://github.com/taiga-family/taiga-ui/commit/0cd6509f3a8299d1005a0b690e2cfebcc4052e08))

## [5.8.0](https://github.com/taiga-family/taiga-ui/compare/v5.7.0...v5.8.0) (2026-05-25)

### 🚀 Features

- **kit:** `Pin` add labeled mode ([#14152](https://github.com/taiga-family/taiga-ui/issues/14152))
  ([e0969f4](https://github.com/taiga-family/taiga-ui/commit/e0969f4365b835f9ce9705c0a95867941767a2d5))
- **kit:** `Select`, `SelectOption` remove stub from not selected option
  ([#13960](https://github.com/taiga-family/taiga-ui/issues/13960))
  ([#14147](https://github.com/taiga-family/taiga-ui/issues/14147))
  ([29abb72](https://github.com/taiga-family/taiga-ui/commit/29abb726dd7facbcedef9b9e64e96826d14e2d31))

### 🐞 Bug Fixes

- **core:** `Carousel` fix for zooms outside 100% ([#14145](https://github.com/taiga-family/taiga-ui/issues/14145))
  ([0581af3](https://github.com/taiga-family/taiga-ui/commit/0581af395c77877cb521c4b4f9e02c56dc86d9c9))
- **core:** `Notification` fix label overlapping close button on long text
  ([#14114](https://github.com/taiga-family/taiga-ui/issues/14114))
  ([#14137](https://github.com/taiga-family/taiga-ui/issues/14137))
  ([8feb493](https://github.com/taiga-family/taiga-ui/commit/8feb493ad09a12c6f9adcfd18a85fa2e5287e510))
- **kit:** `InputTime` incorrectly parses control value for `mode` without leading hours segment
  ([#14154](https://github.com/taiga-family/taiga-ui/issues/14154))
  ([765398f](https://github.com/taiga-family/taiga-ui/commit/765398f2ef7d4c57a2e7181e7f2a61579cc71681))
- **kit:** `Sensitive` fix mask-repeat ([#14149](https://github.com/taiga-family/taiga-ui/issues/14149))
  ([543bf95](https://github.com/taiga-family/taiga-ui/commit/543bf95bc501cbb174db88bf55b287f9bd2dbb7c))
- **kit:** `Textarea` fix font scaling ([#14155](https://github.com/taiga-family/taiga-ui/issues/14155))
  ([094480e](https://github.com/taiga-family/taiga-ui/commit/094480ea5597ee59972451807e5115ea1506f0bf))
- **kit:** apply overscroll-behavior only when there is an extra element inside the t-ghost
  ([#14142](https://github.com/taiga-family/taiga-ui/issues/14142))
  ([6a11e91](https://github.com/taiga-family/taiga-ui/commit/6a11e91aa875cd30007a456b225da5fd7434c96d))
- **kit:** improve example `Virtual scroll` for `ComboBox` to support paste of exact value
  ([#14148](https://github.com/taiga-family/taiga-ui/issues/14148))
  ([9ebd029](https://github.com/taiga-family/taiga-ui/commit/9ebd0292258890f7543be0d4bd516d995f845b7f))

## [5.7.0](https://github.com/taiga-family/taiga-ui/compare/v5.6.0...v5.7.0) (2026-05-18)

### 🐞 Bug Fixes

- change detection strategy to Default for modal and popups compon…
  ([#14098](https://github.com/taiga-family/taiga-ui/issues/14098))
  ([b9c4a25](https://github.com/taiga-family/taiga-ui/commit/b9c4a2570771ce2903c664129c6f890b5d1c5ba5))
- **core:** `TextfieldMulti` fix height growth in Firefox
  ([#14106](https://github.com/taiga-family/taiga-ui/issues/14106))
  ([46b360b](https://github.com/taiga-family/taiga-ui/commit/46b360be4b4e0ab2ebbbf55ebe58afc88b74611d))
- **kit:** `Block` fix icon size ([#14095](https://github.com/taiga-family/taiga-ui/issues/14095))
  ([aa2a7bc](https://github.com/taiga-family/taiga-ui/commit/aa2a7bc4b1abe93e085715f6be19ac81237310bc))
- **kit:** `InputFiles` fix mime type normalize ([#14119](https://github.com/taiga-family/taiga-ui/issues/14119))
  ([ab29e64](https://github.com/taiga-family/taiga-ui/commit/ab29e6477ce2e577d1d2944249c8e90a3ac0dd8e))
- **kit:** add missing empty metadata fields ([#14107](https://github.com/taiga-family/taiga-ui/issues/14107))
  ([6156b6e](https://github.com/taiga-family/taiga-ui/commit/6156b6ed7c822b1faeb22188ae833c4c107182e0))

### 🚀 Features

- **addon-commerce:** add new placeholder for expire field in `InputCardGroup`
  ([#14083](https://github.com/taiga-family/taiga-ui/issues/14083))
  ([a33170d](https://github.com/taiga-family/taiga-ui/commit/a33170dfb632cfca233c4e17592c45e8ff1eaeac))
- **core:** `ButtonX` add DI options ([#14101](https://github.com/taiga-family/taiga-ui/issues/14101))
  ([97d7337](https://github.com/taiga-family/taiga-ui/commit/97d73370f3fed34c429928850173c9a8b2315ce9))
- **kit:** support RTL for `tui-segmented` ([#14085](https://github.com/taiga-family/taiga-ui/issues/14085))
  ([a6f27ef](https://github.com/taiga-family/taiga-ui/commit/a6f27efee4c814fdb57ded73af00dd0fe799a756))

## [5.6.0](https://github.com/taiga-family/taiga-ui/compare/v5.5.0...v5.6.0) (2026-05-12)

### 🚀 Features

- **kit:** `InputDateMulti` add ability to use valueTransformer
  ([#14039](https://github.com/taiga-family/taiga-ui/issues/14039))
  ([5536ddd](https://github.com/taiga-family/taiga-ui/commit/5536dddc2e16d0aa4dafe3bfeaacc3101b0dc6e7))
- **kit:** remove empty labels with css ([#14000](https://github.com/taiga-family/taiga-ui/issues/14000))
  ([093c68b](https://github.com/taiga-family/taiga-ui/commit/093c68b3e95be80d40f275f8ea4893317bd80b88))

### 🐞 Bug Fixes

- **addon-charts:** fix hint type in line chart ([#13565](https://github.com/taiga-family/taiga-ui/issues/13565))
  ([187373b](https://github.com/taiga-family/taiga-ui/commit/187373bfaec4cf571d00a3fde60c1337552f85f7))
- **addon-mobile:** `Header` fix description font size according to specs
  ([#14048](https://github.com/taiga-family/taiga-ui/issues/14048))
  ([b492efa](https://github.com/taiga-family/taiga-ui/commit/b492efae74750e5776680d6478c97e21e16c0da7))
- **cdk:** use unique version key for leave animation ([#14050](https://github.com/taiga-family/taiga-ui/issues/14050))
  ([753671f](https://github.com/taiga-family/taiga-ui/commit/753671fe3219225ddf612dfdcd3e2382c71d9195))
- **core:** `Dialog` fix mobile fullscreen button size ([#14080](https://github.com/taiga-family/taiga-ui/issues/14080))
  ([ad18d2e](https://github.com/taiga-family/taiga-ui/commit/ad18d2eac51b3add7f8c16cf52f5b7c7f3049299))
- **core:** `Icons` fix mask for older browsers ([#14086](https://github.com/taiga-family/taiga-ui/issues/14086))
  ([6f520f1](https://github.com/taiga-family/taiga-ui/commit/6f520f16f08558a1f35ebdcec004e61045a75e11))
- **core:** `ModalService` destroying in zoneless with AngularAnimation engine
  ([#14065](https://github.com/taiga-family/taiga-ui/issues/14065))
  ([5aeb842](https://github.com/taiga-family/taiga-ui/commit/5aeb84227b84ce35787eb9293f1c38161c6a3409))
- **core:** correctly detect top root in fullscreen mode
  ([#14043](https://github.com/taiga-family/taiga-ui/issues/14043))
  ([e848761](https://github.com/taiga-family/taiga-ui/commit/e848761ae38b848470d7c910ab1de3045a0860cc))
- **kit:** `Skeleton` bump style specificity to accommodate `Textfield`
  ([#14082](https://github.com/taiga-family/taiga-ui/issues/14082))
  ([5de15bc](https://github.com/taiga-family/taiga-ui/commit/5de15bcaba6ef79da2d20494cc00ee281dedc73c))
- **kit:** `tuiComment` fix arrow color overlapping ([#13099](https://github.com/taiga-family/taiga-ui/issues/13099))
  ([#14064](https://github.com/taiga-family/taiga-ui/issues/14064))
  ([d14ae7a](https://github.com/taiga-family/taiga-ui/commit/d14ae7a5ff0c90d921d057bbc5a46e0272618fc8))
- **layout:** fix mobile styles for block-details ([#14069](https://github.com/taiga-family/taiga-ui/issues/14069))
  ([6fe1b34](https://github.com/taiga-family/taiga-ui/commit/6fe1b3479e9337dac59a1d0b173b7e0f4b87d1e9))
- **schematics:** add migration for `TuiTextfieldDropdownDirective`
  ([#14036](https://github.com/taiga-family/taiga-ui/issues/14036))
  ([e09ad91](https://github.com/taiga-family/taiga-ui/commit/e09ad91a7e31a86c9d7ccc996fa625db085c2aed))

## [5.5.0](https://github.com/taiga-family/taiga-ui/compare/v5.4.0...v5.5.0) (2026-05-04)

### 🚀 Features

- **cdk:** `tuiSum` supports `bigint` ([#13982](https://github.com/taiga-family/taiga-ui/issues/13982))
  ([bc50cf1](https://github.com/taiga-family/taiga-ui/commit/bc50cf1ef4ff98de3327b711bdd1ed90f657f33b))
- **kit:** support disabled state for `tui-segmented` ([#13756](https://github.com/taiga-family/taiga-ui/issues/13756))
  ([224f9c7](https://github.com/taiga-family/taiga-ui/commit/224f9c7413de09030f92dcacb0264cada05b0ab0))
- **layout:** add appearance to default options ([#14003](https://github.com/taiga-family/taiga-ui/issues/14003))
  ([fb8c19b](https://github.com/taiga-family/taiga-ui/commit/fb8c19bfd939aa27ef82e9cd56693bb6594f961d))

### 🐞 Bug Fixes

- **core:** `Icons` minimize specificity ([#13997](https://github.com/taiga-family/taiga-ui/issues/13997))
  ([3f4d116](https://github.com/taiga-family/taiga-ui/commit/3f4d11615788a88cc2480db5ba0bf95991d0236b))
- **core:** `Textfield` fix icons scaling ([#14001](https://github.com/taiga-family/taiga-ui/issues/14001))
  ([8018c34](https://github.com/taiga-family/taiga-ui/commit/8018c340326bd30a0430470b8bad16af6c8f3c27))
- **kit:** use background-color instead of background ([#14022](https://github.com/taiga-family/taiga-ui/issues/14022))
  ([9ca1c27](https://github.com/taiga-family/taiga-ui/commit/9ca1c27c9372d5fece5d0d652a1d91fcd2ea1d8c))
- **layout:** `CardLarge` fix nested cells selector ([#14006](https://github.com/taiga-family/taiga-ui/issues/14006))
  ([331df9b](https://github.com/taiga-family/taiga-ui/commit/331df9b8a3de2bc401e92763fd1e62a75769e34d))
- **schematics:** migrate `[disabled]`/`[readOnly]` from legacy controls to inner inputs
  ([#14002](https://github.com/taiga-family/taiga-ui/issues/14002))
  ([ea540d6](https://github.com/taiga-family/taiga-ui/commit/ea540d6e13615956892573d529c33604f9cad5e8))
- **schematics:** migration for `FilterByInput` supports signal-based arguments
  ([#13965](https://github.com/taiga-family/taiga-ui/issues/13965))
  ([406c7ad](https://github.com/taiga-family/taiga-ui/commit/406c7adefa2587de694f6d1aafb03046f6009569))
- **schematics:** migration for legacy `InputPassword` duplicates attribute `type="password"`
  ([#13998](https://github.com/taiga-family/taiga-ui/issues/13998))
  ([217eb00](https://github.com/taiga-family/taiga-ui/commit/217eb001227872e8c11c95ab5ac8ff490beebea6))
- **schematics:** migration for legacy `InputPassword` fails to handle `tuiHintContent`
  ([#14012](https://github.com/taiga-family/taiga-ui/issues/14012))
  ([5480eaa](https://github.com/taiga-family/taiga-ui/commit/5480eaa1527733b1c4f5a2c2b95ed80004b14fa1))
- **schematics:** migration leaves excessive comment `"class/style" is an unrecognized attribute`
  ([#13964](https://github.com/taiga-family/taiga-ui/issues/13964))
  ([7f10efe](https://github.com/taiga-family/taiga-ui/commit/7f10efeca2aee9c2d6262a257dac55ce11beb51a))
- **schematics:** preserve label content when migrating legacy control with inner `<input>`
  ([#14008](https://github.com/taiga-family/taiga-ui/issues/14008))
  ([e77e2ae](https://github.com/taiga-family/taiga-ui/commit/e77e2aed92898b2810f5164c8e1650c5738e8a5a))

## [5.4.0](https://github.com/taiga-family/taiga-ui/compare/v5.3.0...v5.4.0) (2026-04-28)

### 🐞 Bug Fixes

- **addon-doc:** use fallback to `heading` when `id` is not defined
  ([#13968](https://github.com/taiga-family/taiga-ui/issues/13968))
  ([7f9536c](https://github.com/taiga-family/taiga-ui/commit/7f9536c686316a8a48ef338f09573a4e1ad553be))
- **cdk:** `ng-add` add styles package for pnpm ([#13958](https://github.com/taiga-family/taiga-ui/issues/13958))
  ([17a2d96](https://github.com/taiga-family/taiga-ui/commit/17a2d96f98aa9f80a2eddfee487640204a355ce1))
- **cdk:** missed imports during `tui-input[tuiHintContent]` migration for inline templates
  ([#13963](https://github.com/taiga-family/taiga-ui/issues/13963))
  ([6057bad](https://github.com/taiga-family/taiga-ui/commit/6057badfbf21b33e98efc38db3755a9ae07507b3))
- **core:** `tuiPresent` fix dummy animation ([#13938](https://github.com/taiga-family/taiga-ui/issues/13938))
  ([9c8ba13](https://github.com/taiga-family/taiga-ui/commit/9c8ba13c07942389a1bf3c9c2b27b7921671cf1f))
- **core:** expose dropdown hover state via public getter
  ([#13815](https://github.com/taiga-family/taiga-ui/issues/13815))
  ([792730d](https://github.com/taiga-family/taiga-ui/commit/792730da8127cf2a1d11b8a6273604164387fedc))
- **kit:** `Toast` fix positioning on mobile ([#13936](https://github.com/taiga-family/taiga-ui/issues/13936))
  ([0bfb447](https://github.com/taiga-family/taiga-ui/commit/0bfb44753b9fb2f67af3860b56bff0676f0842d8))
- **layout:** fix textfield multi inside `CardLarge` ([#13979](https://github.com/taiga-family/taiga-ui/issues/13979))
  ([3d05842](https://github.com/taiga-family/taiga-ui/commit/3d058427abc69e0663739728ef605fd036203002))
- **schematics:** drop `@taiga-ui/tsconfig/ng-dev-mode` migration dependency
  ([#13977](https://github.com/taiga-family/taiga-ui/issues/13977))
  ([bccd09f](https://github.com/taiga-family/taiga-ui/commit/bccd09f7e2a28d72ebce26c6b679d9fcc5e1c89b))
- **schematics:** invalid migration for `[tuiCardLarge][tuiSurface="elevated"]`
  ([#13932](https://github.com/taiga-family/taiga-ui/issues/13932))
  ([8d0e4af](https://github.com/taiga-family/taiga-ui/commit/8d0e4af1718bc6d5f6e2ab45741fc23edc06a5ff))
- **schematics:** missed import `TuiIcon` during migration of `tuiTextfieldCustomContent`
  ([#13951](https://github.com/taiga-family/taiga-ui/issues/13951))
  ([59f7f59](https://github.com/taiga-family/taiga-ui/commit/59f7f59ad1839dcafe9c4f3b664b026008497872))
- **styles:** revert fonts ([#13916](https://github.com/taiga-family/taiga-ui/issues/13916))
  ([b03c8cd](https://github.com/taiga-family/taiga-ui/commit/b03c8cdc5b6a9e6a9749cb9de464b94b7bb6ffca))

### 🚀 Features

- **addon-commerce:** add sign parameter to tuiAmount ([#13744](https://github.com/taiga-family/taiga-ui/issues/13744))
  ([794c0cd](https://github.com/taiga-family/taiga-ui/commit/794c0cdabca3452e3c747539ad573d3088f58c9f))
- **addon-doc:** resize icon should be configurable ([#13967](https://github.com/taiga-family/taiga-ui/issues/13967))
  ([5bc122f](https://github.com/taiga-family/taiga-ui/commit/5bc122fdaceb5c7208216ec12b363fceecd5ad0d))
- **addon-doc:** unwrap default module for component outlet
  ([#13957](https://github.com/taiga-family/taiga-ui/issues/13957))
  ([c2165ee](https://github.com/taiga-family/taiga-ui/commit/c2165eef030c1827837eaca911294f0ee49dae8a))

## [5.3.0](https://github.com/taiga-family/taiga-ui/compare/v5.2.0...v5.3.0) (2026-04-21)

### 🚀 Features

- **styles:** change weight fonts ([#13871](https://github.com/taiga-family/taiga-ui/issues/13871))
  ([9673e73](https://github.com/taiga-family/taiga-ui/commit/9673e73b7810e494032e963d6fad9bbe655aebbc))

### 🐞 Bug Fixes

- **addon-doc:** `DocCode` displays raw content as a fallback during SSR
  ([#13797](https://github.com/taiga-family/taiga-ui/issues/13797))
  ([f7f0471](https://github.com/taiga-family/taiga-ui/commit/f7f047133cec1da3b11b015db632b2eb5fd8c32c))
- **addon-table:** `Table` does not display cell with default plain template
  ([#13888](https://github.com/taiga-family/taiga-ui/issues/13888))
  ([2850155](https://github.com/taiga-family/taiga-ui/commit/2850155360ff9f33f05b5752143fbf14565a7ad5))
- **core:** `IconButton` fix displaying font icons ([#13833](https://github.com/taiga-family/taiga-ui/issues/13833))
  ([ff72eb0](https://github.com/taiga-family/taiga-ui/commit/ff72eb08f76fcadc110bde024f8f3e8abc936608))
- **core:** `SelectLike` fails to clear value on Backspace/Delete if caret is at the beginning/end
  ([#13873](https://github.com/taiga-family/taiga-ui/issues/13873))
  ([2d922d7](https://github.com/taiga-family/taiga-ui/commit/2d922d7d274ba4b820511c4e5d2fa643f9de40ed))
- **core:** fix textfield-multi with label and chip ([#13884](https://github.com/taiga-family/taiga-ui/issues/13884))
  ([0d083ce](https://github.com/taiga-family/taiga-ui/commit/0d083cebe2bf2364bac8fe257147dc283b921041))
- **kit:** `InputNumber` is incompatible with postfix containing digits
  ([#13631](https://github.com/taiga-family/taiga-ui/issues/13631))
  ([8c1260f](https://github.com/taiga-family/taiga-ui/commit/8c1260f055448acc617935d2e34d58d0c3db24d9))
- **kit:** failed to execute setSelectionRange on HTMLInputElement
  ([#13878](https://github.com/taiga-family/taiga-ui/issues/13878))
  ([0c869ac](https://github.com/taiga-family/taiga-ui/commit/0c869acd9cdbbdb74fce4062869820b74a2862bb))
- **layout:** reset vertical margin on `tuiList` ([#13882](https://github.com/taiga-family/taiga-ui/issues/13882))
  ([c88cf43](https://github.com/taiga-family/taiga-ui/commit/c88cf435055f68aef7d1541520eff5602f8bc96d))
- **schematics:** incomplete migration for `tui-doc-documentation` => `table[tuiDocAPI]`
  ([#13897](https://github.com/taiga-family/taiga-ui/issues/13897))
  ([57e32f9](https://github.com/taiga-family/taiga-ui/commit/57e32f9f3012bd4aaab5bc8baa932dc9c838eb0a))
- **schematics:** invalid migration for `tuiTextfieldCustomContent`
  ([#13899](https://github.com/taiga-family/taiga-ui/issues/13899))
  ([66fe57b](https://github.com/taiga-family/taiga-ui/commit/66fe57bf72df492decdbf9b546c9706670570c55))

## [5.2.0](https://github.com/taiga-family/taiga-ui/compare/v5.1.0...v5.2.0) (2026-04-13)

### 🚀 Features

- **core:** add factory provider for tuiValidationErrorsProvider
  ([#13606](https://github.com/taiga-family/taiga-ui/issues/13606))
  ([eb7c152](https://github.com/taiga-family/taiga-ui/commit/eb7c1525fe5c9ca76340fabbf04593d705214928))
- **kit:** `InputNumber` supports `[tuiNumberFormat]="{negativePattern: 'minusFirst'}"`
  ([#13673](https://github.com/taiga-family/taiga-ui/issues/13673))
  ([09b77d3](https://github.com/taiga-family/taiga-ui/commit/09b77d30e85b9297660681a9f0ccadb4bf068544))

### 🐞 Bug Fixes

- **addon-doc:** `DocExample` has hydration problems ([#13736](https://github.com/taiga-family/taiga-ui/issues/13736))
  ([cfa05ad](https://github.com/taiga-family/taiga-ui/commit/cfa05ad1042dcb18a5b0679e80b2c1bcfa616553))
- **addon-table:** `TableTr` has hydration problems ([#13791](https://github.com/taiga-family/taiga-ui/issues/13791))
  ([e16f116](https://github.com/taiga-family/taiga-ui/commit/e16f116d476d861120395139ebd4c4a9e31fe3b3))
- **cdk:** `FontSize` fix on Android WebView ([#13806](https://github.com/taiga-family/taiga-ui/issues/13806))
  ([ec81d96](https://github.com/taiga-family/taiga-ui/commit/ec81d966c001ac111b7c616180ed75fa60ade1c9))
- **cdk:** `Truncate` fix styles ([#13848](https://github.com/taiga-family/taiga-ui/issues/13848))
  ([046e957](https://github.com/taiga-family/taiga-ui/commit/046e9571217bca97dc4ab2ceb6dbd850e91cc0b9))
- **core:** `Carousel` fix selection drag ([#13781](https://github.com/taiga-family/taiga-ui/issues/13781))
  ([4585382](https://github.com/taiga-family/taiga-ui/commit/4585382e48f8c586a593e17355c265240da8dc83))
- **core:** fix animating label in textfield multi caused chrome to crash
  ([#13808](https://github.com/taiga-family/taiga-ui/issues/13808))
  ([84bf47f](https://github.com/taiga-family/taiga-ui/commit/84bf47f81847a7bd45ec9751bb0148e40116911c))
- **kit:** `checkFormat` fix equality file type ([#13783](https://github.com/taiga-family/taiga-ui/issues/13783))
  ([f57f5c0](https://github.com/taiga-family/taiga-ui/commit/f57f5c03a4eef371b2b22d9970c75614d6f8571b))
- **kit:** fix native color picker in input-color ([#13814](https://github.com/taiga-family/taiga-ui/issues/13814))
  ([dbb8d1e](https://github.com/taiga-family/taiga-ui/commit/dbb8d1ed1d54d72232054d088af8503334f281be))
- **layout:** fix line heights in some components ([#13813](https://github.com/taiga-family/taiga-ui/issues/13813))
  ([aa72801](https://github.com/taiga-family/taiga-ui/commit/aa72801f8fc15f38d798cb5b6d021895a5b5baec))
- **legacy:** missed deprecated global styles ([#13772](https://github.com/taiga-family/taiga-ui/issues/13772))
  ([7ebc9ba](https://github.com/taiga-family/taiga-ui/commit/7ebc9bad272a530dcd6fd7eca3ce7dcf01608afb))
- **styles:** fix h1 font-size/line-height ([#13790](https://github.com/taiga-family/taiga-ui/issues/13790))
  ([8c964a2](https://github.com/taiga-family/taiga-ui/commit/8c964a265cc7752d89384480c15f8529b350a2dc))

## [5.1.0](https://github.com/taiga-family/taiga-ui/compare/v5.0.0...v5.1.0) (2026-04-06)

### 🚀 Features

- **cdk:** `WindowSize` add signal util ([#13731](https://github.com/taiga-family/taiga-ui/issues/13731))
  ([43ec25a](https://github.com/taiga-family/taiga-ui/commit/43ec25acc396ee2776de8931aae04e23f83c05e8))
- **layout:** `Header` add `Description` block ([#13730](https://github.com/taiga-family/taiga-ui/issues/13730))
  ([ff662e3](https://github.com/taiga-family/taiga-ui/commit/ff662e3153cc9adf57b69cf7a5c78639057389a8))

### 🐞 Bug Fixes

- **cdk:** fix loader migration ([#13711](https://github.com/taiga-family/taiga-ui/issues/13711))
  ([86852c9](https://github.com/taiga-family/taiga-ui/commit/86852c9a9499b1529ebba4f790d0871626778aa8))
- **core:** portals is incompatible with client hydration
  ([#13733](https://github.com/taiga-family/taiga-ui/issues/13733))
  ([fab72bb](https://github.com/taiga-family/taiga-ui/commit/fab72bb52627c848e87cb4be2bbc1b95db3bc5d6))
- **core:** remove `overflow` in `[tuiTitle]` ([#13716](https://github.com/taiga-family/taiga-ui/issues/13716))
  ([cd88b6c](https://github.com/taiga-family/taiga-ui/commit/cd88b6c88a94dca7262c18de246049eff7c56eb2))
- **kit:** `InputFiles` fix touched state ([#13745](https://github.com/taiga-family/taiga-ui/issues/13745))
  ([0889324](https://github.com/taiga-family/taiga-ui/commit/08893247c12d13488789f120a5836476ae45ed34))
- **kit:** `InputNumber` fix hydration ([#13743](https://github.com/taiga-family/taiga-ui/issues/13743))
  ([730c4ff](https://github.com/taiga-family/taiga-ui/commit/730c4ffe6901a29b71ac794854605ea54b9207e0))
- **layout:** `Navigation` fix styles for transparency ([#13749](https://github.com/taiga-family/taiga-ui/issues/13749))
  ([8d92409](https://github.com/taiga-family/taiga-ui/commit/8d92409ebcb1bd5dd70e3e9c6cdfcba125f879cc))

## [5.0.0](https://github.com/taiga-family/taiga-ui/compare/v4.52.0...v5.0.0) (2026-04-01)

### ⚠ BREAKING CHANGES

- new minimal browser support (#13041)
  ([27c6df8](https://github.com/taiga-family/taiga-ui/commit/27c6df80e8248fe13dee70bc6701675329912a4b))
- bump minimum required Maskito version (v3+ => v4+) (#12239)
  ([4aaefdc](https://github.com/taiga-family/taiga-ui/commit/4aaefdceea1e4b7a3f682c732310a0c6548eb58c))
- rearrange some secondary entry points (#12628)
  ([147cda8](https://github.com/taiga-family/taiga-ui/commit/147cda809ef1ca3344aa85f7918e77d0303f1fca))
- drop Angular animations (#12688)
  ([d8d716a](https://github.com/taiga-family/taiga-ui/commit/d8d716a34f69b14162ba7c301669c777e4a44167))
- rename some CSS variables (#13251)
  ([7dcdee7](https://github.com/taiga-family/taiga-ui/commit/7dcdee7eb4b8b2b8830aac49608c9d418b286963))
- use logical 'start'/'end' instead of 'left'/'right' (#12856)
  ([7d2dbac](https://github.com/taiga-family/taiga-ui/commit/7d2dbac8a0f913d11a52decefe87a318eebf50cd))
- **cdk:** drop utils and tokens in favor of @ng-web-apis/platform (#12905)
  ([41dfaca](https://github.com/taiga-family/taiga-ui/commit/41dfacacf609357b99f86f6198ea08b21aaedbff))
- **cdk:** drop all unused features (#12606)
  ([48056ab](https://github.com/taiga-family/taiga-ui/commit/48056ab166c2f9868d1416b8cc0e904c9118157d))
- **cdk:** `RepeatTimes` drop directive and pipe (#12600)
  ([ede8f14](https://github.com/taiga-family/taiga-ui/commit/ede8f14d1df927ddf25dd8dacded2b27ffd5e709))
- **cdk:** `Pure` deprecate and move to legacy (#12864)
  ([3aacfff](https://github.com/taiga-family/taiga-ui/commit/3aacfff36a94015396bda2b0ed9eecb9264f91af))
- **core:** `DropdownOpen` add selector alias (#12625)
  ([b34e23c](https://github.com/taiga-family/taiga-ui/commit/b34e23c3c533bd042ace76d1d862097cf1451538))
- **core:** `Button` make end icon same size as start except for `Chevron` (#12776)
  ([4c61a73](https://github.com/taiga-family/taiga-ui/commit/4c61a734a21d53077eacf164df602d7ff2bd5834))
- **core:** `Appearance` drop glass (#13575)
  ([347454e](https://github.com/taiga-family/taiga-ui/commit/347454e88d1a573fe57b843117b85bbd2e69578e))
- **core:** `Link` restyle according to the specs, drop `[pseudo]` input (#12691)
  ([e53e79e](https://github.com/taiga-family/taiga-ui/commit/e53e79e756f91682ab9fc62bb482a12a513337be))
- **core:** `Calendar` move `TUI_DAY_TYPE_HANDLER`/`TUI_FIRST_DAY_OF_WEEK` into options (#12676)
  ([00d8cc4](https://github.com/taiga-family/taiga-ui/commit/00d8cc4e0372d79bd9157c335e0b408e2761c88f))
- **core:** `Point` normalize to mean `[x,y]` (#12692)
  ([abf3e8c](https://github.com/taiga-family/taiga-ui/commit/abf3e8c08137961dfa4ef7eb32b0dd9b5d1ac23c))
- **core:** `CalendarSheet` remove deprecated `[single]` input (#13536)
  ([c43e302](https://github.com/taiga-family/taiga-ui/commit/c43e3021c9ec93c59b0eaff8cbe2902d72b7e975))
- **core:** `FilterByInput` pipe add configurable behavior on exact item match (#13423)
  ([477d537](https://github.com/taiga-family/taiga-ui/commit/477d53794d264f0b79a96c8a145b256b56527673))
- **core:** `Textfield` drop icon by size distinction (#13184)
  ([3420efb](https://github.com/taiga-family/taiga-ui/commit/3420efb3811947c9149ce43157613b698f2b8a9f))
- **core:** `Popups` use single portal container for **dropdowns**, **alerts**, **hints** and **modals** (#12195)
  ([0574645](https://github.com/taiga-family/taiga-ui/commit/057464561bae50279d5a2eb81f61ad2eb3f6d22d))
- **core:** `Alert` rename to `Notification` (#12501)
  ([cc93bb5](https://github.com/taiga-family/taiga-ui/commit/cc93bb57686560401888106d6567a3b8e794ae3b))
- **core:** `Error` automatically show control errors, drop `FieldError` pipe (#12041)
  ([77f8926](https://github.com/taiga-family/taiga-ui/commit/77f8926e709fb4f9c409a6c38cec424db82ad3ef))
- **core:** `Icon` move icon from `::after` to `::before` (#11884)
  ([f729878](https://github.com/taiga-family/taiga-ui/commit/f7298783ffc69ef90434e68e96fc1e5e9f5a8580))
- **core:** `Icons` load relative to the base href (#12432)
  ([82ae6ac](https://github.com/taiga-family/taiga-ui/commit/82ae6ac6559f419c2753a33072883449dbe01f63))
- **core:** `FormatNumber` pipe refactor to signal (#12441)
  ([a49d2bf](https://github.com/taiga-family/taiga-ui/commit/a49d2bf81a77cbabcde5cf5ac64d192f01cfca27))
- **core:** add `TUI_BREAKPOINT` token, drop `TuiBreakpointService` service (#12642)
  ([288a8d3](https://github.com/taiga-family/taiga-ui/commit/288a8d3f383ebcc16e5517de90079710cb2e135f))
- **core:** `Loader` rename `[showLoader]` input to `[loading]` (#12215)
  ([b4afe74](https://github.com/taiga-family/taiga-ui/commit/b4afe7471d716cf2752e0ffc5320bbeeb147293b))
- **core:** `TUI_NUMBER_FORMAT` refactor to signals (#12397)
  ([e10379c](https://github.com/taiga-family/taiga-ui/commit/e10379c837d0894601a472867f8b525864ab0788))
- **core:** `TUI_DATE_FORMAT` refactor to signals (#12373)
  ([9806e91](https://github.com/taiga-family/taiga-ui/commit/9806e912e30ca7a6cde7e082b4b9cc0db907e6c3))
- **kit:** `Slider` remove options in favor of CSS (#12965)
  ([322fcc1](https://github.com/taiga-family/taiga-ui/commit/322fcc16a425e034d9c56b4b8d6c58af2d973d4b))
- **kit:** `Slider` supports custom thumb radius customization (drop `[size]` & `--tui-thickness`) (#12739)
  ([dbff077](https://github.com/taiga-family/taiga-ui/commit/dbff0777f4458ce742afda8b5fd0ab63f5713ab9))
- **kit:** `Badge` drop tag selector in favor of attribute (#12895)
  ([d0b2607](https://github.com/taiga-family/taiga-ui/commit/d0b26079c7e1a5a7d050f72be1527d9c9e439b6f))
- **kit:** `Chip` drop tag selector in favor of attribute (#12898)
  ([90134f9](https://github.com/taiga-family/taiga-ui/commit/90134f9d28df8344d937c4f8017afd5daa797c1f))
- **kit:** `Avatar` drop tag selector in favor of attribute (#11920)
  ([698642f](https://github.com/taiga-family/taiga-ui/commit/698642f33aa8ace5b083b157fb001360b97e4fe0))
- **kit:** `Avatar` drop images in favor of nested `img` tag, drop `FallbackSrc` pipe (#11931)
  ([d07dd21](https://github.com/taiga-family/taiga-ui/commit/d07dd211c311ecde55b7742b0656ee5be001247e))
- **kit:** `Tabs`, `TabsWithMore`, `Stepper` remove redundant selectors (#12899)
  ([ef869ca](https://github.com/taiga-family/taiga-ui/commit/ef869ca0e6a580bd0fc5e7f568150124fa38242e))
- **kit:** move `Checkbox`, `Radio` and `Slider` to Core (#13221)
  ([7057bff](https://github.com/taiga-family/taiga-ui/commit/7057bff8dc909dc612bfbb21dd00e4ecafafeeed))
- **kit:** `InputNumber` add `BigInt` support (#12785)
  ([40f40e1](https://github.com/taiga-family/taiga-ui/commit/40f40e1438cc7771acb24da0da5b119b2e731ec9))
- **kit:** `Range` uses logical values for internal output `(activeThumbChange)` (#12125)
  ([821ecf6](https://github.com/taiga-family/taiga-ui/commit/821ecf6eb0b7839ffa0f25034f88d46389413f2a))
- **kit:** `InputPhoneInternational` graduate from experimental (#12147)
  ([97ccdb2](https://github.com/taiga-family/taiga-ui/commit/97ccdb24cabdc4ab4c627f869819d4c6dc0651b4))
- **kit:** `Accordion` and `Expand` graduate from experimental (#12115)
  ([7b16f44](https://github.com/taiga-family/taiga-ui/commit/7b16f44cb1d59703bd4cfa89b29625dc32809393))
- **kit:** `InputRange` uses new approach to implement negative values without the minus sign (#12796)
  ([1afa408](https://github.com/taiga-family/taiga-ui/commit/1afa408c3d237bbf0045c8e58926b97b5b0f9869))
- **kit:** `TUI_CALENDAR_DATE_STREAM` move to addon-mobile (#12790)
  ([1f47f12](https://github.com/taiga-family/taiga-ui/commit/1f47f12b5b052de7f4babd3516a1c8fa1a02aab9))
- **kit:** `FloatingContainer`, `ElasticContainer`, `Slides` move to layout (#12708)
  ([9b62bf7](https://github.com/taiga-family/taiga-ui/commit/9b62bf7b99186bd9d768958ef5ea770a45a69197))
- **kit:** drop the `s` size from `Pagination` in favor of `Pager` (#12602)
  ([cf98683](https://github.com/taiga-family/taiga-ui/commit/cf98683abd733a3f2c414d13db7341943eab9ece))
- **kit:** drop `ImgLazyLoading` (#12648)
  ([ca43bcb](https://github.com/taiga-family/taiga-ui/commit/ca43bcb62cec658dd03e123881a0b6695dcbf1d7))
- **kit:** drop `FormatDate` service and pipe in favor of angular `DatePipe` (#12607)
  ([6664575](https://github.com/taiga-family/taiga-ui/commit/6664575b38190aed30728ad2afaea8e12b4c8d9f))
- **i18n:** refactor to signals (#12271)
  ([f7d2773](https://github.com/taiga-family/taiga-ui/commit/f7d2773e735db4a454bccf48acc8c1d0c91babcb))
- **i18n:** use uppercase for date fillers (#13392)
  ([9d62e6f](https://github.com/taiga-family/taiga-ui/commit/9d62e6f94c45e93ec41975b3ce0b3d315da9731f))
- **i18n:** rename `TUI_JAPAN_LANGUAGE` => `TUI_JAPANESE_LANGUAGE` (#13334)
  ([e38696b](https://github.com/taiga-family/taiga-ui/commit/e38696b41785b80885b35341203937bc2432725a))
- **i18n:** delete invalid time mode `MM.SS.MSS` (#13333)
  ([be13112](https://github.com/taiga-family/taiga-ui/commit/be131128206e744f9126a541767c77f416802e6c))
- **addon-doc:** change design, add icons for sections (#12985)
  ([eb8b52f](https://github.com/taiga-family/taiga-ui/commit/eb8b52fe0af220e3750763bf9cfe1cf68a53ea8f))
- **addon-doc:** drop RTL and theme switch, move it to demo (#13675)
  ([a739e04](https://github.com/taiga-family/taiga-ui/commit/a739e0478e54a52a65aed5a15636c2e201b43738))
- **addon-charts:** `Axes` make the height of labels dynamic, include the main axis in lines count (#12844)
  ([298d519](https://github.com/taiga-family/taiga-ui/commit/298d5198f69cc47bcf96979249b2071a88ee41ec))
- **addon-commerce:** `Amount`, `Decimal` pipes refactor to signal (#12594)
  ([6308a08](https://github.com/taiga-family/taiga-ui/commit/6308a0810b580dfb8fe76ffad85074b1ce25d1cd))
- **addon-commerce:** `InputCard` drop options and `[icon]` input (#11940)
  ([6c67ccf](https://github.com/taiga-family/taiga-ui/commit/6c67ccfa3bb09c684b71fcd403e2a2b5fa3ca914))
- **addon-commerce:** `ThumbnailCard` drop `[monoHandler]` in favor of `@img.` prefix (#11919)
  ([432e963](https://github.com/taiga-family/taiga-ui/commit/432e963d2b9c9979df6e3df9a7b0eb7eef5d7cbe))
- **addon-mobile:** `DropdownSheet` move into a separate directive (#12214)
  ([24efa35](https://github.com/taiga-family/taiga-ui/commit/24efa35376de60c36e18247ec043a8fc9353be5b))
- **layout:** `Header` update size naming (#12812)
  ([1146e5f](https://github.com/taiga-family/taiga-ui/commit/1146e5f1bdde46cb03284e4337257b38bba859db))
- **layout:** move `Cell` to core, add appearance to `Card`, drop it from `Surface` (#12116)
  ([1ea42f6](https://github.com/taiga-family/taiga-ui/commit/1ea42f6fe13357058ea538ab54df4f711ef90d32))
- **legacy:** remove all previous legacy (#12611)
  ([10c4edc](https://github.com/taiga-family/taiga-ui/commit/10c4edc4fdec77689098764b0be6a6f2b22203fe))
- **legacy:** `@taiga-ui/styles` move deprecated styles to legacy (#12878)
  ([f7c41e6](https://github.com/taiga-family/taiga-ui/commit/f7c41e637d9eb485d2ef6ad00ae795baca3ca51a))

### 🚀 Features

- improve accessibility and RTL support
- add version encapsulation for all non-encapsulated styles (#13603)
  ([1dc63e4](https://github.com/taiga-family/taiga-ui/commit/1dc63e43aa0ad136e519c96a25ae0e90c48db923))
- move all shared styles to `@taiga-ui/styles` (#13189)
  ([7dd6a2d](https://github.com/taiga-family/taiga-ui/commit/7dd6a2d34bd01e11b8dcf6710e596dbc0abc8fd9))
- bump lucide-static pack to v1.7.0 (#13620)
  ([da47b2c](https://github.com/taiga-family/taiga-ui/commit/da47b2c69801a5159ae182281b43f2d71e69fa00))
- **cdk:** `FontSizeWatcher` support `env(preferred-text-scale)` (#13205)
  ([379aa0f](https://github.com/taiga-family/taiga-ui/commit/379aa0fa2b9d62ceefed53dc91cddc4f31468c84))
- **cdk:** `Portal` add new service (#12187)
  ([d74d4a7](https://github.com/taiga-family/taiga-ui/commit/d74d4a7e7b49fa6e89f7f0c179b520c73e72eae4))
- **cdk:** `SetSignal` add new util helper (#11914)
  ([160c125](https://github.com/taiga-family/taiga-ui/commit/160c125bbf93174c06daef858c6c67821db663b5))
- **core:** `provideTaiga` add helper (#12032)
  ([cfbced0](https://github.com/taiga-family/taiga-ui/commit/cfbced05e61f8d99a2e67745a05666e3d767658c))
- **core:** `Icon` allow setting thickness (#11624)
  ([6988082](https://github.com/taiga-family/taiga-ui/commit/69880824222d05a04c2c48748c3b97d195c2b8b0))
- **core:** `Textfield` add multiline label (#13546)
  ([8401828](https://github.com/taiga-family/taiga-ui/commit/8401828e1434d06e6559896c7a72612a4203d7a3))
- **core:** `Textfield` grow in height if font scaling used with label (#13383)
  ([1d0f0be](https://github.com/taiga-family/taiga-ui/commit/1d0f0beee75954e436191d01f514903932850861))
- **core:** `Textfield` use `Cell` in template (#13155)
  ([5ec6a23](https://github.com/taiga-family/taiga-ui/commit/5ec6a23676eeac245c23ed3d4adbfa3634903d60))
- **core:** `Carousel` add new component, deprecate old one (#13566)
  ([156cf91](https://github.com/taiga-family/taiga-ui/commit/156cf91a0236127d3a4c13cc469e7d46238a7154))
- **core:** bump small font to 14px (#13160)
  ([8b0b9ac](https://github.com/taiga-family/taiga-ui/commit/8b0b9ac68ca16a1e602f9b40ff31698e151699b1))
- **core:** `Icons` scale to 125% when font scaling is more than 10px (#12782)
  ([05275b1](https://github.com/taiga-family/taiga-ui/commit/05275b18bd105ca86813219509eb04370345179c))
- **core:** `Alert` make position configurable (#12209)
  ([1a48a6a](https://github.com/taiga-family/taiga-ui/commit/1a48a6a70ea321ea597543fff1a808107607377f))
- **kit:** `CalendarRange` add period list size input (#13531)
  ([7c1609c](https://github.com/taiga-family/taiga-ui/commit/7c1609c62dba77f0fef42d491d774b2d5b384b92))
- **kit:** `Timeline` add new component (#13373)
  ([3e212bd](https://github.com/taiga-family/taiga-ui/commit/3e212bd2d5593b471c08ff18f5280eb38a612c74))
- **kit:** `Tabs` improve underline performance (#11932)
  ([06f29db](https://github.com/taiga-family/taiga-ui/commit/06f29db709aef188c8843c60ee211bdeeb575912))
- **kit:** `Copy` work with `TextfieldMulti` (#13096)
  ([7bb8125](https://github.com/taiga-family/taiga-ui/commit/7bb8125e87093afb6b789b3b04827d09c94232d3))
- **kit:** `InputChip` scrolls to the last item on focus (#12443)
  ([61fea47](https://github.com/taiga-family/taiga-ui/commit/61fea47156958c72a7eb5e483348c8dec4799fb5))
- **kit:** add `TUI_PAGINATION_OPTIONS` token to customize button appearance in pagination (#12386)
  ([14ee4aa](https://github.com/taiga-family/taiga-ui/commit/14ee4aa0c9ed3acec8396750755f50ba1f66c2e6))
- **kit:** use `design-tokens` as peer dependency (#12131)
  ([692273c](https://github.com/taiga-family/taiga-ui/commit/692273c525de67d5b0ad26596c85e875e9f1450b))
- **kit:** `Chip` update according to specs (#12176)
  ([cda4eab](https://github.com/taiga-family/taiga-ui/commit/cda4eab0080b45912de594173d811eaa6db6dc26))
- **kit:** `Avatar` add `badge` input (#11963)
  ([a240121](https://github.com/taiga-family/taiga-ui/commit/a24012107103e951a7c9418a6c72cefbcd237977))
- **i18n:** add `addon-doc` translations to `@taiga-ui/i18n` package (#13641)
  ([8b3debb](https://github.com/taiga-family/taiga-ui/commit/8b3debbe6331d2068610fc93b1828635ead6f259))
- **i18n:** add `dayRangePeriod` locale (#12521)
  ([c287e2b](https://github.com/taiga-family/taiga-ui/commit/c287e2b170c0d2f49fcf3a98fcc8ab70aaafac1f))
- **addon-doc:** `TOC` add new table of contents component (#13002)
  ([f7d01f7](https://github.com/taiga-family/taiga-ui/commit/f7d01f741ef5260488e1e50a6fab4aea9542ec59))
- **addon-mobile:** `Switch` use native on iOS when supported (#12653)
  ([781d295](https://github.com/taiga-family/taiga-ui/commit/781d29515e49980b446dd47d1c8a2a028cae3a79))
- **addon-table:** `Sorter` add pipe (#13070)
  ([52cc60f](https://github.com/taiga-family/taiga-ui/commit/52cc60f46b577d255aba0b845e43db166ccfa36b))
- **layout:** `PdfViewer` add new component (#11898)
  ([11c7331](https://github.com/taiga-family/taiga-ui/commit/11c73313d74f60ff3d8a9eaad5e9d8b9907398a7))
- **layout:** `Form` add `legend` styles (#13222)
  ([47548da](https://github.com/taiga-family/taiga-ui/commit/47548da5343010295e35feb4865fd17f9e9bee3e))
- **experimental:** add `Popout` service (#13247)
  ([af7905d](https://github.com/taiga-family/taiga-ui/commit/af7905d82a8ca801c3079742e30b9136ca3ad165))

### 🐞 Bug Fixes

- **core:** `Group` fix mask (#13671)
  ([f4f53a9](https://github.com/taiga-family/taiga-ui/commit/f4f53a91bb7a4c349ed3d80190a83d2ddc2882e5))
- **core:** `Button` implement disabled state for links (#13535)
  ([a5c8447](https://github.com/taiga-family/taiga-ui/commit/a5c8447173dd774b80400b87ad21867379502a31))
- **core:** `Scrollbar` add vertical offset for bar to accommodate large border radii (#11890)
  ([2ace64b](https://github.com/taiga-family/taiga-ui/commit/2ace64b79a52b546683d5ddbce54d07ab65cf2ea))
- **core:** `DataList` fix spacings according to specs (#13183)
  ([4aef4fe](https://github.com/taiga-family/taiga-ui/commit/4aef4fe8825c431f760c113759a740c118cd44e7))
- **kit:** `ComboBox` should emit `(input)` event on erasing unmatched value on blur (#13008)
  ([8fabcdf](https://github.com/taiga-family/taiga-ui/commit/8fabcdf1581335478aff9767e392ad47f6a0c1e3))
- **kit:** `InputNumber` ignores `[tuiNumberFormat]="{rounding: '...'}"` (#13032)
  ([bc7abf2](https://github.com/taiga-family/taiga-ui/commit/bc7abf232712661efb7628be6201a826324f9ecf))
- **kit:** `LineClamp` react to font scaling (#13138)
  ([088b5cb](https://github.com/taiga-family/taiga-ui/commit/088b5cbb811033d1d1b9e9f151910193d2c314b7))
- **kit:** `Range` has unexpected shift on `pointerdown` without subsequent `pointermove` events (#13153)
  ([bc2703a](https://github.com/taiga-family/taiga-ui/commit/bc2703aae61f118635879239c8bc67b047302957))
- **kit:** `InputPin`: caret jumps two characters when the `ArrowLeft` event is triggered (#13684)
  ([11a5c17](https://github.com/taiga-family/taiga-ui/commit/11a5c17b047b0421a9e22019c22e6093c46c5b98))
- **kit:** `InputNumber` fails to update control value on insertion of decimal separator or negative sign (#13669)
  ([5592075](https://github.com/taiga-family/taiga-ui/commit/5592075395e55324fa5edca72f099dfcc131b005))
- **kit:** close `TabsWithMore` dropdown when `activeItemIndex` is updated externally (#13309)
  ([14fd5ac](https://github.com/taiga-family/taiga-ui/commit/14fd5ac1fab33b3e4a3a477bb25d4b676f651bb0))
- **kit:** `InputTime` should pad incomplete time string with zeroes on blur (#12156)
  ([0f678dc](https://github.com/taiga-family/taiga-ui/commit/0f678dc1e27a0a098d20bd739c1d39183a6cc20b))
- **layout:** `Surface` fix shadow for floating appearance (#13180)
  ([eda80e1](https://github.com/taiga-family/taiga-ui/commit/eda80e170639fe4a7cb96d4e2211f4885463b92e))
- **layout:** `Surface` update presets according to specs (#13126)
  ([5685440](https://github.com/taiga-family/taiga-ui/commit/5685440290fce6a7d18e783724953d4e164b80de))

### Migration guide

This release introduces a lot of breaking changes.<br/> Most of them can be solved automatically with the following
command:

**Angular CLI:**

```bash
ng update @taiga-ui/cdk
```

**Nx CLI:**

```bash
nx migrate @taiga-ui/cdk
nx migrate --run-migrations=migrations.json
```

## [4.x CHANGELOG...](https://github.com/taiga-family/taiga-ui/blob/v4.x/CHANGELOG.md)

## [3.x CHANGELOG...](https://github.com/taiga-family/taiga-ui/blob/v3.x/CHANGELOG.md)

## [2.x CHANGELOG...](https://github.com/taiga-family/taiga-ui/blob/v2.x/CHANGELOG.md)
