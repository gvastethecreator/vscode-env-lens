<div align="center">
  <a href="https://github.com/gvastethecreator/vscode-env-roll-call"><img src="media/icon.png" alt="Env Roll Call" width="256" /></a>

# Env Roll Call

**Catch dotenv mistakes before they break your app.**

<p align="center">
  <a href="https://github.com/gvastethecreator/vscode-env-roll-call/releases"><img alt="Release" src="https://shieldcn.dev/github/gvastethecreator/vscode-env-roll-call/release.png?size=xs&color=111111" /></a>
  <a href="https://github.com/gvastethecreator/vscode-env-roll-call/releases/latest"><img alt="Download VSIX" src="https://shieldcn.dev/badge/download-vsix-abcde3.png?size=xs&logo=ri%3ATbBrandVscode&color=111111" /></a>
  <a href="https://github.com/gvastethecreator/vscode-env-roll-call/blob/main/LICENSE"><img alt="MIT license" src="https://shieldcn.dev/github/license/gvastethecreator/vscode-env-roll-call.png?variant=secondary&color=111111&size=xs" /></a>
  <a href="https://github.com/gvastethecreator/vscode-env-roll-call"><img alt="GitHub" src="https://shieldcn.dev/badge/github-111.png?size=xs&logo=github" /></a>
  <a href="https://github.com/gvastethecreator/vscode-env-roll-call/actions/workflows/ci.yml"><img alt="CI status" src="https://shieldcn.dev/github/ci/gvastethecreator/vscode-env-roll-call.png?workflow=ci.yml&branch=main&variant=secondary&color=111111&size=xs" /></a>
</p>
</div>

Validate `.env*` files and compare related environment files without exposing secret values.

<img src="media/preview.png" alt="Env Roll Call diagnostics for an example dotenv file in VS Code" width="100%" />

## Highlights

- Diagnostics for invalid keys, malformed assignments, duplicate keys, quotes, and unresolved references.
- Drift checks between environment and example files.
- Safe actions that add missing key names with empty values.
- Completion, Go to Definition, and Document Symbols for `${KEY}` references.
- Desktop, web, remote, virtual-workspace, multi-root, and Restricted Mode support.

## Install

Install **Env Roll Call** from the VS Code Marketplace, or install the `.vsix` package manually from the [latest GitHub release](https://github.com/gvastethecreator/vscode-env-roll-call/releases/latest):

1. Download `env-roll-call.vsix` from the [latest release](https://github.com/gvastethecreator/vscode-env-roll-call/releases/latest).
2. In VS Code, run **Extensions: Install from VSIX...** from the Command Palette and choose the file, or run `code --install-extension env-roll-call.vsix` from a terminal.

## Use

Open a dotenv file to see diagnostics. Run **Env Roll Call: Compare with Example** to compare key names or **Env Roll Call: Add Missing Keys to Example** to add empty placeholders.

Env Roll Call never copies values, loads them into `process.env`, runs shell code, or sends file contents over the network. Requires VS Code 1.90 or newer.

More details: [product contract](docs/PDR.md) · [development](docs/development.md) · [dependencies](docs/dependencies.md)

---

<p align="center">
  <a href="https://github.com/sponsors/gvastethecreator"><img src="https://shieldcn.dev/badge/support%20this-project.png?size=xs&amp;logo=ri%3APiHeartFill&amp;logoColor=b85a90&amp;brand=github&amp;mode=dark&color=111111"></a>
  <a href="https://github.com/gvastethecreator/vscode-env-roll-call/stargazers"><img alt="GitHub stars" src="https://shieldcn.dev/github/stars/gvastethecreator/vscode-env-roll-call.png?variant=secondary&color=111111&size=xs" /></a>
  <a href="https://github.com/gvastethecreator"><img src="https://shieldcn.dev/badge/follow%20me-/gvastethecreator.png?size=xs&amp;logo=github&amp;brand=github&amp;mode=dark&color=111111"></a>
  <a href="https://x.com/gvastebb"><img src="https://shieldcn.dev/x/follow/gvastebb.png?size=xs&color=111111&mode=dark"></a>
</p>
