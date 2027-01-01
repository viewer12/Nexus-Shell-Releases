# Reach an internal SSH server through a jump host on Mac

By the Nexus Shell developer · September 30, 2026 · Route checks updated December 27, 2026

A jump host carries the connection to the target; it is not the target's login account. Keep the bastion and destination host, user, port and key separate. Test this route only on systems you are authorized to access. An SSH policy that disallows forwarding cannot be bypassed by choosing another GUI client.

## Configure the two endpoints separately

Save the example in a new file such as `nexus-jump-example.conf`, replace every placeholder with your approved settings, and review it. It is not an instruction to overwrite `~/.ssh/config`. The example addresses are reserved for documentation.

```sshconfig
Host example-jump
  HostName 192.0.2.10
  User gateway
  Port 2222
  IdentityFile ~/.ssh/your-existing-jump-key
  IdentitiesOnly yes

Host example-target
  HostName 198.51.100.20
  User developer
  Port 2200
  IdentityFile ~/.ssh/your-existing-target-key
  IdentitiesOnly yes
  ProxyJump example-jump

Host *
  ForwardAgent no
```

The target address must be reachable from the bastion, not necessarily directly from the Mac. These are two SSH endpoints, not a local forwarded database port. ProxyJump does not require copying the target private key to the bastion or enabling agent forwarding. An external key agent may need its own supported selector; do not export keys merely to fit this file example.

Inspect both configurations from the Mac:

```sh
ssh -G -F ./nexus-jump-example.conf example-jump
ssh -G -F ./nexus-jump-example.conf example-target
```

Check hostname, user, port, identityfile, identitiesonly, forwardagent and proxyjump. A target's IdentityFile does not configure the jump host's identity. `-G` evaluates settings and exits, not a successful login. Only evaluate trusted configs: `Match exec` can run local commands. This standalone file has no Include or Match rules.

## Why does the alias work but the IP loses the jump host?

In the example above, `Host example-target` matches the name you type. `HostName` tells OpenSSH where that alias points. Typing the IP instead does not select the alias block just because both resolve to the same address.

With the **unchanged sample** saved in a trusted directory, compare these local evaluations. Keep `-G` in all three commands; no login is needed.

```sh
ssh -G -F ./nexus-jump-example.conf example-target
ssh -G -F ./nexus-jump-example.conf 198.51.100.20
ssh -G -F ./nexus-jump-example.conf -p 2200 198.51.100.20
```

| Destination argument | Final address | Port | Jump host | Target key from the alias |
| --- | --- | --- | --- | --- |
| Alias | 198.51.100.20 | 2200 | example-jump | Selected |
| IP | 198.51.100.20 | 22 | Not set | Not selected |
| IP with the same port | 198.51.100.20 | 2200 | Not set | Not selected |

**Matching the port alone does not restore the route.** If the approved route requires a bastion, stop before connecting. Compare the working alias with the saved destination in Nexus Shell: check the target account, port and key, then verify the selected jump connection in **Network Routing**. Do not change the server or copy a key to the bastion to fix a local selection mismatch.

