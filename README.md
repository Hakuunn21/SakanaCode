> [!NOTE]
> **This is an unofficial fork of [Sakana Code](https://github.com/SakanaAI/SakanaCode).**
> It is not affiliated with, endorsed by, or sponsored by Sakana AI K.K.
> It adds an experimental desktop frontend in [`desktop/`](desktop/), licensed
> under the same [Apache License 2.0](LICENSE). The rest of this README is from
> the upstream project.
>
> 🚧 **Work in progress:** the desktop app is still under development. Many
> features are incomplete, and its name and logo are placeholders.
>
> 🐟 **To anyone at Sakana AI reading this:** I'm a student building this as a
> hobby. If you like what you see, please hire me someday!
>
> これはSakana Codeをベースにした非公式の派生プロジェクトです。Sakana AI株式会社とは
> 提携しておらず、承認や後援も受けていません。追加した `desktop/` も同じ
> Apache License 2.0で公開しています。
>
> 🚧 **開発途中です：** デスクトップアプリはまだ作っている途中で、未完成の機能が
> 多くあります。名称とロゴも仮のものです。
>
> 🐟 **Sakana AIの皆さまへ：** 学生が趣味で作っています。このデザインを気に入っていただけたら、将来ぜひ雇ってください！
>
> 👕 Sakana AIの公式グッズのパーカーを持っていることを自慢したいので載せます。（パーカーは公式、このフォークは非公式です）
> / I own an official Sakana AI hoodie and just wanted to show it off. (The hoodie is official; this fork is not.)
>
> <img src="desktop/screenshots/hoodie.jpg" alt="私物のSakana AIパーカーの刺繍 / Embroidery on my own Sakana AI hoodie" width="240" />

<p align="center">
  <img src="desktop/screenshots/workspace.webp" alt="デスクトップアプリのメイン画面 / Main window of the desktop app" width="49%" />
  <img src="desktop/screenshots/login.webp" alt="デスクトップアプリのログイン画面 / Login screen of the desktop app" width="49%" />
</p>
<p align="center">
  <img src="desktop/screenshots/file-sidebar.webp" alt="ファイルツリーとプレビューを表示した右サイドバー / Right sidebar with a file tree and preview" width="49%" />
  <img src="desktop/screenshots/settings.webp" alt="設定画面のOSSライセンス一覧 / OSS license list in settings" width="49%" />
</p>

# Sakana Code

<a href="https://sakana.ai/"><img src="https://img.shields.io/badge/by%20sakana.ai-E10600" alt="by sakana.ai" /></a>
<a href="https://crates.io/crates/sakanacode"><img src="https://img.shields.io/crates/v/sakanacode?label=crates.io%20(cli)" alt="sakanacode on crates.io" /></a>
<a href="https://crates.io/crates/sakanacode-core"><img src="https://img.shields.io/crates/v/sakanacode-core?label=crates.io%20(core)" alt="sakanacode-core on crates.io" /></a>
<a href="https://crates.io/crates/sakanacode-sdk"><img src="https://img.shields.io/crates/v/sakanacode-sdk?label=crates.io%20(sdk)" alt="sakanacode-sdk on crates.io" /></a>
<a href="https://github.com/SakanaAI/SakanaCode/blob/main/LICENSE"><img src="https://img.shields.io/github/license/SakanaAI/SakanaCode" alt="license file" /></a>

<p align="center">
  <img src="assets/logo.png" alt="Sakana Code" width="128" />
</p>

<p align="center">
  <a href="#install">install</a> · <a href="#documentation">docs</a> · <a href="core/README.md">core/</a> · <a href="cli/README.md">cli/</a> 
</p>

An open-source coding agent built for extensibility. This repository contains 
the `sakana` CLI and the `sakanacode-core` Rust library.

<p align="center">
  <img src="assets/cli.png" alt="Sakana Code terminal with the prompt: Create a realistic, interactive 3D school of fish in Three.js." width="640" />
</p>

## Install

### CLI from official releases (macOS, Linux)

```sh
curl -fsSL https://dl.code.sakana.ai/cli/install.sh | sh
```

(This installer requires `curl`, `tar`, `gzip`, `mktemp` and `sha256sum` (or 
`shasum`) to be installed.)

Then sign in and start a session:

```sh
sakana login
sakana
```

On a headless or SSH host, `sakana login --manual` accepts a pasted API key;
setting `SAKANA_API_KEY` skips the login step entirely.

The installer places `sakana` in `~/.local/bin` and adds that directory to
your shell's PATH. The installed CLI keeps itself up to date; see
[Updates](cli/README.md#updates). `sakana doctor` reports whether this machine
can enforce the sandbox (on Linux, Landlock on kernel 6.2+; bubblewrap is used
for extra protection when available).

### CLI from crates.io

```sh
cargo install sakanacode
```

### Build CLI from source

See [cli/README.md](cli/README.md).

### Desktop app from official releases (macOS)

For official desktop app builds based on this core, see <https://sakana.ai/code>.

## Documentation

- **[User Guide (English)](docs/USER_GUIDE.md#2-interactive-cli-sakana-tui) / [ユーザーガイド (日本語)](docs/USER_GUIDE_JA.md#2-対話型-clisakana-tui):** Setup, interactive CLI, headless scripting, permissions, and configuration.
- **[CLI Reference](cli/README.md):** Commands, slash commands, keybindings, and headless flags.
- **[Core library](core/README.md):** Rust API, build and test instructions, and TypeScript bindings.

## Support & contributing

- **[Support](SUPPORT.md):** Usage questions, bug reports, and where to get help.
- **Contributing Guide:** [English](CONTRIBUTING.md) | [日本語](CONTRIBUTING_JA.md)

## Product status

The Sakana Code core library and CLI are experimental software
from Sakana AI K.K. Features may change, and we do not guarantee support
response times or a fixed release schedule.

Sakana CodeのコアライブラリおよびCLIは、Sakana AI株式会社による実験的なソフトウェア（Experimental Software）です。機能は予告なく変更される場合があり、サポートの応答時間や一定のリリーススケジュールを保証するものではありません。

## Legal & Policies

- **Privacy Policy:** [English](PRIVACY_POLICY.md) | [日本語](PRIVACY_POLICY_JA.md)
- **Security Policy:** [English](SECURITY.md) | [日本語](SECURITY_JA.md)

## License

Copyright 2026 Sakana AI K.K. First-party code in this repository is licensed
under the [Apache License, Version 2.0](LICENSE). Third-party code and assets
keep their own licenses.

The copied Wasmtime WIT files retain their
[upstream license](core/third_party/wasmtime-wasi-http-46.0.1_wit/LICENSE).
With our official binary build, running `sakana show-third-party-licenses`
displays the license terms of all dependent software packages.
