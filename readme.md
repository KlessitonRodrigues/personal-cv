# Personal CV

Monorepo for my personal profile/CV: a web app, a mobile wrapper, and the AWS infrastructure used to deploy it.

**Live site:** https://profile.klessitonrds.com/

## 🗂️ Structure

This is a [Yarn (v1) workspaces](https://classic.yarnpkg.com/en/docs/workspaces/) monorepo managed with [Turborepo](https://turbo.build/).

```
.
├── apps/
│   └── vite-profile-page/         # Web app (React + Vite)
└── services/
    ├── aws-vitejs-deploy/         # Infra-as-code (AWS CDK, S3 + CloudFront)
    ├── aws-website-translator/    # i18n translation generator (AWS Bedrock)
    └── expo-webview-release/      # Mobile wrapper (Expo + WebView)
```

| Workspace | Description | Stack |
| --- | --- | --- |
| [`apps/vite-profile-page`](./apps/vite-profile-page) | The CV/profile website | React 19, TypeScript, Vite, styled-components |
| [`services/aws-vitejs-deploy`](./services/aws-vitejs-deploy) | Deploys the built website to AWS | AWS CDK (S3 + CloudFront) |
| [`services/aws-website-translator`](./services/aws-website-translator) | Generates translated i18n content | TypeScript, AWS Bedrock |
| [`services/expo-webview-release`](./services/expo-webview-release) | Mobile app that wraps the website in a WebView | Expo, React Native |

The services under `services/` are Git submodules.

## 🚀 Getting Started

Requires Node.js (CI uses Node 24) and Yarn `1.22.22` (see `packageManager` in `package.json`).

```bash
git submodule update --init --recursive
yarn install
```

### Root scripts (run via Turborepo across all workspaces)

```bash
yarn dev     # start all apps in dev mode
yarn build   # build all apps/services
yarn lint    # lint all workspaces
yarn test    # test all workspaces
```

You can also run any script scoped to a single workspace, e.g.:

```bash
yarn workspace @apps/vite-profile-page dev
```

## 🌐 Web App — `apps/vite-profile-page`

```bash
yarn workspace @apps/vite-profile-page dev                  # start dev server (vite --host)
yarn workspace @apps/vite-profile-page build                # production build (+ image compression)
yarn workspace @apps/vite-profile-page preview              # preview the production build
yarn workspace @apps/vite-profile-page format               # format source with Prettier
yarn workspace @apps/vite-profile-page generate:background   # generate background assets
```

i18n content lives under `src/public/i18n/` (`en.json`, `es.json`, `pt.json`).

## 📱 Mobile App — `services/expo-webview-release`

Renders the web page inside a React Native WebView.

```bash
yarn workspace @services/expo-webview-release start       # expo start
yarn workspace @services/expo-webview-release android     # expo start --android
yarn workspace @services/expo-webview-release ios         # expo start --ios
yarn workspace @services/expo-webview-release web         # expo start --web
```

### Local Android build (via Docker)

```bash
yarn workspace @services/expo-webview-release start-container   # build & start the local EAS builder container
yarn workspace @services/expo-webview-release build:apk         # build the APK inside the container
yarn workspace @services/expo-webview-release stop-container    # stop the container
```

## 🌍 Translator — `services/aws-website-translator`

Generates i18n translations for the profile page using AWS Bedrock. Requires AWS credentials with Bedrock access.

```bash
yarn workspace aws-website-translator translate
yarn workspace aws-website-translator format
```

## ☁️ Deployment — `services/aws-vitejs-deploy`

Deploys the built `vite-profile-page` static site to AWS (S3 + CloudFront) using AWS CDK.

1. Build the website:

   ```bash
   yarn workspace @apps/vite-profile-page build
   ```

2. Export AWS credentials:

   ```bash
    export AWS_ACCESS_KEY_ID=
    export AWS_SECRET_ACCESS_KEY=
    export AWS_DEFAULT_REGION=us-east-1
    ```

3. Synthesize / deploy the CDK stack:

   ```bash
    yarn workspace @services/aws-vitejs-deploy cdk-synt
    yarn workspace @services/aws-vitejs-deploy cdk-deploy
   ```

### CI/CD

Pushes to `master` trigger [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml), which initializes submodules, installs dependencies, builds the web app and runs `cdk deploy` automatically using the `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` repository secrets. It also filters for changes to `apps/vite-profile-page/src/public/i18n/pt.json` across runs.

## 🤖 For AI Agents

See [`AGENTS.md`](./AGENTS.md) for a detailed breakdown of the repository intended for AI coding agents.

## 📄 License

MIT
