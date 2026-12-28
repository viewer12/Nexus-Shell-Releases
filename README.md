# Nexus Shell

[Nexus Shell](https://nexusshell.app/) is a native macOS SSH client for managing server connections, terminal sessions, files, containers, and monitoring from one app.

This repository hosts signed and notarized **Mac** installers.

**On iPhone or iPad?** [Get the mobile app](https://nexusshell.app/en/?utm_source=github-releases&utm_medium=repository&utm_campaign=first_session_202610#mobile) (iOS or iPadOS 26+) and [check your first SSH connection](docs/first-session.md#iphone-or-ipad-check-a-server-over-ssh). Website Pro unlocks the mobile app when you sign in with the same Nexus Shell account. This does not transfer server profiles or sign you in to a server. In-app offers vary by region.

## Choose your edition

| | Website / Homebrew | Mac App Store |
|---|---|---|
| Pro purchase | One-time lifetime purchase only | Lifetime or auto-renewing annual subscription; see store pricing |
| Account | Nexus Shell account for Pro and website trial | Apple Account; no Nexus Shell account required |
| Agent Bridge | Available | Not included |

The two Mac editions manage purchases and data separately. Connection profiles do not migrate automatically. Prefer Apple billing? Open [other download options](https://nexusshell.app/en/?utm_source=github-releases&utm_medium=repository&utm_campaign=store_editions_202609#download-options) and select **Mac App Store** to check availability in your region.

For the website edition, download the latest installer from [GitHub Releases](https://github.com/viewer12/Nexus-Shell-Releases/releases) or install with Homebrew:

```bash
brew install --cask viewer12/tap/nexus-shell
```

Choose your next server task in the [Mac SSH guides and tools](https://nexusshell.app/en/guides/?utm_source=github-releases&utm_medium=repository&utm_campaign=task_hub_202609): remote file editing, Docker diagnostics, database tunnels, agent setup and managed Mac deployment.

Docker reports **no space left on device**? Use the [read-only disk-space checklist](docs/docker-disk-space-checklist.md) to distinguish filesystem capacity, inode exhaustion and VM/LXC allocation before deleting anything. It links to an interactive checklist and the Mac remote-Docker workflow.

Edited a remote Compose `.env`, but the container still uses old values? [Check the upload, Compose inputs and container lifecycle](docs/compose-env-after-edit.md) ([中文](docs/zh-CN/compose-env-after-edit.md)). Nine offline configuration checks separate interpolation from service environment; restarting does not apply changed container configuration.

Container CPU above 100%, or memory showing the host's total? [Compare resource scope and denominators](docs/container-resource-readings.md) ([中文](docs/zh-CN/container-resource-readings.md)), with six reproducible offline counter examples. Website v1.8.0 container monitoring and the installed Store version must be checked separately.

## First time using Nexus Shell?

Follow the [first-session checklist](docs/first-session.md) ([中文](docs/zh-CN/first-session.md) · [日本語](docs/ja/first-session.md) · [한국어](docs/ko/first-session.md)) to finish website-edition sign-in inside the app, confirm your trial status and verify one server task. Website registration alone is not an app session; App Store users follow Apple's purchase/restore flow instead.

SFTP upload succeeded but the website still shows the old page? [Check the remote copy, active document root and actual HTTP response](docs/website-publish-check.md) ([中文](docs/zh-CN/website-publish-check.md)). A four-case local rehearsal separates an inactive directory, a simulated stale response and an HTTP 200 fallback from the expected bytes; no credentials or real server are used.

Typing with a Chinese or Japanese input method? Website / Homebrew v1.7.14 addresses the second of two rapid presses of the same key occasionally disappearing. The [terminal input checklist](docs/terminal-input-check.md) ([中文](docs/zh-CN/terminal-input-check.md) · [日本語](docs/ja/terminal-input-check.md)) distinguishes this from the earlier Shift-symbol issue, keyboard layout, password echo and paste problems. It includes dummy-text comparisons; check Apple separately for App Store update availability.

## Moving from WinSCP

Need `rz` / `sz` in an existing SSH session? The [Mac ZMODEM checklist](docs/zmodem-on-mac.md) separates terminal support from server packages, checks the actual host and directory, and explains why tmux or an interactive jump menu can need a different workflow. SFTP and trzsz are separate protocols; no universal bastion compatibility is promised.

Moving from Windows? Use the [WinSCP-to-Mac migration checklist](docs/winscp-to-mac.md) to check SFTP versus FTPS, convert a PuTTY key locally if needed, and validate one file task before moving the rest of your connections.

Did text mode change your file? [Check line endings and the intended baseline](docs/sftp-transfer-check.md#text-mode-line-endings-and-the-baseline), then use the free browser-local two-file comparison for SHA-256 and CRLF/LF-only differences. It needs no account, uploads nothing, and does not modify or execute files. A four-case local OpenSSH experiment is included; it is separate from Nexus Shell GUI compatibility. [日本語](docs/ja/sftp-transfer-check.md#改行と元データを分けて確認する) · [中文](docs/zh-CN/sftp-transfer-check.md#区分文本模式换行与原始基准).

Working with two servers? Follow the [multi-server file checklist](docs/multi-server-files.md) ([中文操作说明](docs/zh-CN/multi-server-files.md)) to stage a copy through your Mac, verify the target, and distinguish session tabs from terminal splits. It also explains the path bar's editing shortcuts.

## Requirements

- Mac installer: Apple Silicon and macOS 14.2 or later
- Mobile app: iOS or iPadOS 26 or later

## Evaluating a Mac SSH client

Use the [workflow comparison and pre-purchase checklist](https://nexusshell.app/en/compare?utm_source=github-releases&utm_medium=repository&utm_campaign=client_fit_202609#before-switching) to decide whether an integrated server workbench fits your task. Keep your existing client while checking one non-critical server: key and jump-host login, a disposable file edit, and container/log access if you use Docker. Nexus Shell has session tabs rather than terminal split panes; its file columns show your Mac and one remote server.

Basic SSH is free for personal, non-commercial use. SFTP, Docker and monitoring require Pro or an eligible trial; eligible new website accounts get seven days without a card or automatic charge. Website Pro remains lifetime-only. New website lifetime Pro purchases cost US$24.99. Existing lifetime customers keep their benefits with no additional payment. The App Store offers lifetime and auto-renewing annual Pro with separate regional prices. [Current website purchase terms](https://nexusshell.app/pricing.md). Do not assume automatic connection import or cross-channel purchase transfer.

## When the remote editor cannot connect

Reaching a private server through a bastion? Use the [Mac jump-host setup and offline configuration check](docs/jump-host-on-mac.md) to keep each hop's account, port and key separate and distinguish forwarding policy from target authentication.

Seeing **Server Fingerprint Changed** or **REMOTE HOST IDENTIFICATION HAS CHANGED**? Use the [host-key recovery checklist](docs/ssh-host-key-changed.md) ([中文说明](docs/zh-CN/ssh-host-key-changed.md)) to verify the destination before replacing a saved record. If ssh-keygen -R already ran but the warning remains, [check the exact port, trust alias and file](docs/ssh-host-key-changed.md#why-ssh-keygen--r-did-not-remove-the-warning). The offline rehearsals demonstrate why a zero exit status can still mean “not found”, without touching your SSH files or connecting to a server.

If SSH stops with **Too many authentication failures**, use the [Mac SSH key-selection walkthrough and isolated fixture](docs/ssh-key-selection-on-mac.md). Inspect which keys OpenSSH selects, account for overlapping config rules, and keep agent-held private keys in their existing store. The fixture resolves example settings without logging in to a server.

For a NAS or homelab connection that reports **No route to host**, start with the [Mac SSH symptom picker and connection checklist](https://nexusshell.app/en/guides/fix-mac-ssh-no-route-to-host/?utm_source=github-releases&utm_medium=repository&utm_campaign=mac_lan_ssh_202609). Compare Apple Terminal with the failing app and separate Local Network permission, routing, port and authentication errors. The picker runs in the page without asking for server details or credentials.

Seeing **kex_exchange_identification: Connection closed** or **reset by peer**? The [pre-authentication checklist and credential-free loopback experiment](docs/ssh-preauth-check.md) show why an accepted TCP connection, a refusal banner or an SSH version string do not prove login. Check server-side evidence before changing passwords, keys or protections.

If Terminal can connect but VS Code Remote-SSH hangs, use the [Mac SSH troubleshooting and SFTP fallback guide](docs/vscode-remote-ssh-fallback.md) to separate login problems from remote editor startup, inspect a Linux host, and continue a small file task. It includes primary-source diagnostics and clear limits on what a terminal workspace replaces.

Tailscale is online but SSH fails, or the peer works by IP but not by name? Use the [Mac VPN/SSH comparison checklist](docs/mac-vpn-ssh-check.md) to distinguish a peer probe, macOS name resolution, the SSH listener and account or policy authorization. No credentials or private diagnostic uploads are needed.

## Free SSH tools

Using a Mac for your first SFTP deployment? The [Japanese](docs/ja/sftp-transfer-check.md) and [Korean path and round-trip checklists](docs/ko/sftp-transfer-check.md) separate local and remote folders, use the existing free test pack, and explain what a successful checksum does and does not verify. Start with a disposable directory before changing a live site.

Resumed a transfer and got the expected file size, but the contents are wrong? The [SFTP prefix-integrity checklist and six-case OpenSSH experiment](docs/sftp-transfer-check.md#interrupted-transfer-check-the-prefix-before-resuming) distinguish a successful resume from a verified copy. Source and results are included; this is a local subsystem experiment, not a Nexus GUI resume claim.

Running a long job before closing your Mac? Use the [remote job continuity checklist](docs/remote-jobs.md) ([中文操作说明](docs/zh-CN/remote-jobs.md)) to start remote tmux, detach, reconnect and inspect the original task. It includes a harmless rehearsal, exact-name return commands and a browser-local command builder. Still logged out with keepalive enabled? The checklist separates peer checks, Bash idle logout and channel policy, with a reproducible local Bash/PTY example. SSH reconnect, file-transfer recovery and local tunnels remain separate concerns.

SSH connects, but **saving a file fails**? Follow the [SFTP write-permission checklist and local experiment](docs/sftp-write-permissions.md). It demonstrates why a writable file can still fail during temporary-file creation or rename, and explains the website edition's remote-shell requirement.

SSH works, but **SFTP closes before showing files**? The [startup checklist and five-case offline fixture](docs/sftp-startup-check.md) distinguish EOF, unavailable subsystems and unexpected bytes without a server, credentials or a change to your SSH configuration.

Try the free [SSH tunnel command builder](https://nexusshell.app/en/tools/ssh-tunnel-command-builder/?utm_source=github-releases&utm_medium=repository&utm_campaign=private_database_202609) to reach a private database or web service with system OpenSSH. It includes copyable client settings and an error-specific verification checklist. The [Mac tunnel walkthrough](docs/ssh-tunnel-workflow.md) ([中文检查步骤](docs/zh-CN/ssh-tunnel-workflow.md)) covers Sequel Ace and DBeaver settings, separate SSH/database addresses, and how to distinguish a listening port from a working service. A [loopback-only TCP/HTTP rehearsal](examples/verify-tunnel-health-layers.mjs) reproduces that distinction without a server account. Nexus Shell can handle the accompanying server terminal and file work; the builder does not configure an app tunnel manager.

If localhost reaches the wrong database or bypasses your forwarded port, [compare IPv4, IPv6 and Unix sockets](docs/ssh-tunnel-workflow.md#localhost-ipv6-and-unix-sockets-can-bypass-the-intended-listener). The walkthrough includes explicit MySQL and psql TCP examples and a [four-case local transport fixture](examples/verify-loopback-transport.mjs); it does not claim database or GUI verification.

## Agent Bridge

Agent Bridge turns Nexus Shell into a local [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server. Claude Code, Codex, Cursor, and other MCP clients can use connections already stored in Nexus Shell without receiving passwords or private keys.

Agent Bridge is available in the direct-download and Homebrew builds. It is not included in the TestFlight or Mac App Store build because that build is sandboxed.

### Connect an MCP client

1. Open Nexus Shell.
2. Go to **Settings > Agent Bridge** and enable it.
3. Copy the setup instruction generated by the app and give it to your local AI agent.
4. Approve the agent in Nexus Shell when it makes its first tool call.

The generated setup uses stable launcher paths under `~/Library/NexusShell/`. It does not put passwords, API keys, or private-key paths in the MCP client configuration.

### MCP tools

Agent Bridge exposes 26 tools:

- **Connections (6):** `list_connections`, `get_connection`, `create_connection`, `update_connection`, `delete_connection`, `test_connection`
- **Terminals (6):** `open_terminal`, `list_terminals`, `read_terminal`, `send_text`, `run_command`, `close_terminal`
- **Command execution (1):** `exec_command`
- **SFTP (8):** `sftp_list`, `sftp_read_file`, `sftp_write_file`, `sftp_upload`, `sftp_download`, `sftp_mkdir`, `sftp_rename`, `sftp_delete`
- **SSH keys (3):** `list_keys`, `generate_key`, `deploy_public_key`
- **Read-only observability (2):** `list_monitors`, `list_session_logs`

The Agent Bridge core is available on the Free tier. Tools backed by Pro features, including SFTP, monitoring, and session logs, require the corresponding Pro entitlement.

### Security model

- No network port is opened. A bundled stdio shim communicates with Nexus Shell through a local Unix domain socket with mode `0600`.
- Nexus Shell verifies that the peer belongs to the same local user before processing protocol messages.
- The app derives the calling process identity instead of trusting a client-supplied name.
- Each agent requires approval on first use and can be revoked at any time.
- Passwords, passphrases, and private keys are never returned to agents.
- Agent-created terminal sessions appear as visible tabs that the user can watch and take over.
- Tool calls are recorded in a local audit log with sensitive fields redacted.

Agent Bridge does not expose tools for changing Nexus Shell settings or creating, editing, or deleting monitor definitions. `list_session_logs` returns metadata only, never terminal contents.

## Links

- [Media and review kit](docs/media-kit.md): official product facts, versioned screenshots, icon, video and a local task-review worksheet for Mac software writers.
- [Agent Bridge documentation](https://nexusshell.app/agent-bridge)
- [Release notes](https://nexusshell.app/releases)
- [Telegram release channel](https://t.me/nexusshell)
- Contact: support@nexusshell.app
