# Docker says “no space left”: a Mac operator's checklist

Start with the [interactive disk-space checklist and full Docker workflow](https://nexusshell.app/en/guides/troubleshoot-remote-docker-from-mac/?utm_source=github-releases&utm_medium=repository&utm_campaign=docker_disk_202609#docker-says-no-space-left-locate-the-full-filesystem). It provides read-only checks for a Linux Docker host, without uploading logs or connecting to your server. No Nexus Shell account is needed to use the checklist.

SSH into the intended host. Confirm its Docker client targets the daemon on that same host before comparing results; a Docker context or DOCKER_HOST override may target another machine.

```sh
hostname
docker info --format 'daemon={{.Name}} root={{.DockerRootDir}} driver={{.Driver}}'
df -h
df -i
docker system df
```

| Observation | Next check |
| --- | --- |
| Relevant filesystem has no free bytes | Match the exact failing path to its mount; identify the application, logs, backups or Docker objects consuming it. |
| Free bytes but no available inodes | Investigate the owner of many small files and its retention policy. Filesystem-specific accounting can differ. |
| Hypervisor has space but VM/LXC is full | Inspect the guest's allocation and mounted filesystem. Spare pool capacity is not automatically available inside the guest. |
| Docker reports reclaimable space | Review `docker system df -v` and ownership. Unattached volumes or stopped containers may contain needed recovery data. |
| Bytes and inodes both look available | Recheck the path, daemon and failure time; investigate quotas, tmpfs and separate storage. An inotify watch-limit error is not a disk-full diagnosis. |

Docker Engine 29+ fresh installations normally use a containerd image store. Image/snapshot storage may be under `/var/lib/containerd` while volumes and other daemon data remain under `/var/lib/docker`; custom configurations and upgraded installations differ. Check the actual setup. A bind mount can point to another filesystem outside both paths.

Do not delete Docker's directories, blindly prune volumes, or truncate a database file. Select a targeted retention, log-rotation or expansion plan after identifying ownership and backup needs. Verify the same filesystem and the actual application afterwards; freed space alone does not prove recovery.

The commands inspect state, but their output can reveal hostnames, paths and image names. Review before sharing. This document has not reproduced disk exhaustion on a customer server and does not prescribe a universal disk size or automatic resize.

## Which filesystem backs a nested container path?

If a write to `/data/cache/index.db` fails, checking free space on the disk behind `/data` can miss the problem. On the authorized daemon host, inspect just the container's mounts (replace `your-container`; keep paths private):

```sh
docker inspect --type container --format '{{json .Mounts}}' your-container
```

Use the resolved path **inside the container**. Match a destination exactly or at a directory boundary, then choose the deepest match, regardless of listing order. Suppose `/data` binds to `/srv/app`, `/data/cache` binds to `/mnt/fast`, and the two additional mounts below are present:

| Failed path | Where to check |
| --- | --- |
| `/data/cache/index.db` | `/mnt/fast/index.db` on the daemon host, not the parent bind. |
| `/data/cache-old/index.db` | `/srv/app/cache-old/index.db`. The hyphen is not a directory boundary. |
| `/data/cache/tmp/part` with tmpfs at `/data/cache/tmp` | Check that tmpfs and its limit inside the container, not the bind disk. |
| `/data/uploads/photo.jpg` with a volume at `/data/uploads` | Identify the volume and driver. Don't infer a host path from the parent bind. |
| `/database/index.db` | None of these mounts matches. Check the actual container filesystem and writable layer. |

For a bind, check the mapped file or its nearest existing parent on the **daemon host**, e.g. `df -h -- /mnt/fast` and `df -i -- /mnt/fast`. Symlinks or additional submounts can change the answer; verify the effective mount inside the container before acting.

[Try seven offline examples](../examples/check-docker-mounts.mjs) with `node examples/check-docker-mounts.mjs` from the repository root. No server connection required. See Docker's [bind mounts](https://docs.docker.com/engine/storage/bind-mounts/) and [storage types](https://docs.docker.com/engine/storage/).

## Continue from your Mac

Nexus Shell combines terminal, Docker inspection, monitoring and SFTP for repeated server maintenance. It is not an automatic storage-cleanup or hypervisor-management tool. Apple Silicon and macOS 14.2+ are required; Docker, monitoring and SFTP need Pro or an eligible trial. Basic SSH is free for personal, non-commercial use.

[Website Pro](https://nexusshell.app/en/?utm_source=github-releases&utm_medium=repository&utm_campaign=docker_disk_202609#pricing) costs US$24.99 for lifetime access. Existing lifetime owners keep their benefits. The [Mac App Store version](https://nexusshell.app/pricing.md) offers lifetime Pro or an auto-renewing annual subscription at regional prices. You can buy through Apple without a Nexus Shell account. The two Mac editions manage purchases and data separately; connection profiles do not migrate automatically. Agent Bridge is only available on Mac via the website or Homebrew.

Sources: [Docker disk usage](https://docs.docker.com/reference/cli/docker/system/df/), [daemon storage](https://docs.docker.com/engine/daemon/), [pruning boundaries](https://docs.docker.com/engine/manage-resources/pruning/) and [GNU df](https://www.man7.org/linux/man-pages/man1/df.1.html).
