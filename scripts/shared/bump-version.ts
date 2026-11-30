import {parseVersion} from './parse-version';
import {type TuiReleaseMode} from './release-mode';

export function bumpVersion(version: string, mode: TuiReleaseMode): string {
    const {major, minor, patch, rc} = parseVersion(version);

    if (rc !== -1 && mode !== 'major' && mode !== 'prerelease') {
        throw new Error(
            `You are using the invalid mode (\`${mode}\`) for bump ${version} version`,
        );
    }

    switch (mode) {
        case 'major':
            return `${rc === -1 ? major + 1 : major}.0.0`;
        case 'minor':
            return `${major}.${minor + 1}.0`;
        case 'patch':
            return `${major}.${minor}.${patch + 1}`;
        case 'prerelease':
            return `${major}.0.0-rc.${rc + 1}`;
        default:
            return version;
    }
}
