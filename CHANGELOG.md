## **6.1.1**&emsp;<sub><sup>2026-12-02 ([8804ffa...669fbc0](https://github.com/caffco/get-audio-duration/compare/8804ffae686a407903a948e29f69d70237788869...669fbc0977482cad80a5c3df7afcfa85ff41672c?diff=split))</sup></sub>

### Bug Fixes

- drop wrong Dependabot key ([2b1994a](https://github.com/caffco/get-audio-duration/commit/2b1994ab3dea703beb194df17a95ca87940b3cf1))

<br>

## **6.1.0**&emsp;<sub><sup>2026-12-02 ([1f514a1...8804ffa](https://github.com/caffco/get-audio-duration/compare/1f514a1b72c0fb6e5f2e9ef75bc9205ab2863a48...8804ffae686a407903a948e29f69d70237788869?diff=split))</sup></sub>

### Features

- select audio, container or video duration \(\#634\) ([9be92e4](https://github.com/caffco/get-audio-duration/commit/9be92e4a9401cd658f9c4bf77ba0ebbf4d4297bf))

<br>

## **6.0.0**&emsp;<sub><sup>2026-11-20 ([8bb494c...8930fda](https://github.com/caffco/get-audio-duration/compare/8bb494c0e7e2674f1d62672c87030a4f7cfed6e2...8930fdacc159e0b2be481c76dd3ae93c4d1fdf3b?diff=split))</sup></sub>

### Features

- publish ESM\-first package with CommonJS compatibility \(\#632\) ([8930fda](https://github.com/caffco/get-audio-duration/commit/8930fdacc159e0b2be481c76dd3ae93c4d1fdf3b))

### BREAKING CHANGES

-  publish ESM\-first package with CommonJS compatibility \(\#632\) ([8930fda](https://github.com/caffco/get-audio-duration/commit/8930fdacc159e0b2be481c76dd3ae93c4d1fdf3b))
   <br>

## **6.0.0**&emsp;<sub><sup>2026-11-20 ([8bb494c...8930fda](https://github.com/caffco/get-audio-duration/compare/8bb494c0e7e2674f1d62672c87030a4f7cfed6e2...8930fdacc159e0b2be481c76dd3ae93c4d1fdf3b?diff=split))</sup></sub>

### Features

- publish ESM\-first package with CommonJS compatibility \(\#632\) ([8930fda](https://github.com/caffco/get-audio-duration/commit/8930fdacc159e0b2be481c76dd3ae93c4d1fdf3b))

### BREAKING CHANGES

-  publish ESM\-first package with CommonJS compatibility \(\#632\) ([8930fda](https://github.com/caffco/get-audio-duration/commit/8930fdacc159e0b2be481c76dd3ae93c4d1fdf3b))
   <br>

## **6.0.0**&emsp;<sub><sup>2026-11-20 ([8bb494c...8930fda](https://github.com/caffco/get-audio-duration/compare/8bb494c0e7e2674f1d62672c87030a4f7cfed6e2...8930fdacc159e0b2be481c76dd3ae93c4d1fdf3b?diff=split))</sup></sub>

### Features

- publish ESM\-first package with CommonJS compatibility \(\#632\) ([8930fda](https://github.com/caffco/get-audio-duration/commit/8930fdacc159e0b2be481c76dd3ae93c4d1fdf3b))

### BREAKING CHANGES

-  publish ESM\-first package with CommonJS compatibility \(\#632\) ([8930fda](https://github.com/caffco/get-audio-duration/commit/8930fdacc159e0b2be481c76dd3ae93c4d1fdf3b))
   <br>

## **5.1.0**&emsp;<sub><sup>2026-11-20 ([dd72fb9...1c010f4](https://github.com/caffco/get-audio-duration/compare/dd72fb9b57c96312c0e14588be1052a9eb53bb8d...1c010f4e922e88cd3583ef2b1272fac13fbe406e?diff=split))</sup></sub>

### Features

- parse file paths directly and support Uint8Array inputs \(\#629\) ([6eae6c2](https://github.com/caffco/get-audio-duration/commit/6eae6c2a3303315d1c3b1508d3ff5468beb808bf))

<br>

## **5.0.0**&emsp;<sub><sup>2026-11-16 ([4e841b7...64d03bd](https://github.com/caffco/get-audio-duration/compare/4e841b745bb2598890f0ea9529ffc66213dd06d7...64d03bdcf1f72917e060cbc1eb6ecdfc60f5ce72?diff=split))</sup></sub>

### Features

- add browser support \(\#626\) ([dadfcb3](https://github.com/caffco/get-audio-duration/commit/dadfcb33e85c7ab0fe8c7cdddfc2b70a9a487397))

### Bug Fixes

- replace @ffprobe\-installer/ffprobe with music\-metadata \(\#625\) ([b41d7f0](https://github.com/caffco/get-audio-duration/commit/b41d7f01f3971773e91eaa7b9341348ee21b8a9b))

### BREAKING CHANGES

-  drop support for Node 14 and 16 from tests and add Node 21 ([bc53758](https://github.com/caffco/get-audio-duration/commit/bc53758157ec12a4eb902065379202b4eb8807ee))
-  the first argument accepts a path, a Blob or a File\. The second argument \(ffprobe path\) is removed\. Requires Node\.js \>= 22\. ([dadfcb3](https://github.com/caffco/get-audio-duration/commit/dadfcb33e85c7ab0fe8c7cdddfc2b70a9a487397))
   <br>

## **4.0.1**&emsp;<sub><sup>2023-06-29 ([3489164...4c7ace1](https://github.com/caffco/get-audio-duration/compare/348916404ee7aa323448685d4c01d4b1d278ae31...4c7ace1e4f0f9ec83adf5cd84f9adea7d399cc17?diff=split))</sup></sub>

### Bug Fixes

- only import \`ffprobe\` when no path is provided ([ac6d39e](https://github.com/caffco/get-audio-duration/commit/ac6d39e3a50c25ae4ac68387a68edbab58f36312))

<br>

## 4.0.0

**BREAKING CHANGES:**

- Drop stream support. Download the file locally and pass the absolute path to
  `getAudioDurationInSeconds` instead.

## 3.1.1

Fixed:

- Fixed documentation for `ffprobePath` param.

## 3.1.0

Changed:

- Allow overriding `ffprobe` path by passing a second, optional, parameter.

## 3.0.1

Changed:

- Use `@ffprobe-installer/ffprobe` instead of `node-ffprobe-installer`.

Fixed:

- Fix Apple Silicon support.

## 3.0.0

**BREAKING CHANGES:**

- Dropped Node.js 13 support.

New:

- Added Apple silicon support.

Changed:

- Dependencies upgraded to their latest semver-compatible versions.

## 2.0.3

Changed:

- Dependencies upgraded to their latest semver-compatible versions.

## 2.0.2

Changed:

- Replaced ffprobe-static by @ffprobe-installer/ffprobe.

## 2.0.1

Changed:

- Upgrade Lodash from 4.17.11 to 4.17.13 to address security issues.

## 2.0.0

Breaking:

- Minimum Node version supported up to 10 from 8.

Changed:

- Version bump of dependencies.

## 1.0.2

New:

- Add `getVideoDurationInSeconds` named export to easy inter-op with CommonJS modules

## 1.0.1

Changed:

- Don't export raw source code
- Package ES6-compatible module

## 1.0.0

New:

- Rewritten in TypeScript
- No need to install ffprobe globally in the system

Changed:

- Upgraded dependencies to their latest version

## 0.0.1

:tada: First release
