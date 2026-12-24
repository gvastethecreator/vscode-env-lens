<div align="center">
  <a href="https://github.com/gvastethecreator/vscode-env-lens"><img src="media/icon.png" alt="ENV Lens" width="256" /></a>

# ENV Lens

**Catch dotenv mistakes before they break your app.**

<p align="center">
  <a href="https://github.com/gvastethecreator/vscode-env-lens/releases"><img alt="Release" src="https://shieldcn.dev/github/gvastethecreator/vscode-env-lens/release.png?size=xs&color=111111" /></a>
  <a href="https://github.com/gvastethecreator/vscode-env-lens/releases/latest"><img alt="Download VSIX" src="https://shieldcn.dev/badge/download-vsix-abcde3.png?size=xs&logo=ri%3ATbBrandVscode&color=111111" /></a>
  <a href="LICENSE"><img alt="MIT license" src="https://shieldcn.dev/github/license/gvastethecreator/vscode-env-lens.png?variant=secondary&color=111111&size=xs" /></a>
  <a href="https://github.com/gvastethecreator/vscode-env-lens"><img alt="GitHub" src="https://shieldcn.dev/badge/github-111.png?size=xs&logo=github" /></a>
  <a href="https://github.com/gvastethecreator/vscode-env-lens/actions/workflows/ci.yml"><img alt="CI status" src="https://shieldcn.dev/github/ci/gvastethecreator/vscode-env-lens.png?workflow=ci.yml&branch=main&variant=secondary&color=111111&size=xs" /></a>
</p>
</div>

Validate `.env*` files and compare related environment files without exposing secret values.

<img src="media/preview.png" alt="ENV Lens diagnostics for an example dotenv file in VS Code" width="100%" />

## Highlights

- Diagnostics for invalid keys, malformed assignments, duplicate keys, quotes, and unresolved references.
- Drift checks between environment and example files.
- Safe actions that add missing key names with empty values.
- Completion, Go to Definition, and Document Symbols for `${KEY}` references.
- Desktop, web, remote, virtual-workspace, multi-root, and Restricted Mode support.

## Install

ENV Lens is not on the VS Code Marketplace. Install it from the GitHub release:

1. Download `env-lens.vsix` from the [latest release](https://github.com/gvastethecreator/vscode-env-lens/releases/latest).
2. In VS Code, run **Extensions: Install from VSIX...** from the Command Palette and choose the file. From a terminal, run `code --install-extension env-lens.vsix` in the download folder.

## Use

Open a dotenv file to see diagnostics. Run **ENV Lens: Compare with Example** to compare key names or **ENV Lens: Add Missing Keys to Example** to add empty placeholders.

ENV Lens never copies values, loads them into `process.env`, runs shell code, or sends file contents over the network. Requires VS Code 1.134 or newer.

More details: [product contract](docs/PDR.md) · [development](docs/development.md) · [dependencies](docs/dependencies.md)

---

<p align="center">
  <a href="https://github.com/sponsors/gvastethecreator"><img src="https://shieldcn.dev/badge/support%20this-project.png?size=xs&amp;logo=ri%3APiHeartFill&amp;logoColor=b85a90&amp;brand=github&amp;mode=dark&color=111111"></a>
  <a href="https://github.com/gvastethecreator/vscode-env-lens/stargazers"><img alt="GitHub stars" src="https://shieldcn.dev/github/stars/gvastethecreator/vscode-env-lens.png?variant=secondary&color=111111&size=xs" /></a>
  <a href="https://github.com/gvastethecreator"><img src="https://shieldcn.dev/badge/follow%20me-/gvastethecreator.png?size=xs&amp;logo=github&amp;brand=github&amp;mode=dark&color=111111"></a>
  <a href="https://x.com/gvastebb"><img src="https://shieldcn.dev/x/follow/gvastebb.png?size=xs&color=111111&mode=dark"></a>
</p>