These results are for this sample, not every IP. Other matching rules can change the result. [Offline results](fixtures/jump-host-alias-result.json) use equivalent `lab-*` names and dummy key paths; they do not test an import or a live connection. See [OpenSSH Host matching](https://man.openbsd.org/ssh_config#Host).

## Why do both aliases show the same user or port?

If both aliases unexpectedly resolve to the same account or port, look for an earlier matching block such as `Host *`. OpenSSH takes the first matching value for `User` and `Port`. In a disposable copy, try putting those defaults after the specific aliases. Keep the original intact.

We evaluated the same example with a wildcard block setting `User fallback`, `Port 22` and one additional `IdentityFile`. Only the block order changed.

| Order | Jump user : port | Target user : port | Identity files per alias |
| --- | --- | --- | --- |
| Defaults first | fallback : 22 | fallback : 22 | 2 |
| Defaults last | gateway : 2222 | developer : 2200 | 2 |

**Check every `IdentityFile` line.** Unlike the user and port, multiple identity paths can accumulate, even with `IdentitiesOnly yes`. Moving the wildcard block does not remove an extra key. If a key belongs to only one alias, scope it to that alias in your test copy and check both outputs again. A configured path does not mean the key exists or was accepted.

After replacing and reviewing the placeholders, connect with `ssh -v -F ./nexus-jump-example.conf example-target`. Verify each host fingerprint through a trusted source before accepting it. Exit the session after the intended check. Do not share unredacted verbose logs.

## Identify the failing stage

| Result | Next check |
| --- | --- |
| Cannot connect/authenticate to the jump host | Its address, SSH port, user and key, from the Mac |
| Jump login works; forwarding reports administratively prohibited | Administrator's effective forwarding policy, destination restrictions and any host security policy; do not disable them |
| Forwarding reports refused/timeout/no route | Bastion-to-target address, port, listener and network path; a direct Mac TCP probe is not equivalent |
| Target rejects the public key | The destination account and identity selection, separately from bastion credentials |
| Target terminal opens but SFTP fails | [Check the SFTP destination and port](sftp-startup-check.md#check-the-port-before-retrying), then the target subsystem. Investigate file permissions only after the listing or file request starts. |

Do not infer a SELinux problem from this text alone, raise authentication limits, turn off host-key checking, or open the target SSH port to the world as a default repair. A successful bastion login is not proof that direct-tcpip forwarding or target login is allowed.

## Use the same jump route for SFTP

With the reviewed, **personalized** config above, run `sftp -F ./nexus-jump-example.conf example-target` from your Mac. The alias already sets the target port (2200 in the sample) and selects the jump host (2222). Do not substitute the jump port for the target port. If you normally specify a port on the command line, SSH uses `-p` but SFTP uses **`-P`**.

Verify both host fingerprints before accepting new keys. At the `sftp>` prompt, try `pwd`, then `ls` in an authorized directory and `bye`. A listing tests read access, not permission to upload. No file transfer is needed for this check.

## Keep the approved route in Nexus Shell

**Importing an existing setup?** In the [Mac website or Homebrew release 1.10.0](https://github.com/viewer12/Nexus-Shell-Releases/releases/tag/v1.10.0), use **Connections → Import** for hosts, keys and jump hosts from `~/.ssh/config`. The standalone example above is not that file. Compare the two saved connections with the effective settings of your own trusted configuration: host, user, port and intended identity for each, then the target's jump selection. Resolve differences before connecting. The OpenSSH test does not verify how the app interprets every directive.

**Setting it up manually?** Save the jump server as a connection. Create or edit the destination using the target's own host, port and account, select **Network Routing → Via jump host**, choose the saved jump connection and review the route preview.

In either case, start a terminal on the intended target, confirm its identity and run a read-only check such as `uptime`. Then [verify a small authorized file transfer](sftp-transfer-check.md) separately if you need SFTP.

This setup was checked in the released v1.7.7 connection-form source, not a fresh GUI or real-bastion test. A saved app connection is not a promise that arbitrary OpenSSH config, external agents, Teleport certificates, RouterOS file semantics or corporate MFA policies are interchangeable.

Nexus Shell runs on Apple Silicon/macOS 14.2+. Personal non-commercial SSH has a free tier; SFTP and other Pro tools require Pro or an eligible trial. [Download and current website lifetime pricing](https://nexusshell.app/en/?utm_source=github-releases&utm_medium=repository&utm_campaign=jump_host_202609#pricing). The Mac App Store offers lifetime and auto-renewing annual Pro, without Agent Bridge; purchases/data are managed separately. [Check mobile access and store options](https://nexusshell.app/pricing.md).

## Reproduce the configuration check

Review and run [verify-jump-host-config.mjs](../examples/verify-jump-host-config.mjs) with Node.js and OpenSSH: `node examples/verify-jump-host-config.mjs`. It evaluates a temporary config with documentation addresses and nonexistent keys using `ssh -G -F`, then removes the fixture. No server session or real credentials are needed. See the [original nine checks](fixtures/jump-host-config-result.json) and the [expanded 15 checks including both wildcard orders](fixtures/jump-host-defaults-result.json), run with OpenSSH 10.3p1. See also the OpenSSH rules for [option order](https://man.openbsd.org/ssh_config#DESCRIPTION) and [IdentityFile](https://man.openbsd.org/ssh_config#IdentityFile).

Sources: [OpenSSH ProxyJump and per-host configuration](https://man.openbsd.org/ssh_config#ProxyJump), [OpenSSH forwarding controls](https://man.openbsd.org/sshd_config#AllowTcpForwarding). For other failures, use the [Mac connection checklist](https://nexusshell.app/en/guides/fix-mac-ssh-no-route-to-host/?utm_source=github-releases&utm_medium=repository&utm_campaign=jump_host_202609#connecting-through-a-jump-host).
