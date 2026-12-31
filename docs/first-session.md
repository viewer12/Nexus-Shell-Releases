# From download to your first verified server task

Nexus Shell team · October 5, 2026 · [中文](zh-CN/first-session.md)

Japanese and Korean editions added October 8, 2026: [日本語](ja/first-session.md) · [한국어](ko/first-session.md).

## iPhone or iPad: check a server over SSH

[Get the mobile app](https://nexusshell.app/en/?utm_source=github-releases&utm_medium=repository&utm_campaign=first_session_202610#mobile) (iOS or iPadOS 26 or later). Already have **website Pro**? Sign in with the same Nexus Shell account to unlock it. This does not automatically transfer connection profiles or sign you in to a server.

1. For a Linux server you manage, enter its host, SSH port and username. Use the authentication method your administrator provided.
2. Before trusting a new host key, compare its fingerprint with a trusted source such as your provider’s console. Stop if it differs.
3. Run `hostname` and check the name against the intended server, then run `uptime`. Seeing the expected name and a current uptime reading confirms the session works. On iPad, use a hardware keyboard or the extra keys above the onscreen keyboard.

<details>
<summary>Switching apps on iPad? Test returning to the same shell</summary>

iPadOS can pause SSH in the background. Reconnecting alone doesn’t restore a running job. Try this on the server with GNU Screen and a POSIX shell before starting real work.

1. Check `hostname`, `id -un` and `screen -ls`. If `ns-check` is unused, run `screen -S ns-check`, then `NS_CHECK=still_here` at the new prompt.
2. Press **Ctrl+A**, release, then press **d**. Switch apps. If SSH reconnects, verify the same host and user.
3. Run `screen -ls`. Only if your test session is detached and unambiguous, run `screen -r ns-check`, then `echo "$NS_CHECK"`. Expect `still_here`. Type `exit` only in that test shell.

No marker? Check the session and job logs before rerunning anything. Screen cannot recover a job started outside it or survive a server reboot.

</details>

## Mac: website or Homebrew edition

For the **website / Homebrew edition**, checked against release v1.7.9. You need an Apple Silicon Mac running macOS 14.2 or later and a server you are authorized to access. Installing a client does not provide a VPS or server account.

## Finish signing in inside the app

Open Nexus Shell, select **Membership** in the sidebar, then **Sign In**. Finish account sign-in in the browser window opened by the app and allow it to return to Nexus Shell. Check the account and membership status in the app. Being signed in to the website alone does not establish the app's session.

If the app is still waiting, finish that app-initiated browser flow or start Sign In again from the app. Do not share callback URLs or tokens. If the account is present but the plan seems stale, use **Refresh** in Membership. Check the account and its eligibility before buying again or creating another account.

### Stuck on “Waiting for browser auth…”

Website sign-in and app sign-in are separate steps. If the browser has finished signing in but Nexus Shell is still waiting, use **Open Nexus Shell** on the browser's return panel and allow the browser's app-opening prompt. Keep that tab open while you confirm the account in Membership. The manual link is short-lived and is removed from the page after a minute; it is not proof that the app received it.

If there is no return panel, it reports that the attempt cannot continue, or the app has timed out, cancel the waiting sign-in in Nexus Shell and start **Sign In** again from the app. Continue in that newly opened browser flow. Do not copy the page address into a different browser, share the return link, buy Pro again or create another account as a workaround. Registration and trial eligibility are not reset by retrying sign-in.

If it still fails, note whether the browser never opened, sign-in failed on the website, or the website completed but the app kept waiting. Send only that stage, installation channel, app/browser/macOS versions and a redacted error through the [support options](https://nexusshell.app/en/contact?utm_source=github-releases&utm_medium=repository&utm_campaign=first_session_202610). Do not include callback links, tokens, SSH credentials or unrelated browser data. These are recovery instructions, not a claim that a particular customer's login or trial has been restored.

### Browser sign-in works, but the app cannot connect: check outbound rules

The browser and Nexus Shell make their own network connections. Allowing a browser does not allow the app. An outbound filter such as Little Snitch can block the app's account requests while the website still works. This is separate from macOS Local Network permission for reaching a LAN server, and is one possible cause, not a diagnosis of every stalled login.

1. Keep the filter enabled. Note the time, then start one fresh Sign In attempt from Nexus Shell.
2. In the filter's connection history, inspect denied connections for the installed Nexus Shell process at that time. Check the app identity, destination hostname, port and matching rule. Little Snitch's [rule reference](https://help.obdev.at/littlesnitch6/concepts-rules) explains process-specific matching; controls vary by version.
3. If you recognize a required account connection and intend to permit it, change only that app/destination rule using your filter's supported controls. Review any broader deny rule or active profile before assuming an allow rule took effect. Do not disable filtering globally, allow every process, import an unknown ruleset or bypass an organization policy. Ask support or your administrator if a destination is unfamiliar.
4. Cancel the expired attempt in Nexus Shell and start Sign In again. Confirm the account and membership status inside the app. If it remains signed out, record the failed stage and redacted error; a rule change alone does not prove recovery.

A successful browser or Terminal request tests that process, not Nexus Shell. No denied entry is not proof that every network layer works. Do not buy again, reset your SSH keys or change your VPS firewall to fix an unconfirmed account connection problem. App Store users use Apple's purchase/restore flow instead of this website-account flow.

Network-filter checks added October 22, 2026. These are documentation steps, not a live test of your Mac's firewall or a claim that an app update repairs its rules.

Eligible new website accounts receive a one-time seven-day Pro trial without a card, granted through registration. Installing or signing in again does not restart it; confirm the displayed status and expiry. It ends without an automatic charge. Free SSH is for personal, non-commercial use; SFTP, Docker and monitoring require Pro or an eligible trial.

**Mac App Store users:** skip the website account steps. Use the app's Apple purchase/restore flow and the terms shown by Apple. Store Pro offers lifetime or auto-renewing annual purchase, without Agent Bridge. Website and Store purchases and data are separate; buying one does not promise an entitlement in the other.

## Confirm one connection, then one task

Keep your existing client and choose a non-critical server. Enter its host, port, remote username and supported authentication method. Your Nexus account is not your server login. Verify a new or changed fingerprint through your provider or administrator before trusting it; do not disable host verification to remove an error.

**Already use an OpenSSH alias?** In the Mac website or Homebrew build v1.10.0, **Connections → Import** reads hosts, keys and jump hosts from `~/.ssh/config`. It cannot recover flags typed only in Terminal. If `ssh -p 2200 lab-web` works, compare these two commands locally. Substitute your own trusted alias and approved port. Only evaluate trusted configs: `Match exec` can run local commands.

```sh
ssh -G lab-web
ssh -G -p 2200 lab-web
```

With `Port 22` in the example alias, the second command shows `port 2200`. Check the **target** port in the saved connection, not the bastion's port. Compare `hostname`, `user` and `proxyjump` too. `-G` shows OpenSSH settings, not an app import or a successful login.

Run a harmless read-only command such as `uptime` and confirm the intended server. If login fails, use the [connection checklist](https://nexusshell.app/en/guides/fix-mac-ssh-no-route-to-host/?utm_source=github-releases&utm_medium=repository&utm_campaign=first_session_202610). Do not assume OpenSSH aliases, external agents or another client's configuration migrate automatically.

- **Files:** use the [disposable SFTP test pack](sftp-transfer-check.md), upload to a new directory your account owns, download to another empty Mac directory, and verify against the original manifest. Successful SSH does not establish write permissions. External editing has additional remote-shell requirements; see [permission checks](sftp-write-permissions.md).
- **Files never appear after login:** use the [SFTP startup checklist and five-case offline experiment](sftp-startup-check.md) to separate EOF, an unavailable subsystem and unexpected protocol output before changing permissions.
- **Upload succeeds, but the website looks unchanged:** use the [publish-result checklist and local rehearsal](website-publish-check.md). Read back the exact remote file and inspect the actual web response before assuming a cache or re-uploading. Added November 2, 2026; the original checklist and trial dates are unchanged.
- **Docker:** inspect a container and bounded logs with the [read-only checklist](docker-disk-space-checklist.md). Server-side permissions still apply. Do not delete containers or volumes as a trial exercise.
- **Long-running work:** follow the [remote tmux rehearsal](remote-jobs.md) before trusting a job to a connection that may drop.

Inspect the result before calling the task complete. A trial badge, download or sign-in alone is not a completed server task. If your existing tools meet the need, keep them. If the workflow fits, [review website lifetime Pro](https://nexusshell.app/en/?utm_source=github-releases&utm_medium=repository&utm_campaign=first_session_202610#pricing).

## If you need help

If Shift symbols sometimes need two presses with Chinese or Japanese input active, check the website / Homebrew v1.7.10 fix and [terminal input checklist](terminal-input-check.md). It separates this issue from keyboard layout, password echo and pasted text.

Include app version, macOS version, installation channel, the failed step and a redacted error. Do not include SSH passwords, private keys, callback URLs, tokens or full terminal history. Check screenshots for hostnames, usernames and unrelated files. [Support options](https://nexusshell.app/en/contact?utm_source=github-releases&utm_medium=repository&utm_campaign=first_session_202610).

This is a source-checked checklist, not a fresh live-server, app GUI or purchase test. This document collects no account, server details or diagnostic upload.
