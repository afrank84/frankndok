# Automating GitHub Backups with Forgejo and USB Storage

Maintaining independent backups of source code is an important part of managing software projects. Although GitHub provides remote repository hosting, I wanted a local copy of my repositories that I could access independently of any external hosting provider.

My solution uses a self-hosted Forgejo instance, a Linux automation runner, and dedicated USB storage to automatically back up my GitHub repositories.

## Assumptions and Requirements

This tutorial assumes:

- A Linux server using systemd.
- A working Forgejo instance with Actions enabled.
- A configured automation runner.
- An external USB storage device.
- A GitHub account with repositories to back up.
- Basic familiarity with Linux, Git, and YAML.
- Administrative access for initial storage configuration.
- An ext4 filesystem for the example mount configuration.

The commands and configuration values shown throughout this article are generic examples. Actual infrastructure details, credentials, device identifiers, and internal network information have intentionally been omitted.

## Why I Chose USB Storage

USB storage provides several advantages for a self-hosted backup system:

- No additional subscription costs.
- Direct ownership of the backup data.
- Low power consumption.
- Easy storage replacement.
- Physical portability.
- Access to source code without an internet connection.

An external USB SSD is preferable to a conventional flash drive for frequent automated backups because of its generally better performance and write endurance.

## System Architecture

The backup process follows a straightforward architecture:

```text
GitHub Repositories
        |
        | GitHub API and Git
        v
Forgejo Actions
        |
        v
Linux Automation Runner
        |
        v
Dedicated USB Storage
```

Forgejo manages scheduling and execution. The runner communicates with GitHub, discovers repositories, and stores local Git mirrors on the external drive.

The USB drive does not need to be exposed to the internet or operate as a network storage service.

## How the Automation Works

Rather than manually configuring a mirror for every repository, my workflow discovers repositories through the GitHub API.

During each scheduled execution, the workflow:

1. Verifies that the correct USB filesystem is mounted.
2. Checks available storage and write permissions.
3. Authenticates with GitHub.
4. Retrieves the list of accessible repositories owned by the authenticated account.
5. Creates mirrors of newly discovered repositories.
6. Updates existing repository mirrors.
7. Reports the outcome through Forgejo Actions.

This approach automatically includes newly created repositories without requiring additional workflow configuration.

## The Problem with Desktop USB Mounting

One problem I encountered was that a scheduled backup failed even though the USB drive had not been physically removed.

The workflow correctly detected that the expected filesystem was unavailable and stopped before writing backup data.

Linux desktop environments often manage removable storage through user-session services. This can introduce problems when a machine reboots, a user logs out, or an automated process runs independently of a desktop session.

For unattended backups, the operating system should manage the storage device directly.

## Configuring Persistent USB Storage

### Identify the filesystem

Use the following command to identify connected storage devices:

```bash
lsblk -o NAME,SIZE,FSTYPE,LABEL,UUID,MOUNTPOINTS
```

Locate the intended backup filesystem and record its UUID.

Unlike device names such as `/dev/sdb1`, a filesystem UUID generally remains consistent across system reboots.

### Create a dedicated mount point

```bash
sudo mkdir -p /mnt/backup-storage
sudo chmod 0555 /mnt/backup-storage
```

The restrictive permissions help prevent an unprivileged backup process from writing to the underlying system disk when the USB filesystem is absent.

### Configure systemd automatic mounting

Back up the existing filesystem configuration:

```bash
sudo cp /etc/fstab /etc/fstab.backup
```

Edit the configuration:

```bash
sudoedit /etc/fstab
```

Add an entry similar to the following:

```text
UUID=YOUR-FILESYSTEM-UUID /mnt/backup-storage ext4 defaults,nofail,nodev,nosuid,noexec,x-systemd.automount,x-systemd.device-timeout=10s 0 2
```

These settings provide several benefits:

| Option | Purpose |
|---|---|
| UUID | Identifies the intended filesystem |
| nofail | Allows the server to boot without the USB drive |
| nodev | Disables device-file interpretation |
| nosuid | Disables set-user-ID and set-group-ID execution behavior |
| noexec | Prevents direct execution of programs from the filesystem |
| x-systemd.automount | Mounts the filesystem when accessed |
| x-systemd.device-timeout | Limits how long systemd waits for the device |

This example uses ext4. Other filesystems may require different ownership, permission, and filesystem-check options.

Do not format an existing backup drive simply to match this example.

### Activate automatic mounting

```bash
sudo systemctl daemon-reload

sudo systemctl start "$(systemd-escape \
  --path --suffix=automount /mnt/backup-storage)"
```

Access the directory to trigger the mount:

```bash
ls /mnt/backup-storage
```

Verify that the expected filesystem is mounted:

```bash
findmnt -o TARGET,SOURCE,FSTYPE,UUID \
  --target /mnt/backup-storage
```

### Configure backup permissions

After confirming the correct filesystem is mounted, create a dedicated backup directory:

```bash
sudo install -d -m 0700 \
  -o RUNNER_USER \
  -g RUNNER_GROUP \
  /mnt/backup-storage/repositories
```

Replace the placeholder account and group with the appropriate automation runner identity.

The runner should not require administrator privileges to perform routine backups.

## Configuring Forgejo Actions

I use Forgejo Actions to manage scheduled backups, monitor execution, and review failures remotely.

The workflow is stored inside a dedicated automation repository:

```text
.forgejo/
└── workflows/
    └── github-backup.yml
```

This keeps the backup configuration under version control and allows changes to be reviewed before deployment.

### Authentication

The workflow requires a GitHub personal access token with sufficient read access to the repositories being backed up.

The token is stored using Forgejo Actions secrets.

For example:

```yaml
env:
  GH_TOKEN: ${{ secrets.GITHUB_BACKUP_TOKEN }}
```

The token should have the minimum permissions necessary for repository discovery and cloning.

Administrator passwords, private keys, and authentication tokens should never be committed directly into workflow files.

### Scheduling

Forgejo supports scheduled and manually triggered workflows.

```yaml
name: GitHub Repository Backup

on:
  workflow_dispatch:
  schedule:
    - cron: '0 3 * * *'

jobs:
  backup:
    runs-on: linux
```

The schedule shown is illustrative and uses 03:00 UTC.

Manual execution is particularly useful when testing configuration changes or investigating backup failures remotely.

### Verifying the USB filesystem

Before performing any backup operations, the workflow verifies the mounted filesystem.

```bash
USB_MOUNT="/mnt/backup-storage"
EXPECTED_UUID="YOUR-FILESYSTEM-UUID"

# Trigger automatic mounting
if ! ls "$USB_MOUNT" >/dev/null; then
  echo "ERROR: Backup storage is unavailable"
  exit 1
fi

# Verify filesystem identity
ACTUAL_UUID=$(findmnt -n -o UUID \
  --target "$USB_MOUNT")

if [ "$ACTUAL_UUID" != "$EXPECTED_UUID" ]; then
  echo "ERROR: Unexpected backup filesystem"
  exit 1
fi

BACKUP_DIR="$USB_MOUNT/repositories"

if [ ! -w "$BACKUP_DIR" ]; then
  echo "ERROR: Backup directory is not writable"
  exit 1
fi
```

Checking only whether a directory exists is insufficient. If the USB drive is unavailable, that directory may still exist on the server's internal filesystem.

Verifying the filesystem UUID prevents the backup from silently writing to the wrong storage device.

### Discovering GitHub repositories

The workflow uses the authenticated GitHub API endpoint:

```text
https://api.github.com/user/repos
```

The implementation handles pagination so that accounts with more than 100 repositories can be backed up.

New repositories are automatically discovered during subsequent executions.

### Creating repository mirrors

For repositories that have not previously been backed up, the workflow uses:

```bash
git clone --mirror \
  https://github.com/OWNER/REPOSITORY.git \
  REPOSITORY.git
```

For repositories that already exist locally:

```bash
git -C REPOSITORY.git remote update --prune
```

A Git mirror preserves Git objects and references, including branches, tags, and commit history, without requiring a checked-out working directory.

Authentication for private repositories is supplied securely at runtime.

### Containerized execution

My automation approach avoids installing unnecessary dependencies directly on the runner host.

Backup tooling can be executed inside a Podman container with the verified backup directory explicitly provided as a volume.

The host remains responsible for mounting and verifying the physical storage device, while the container performs GitHub API requests and Git operations.

This separates storage administration from application execution and keeps the runner environment cleaner.

## Handling Backup Failures

An automated backup should fail safely rather than continue under unexpected conditions.

Useful safeguards include:

- Verifying the filesystem UUID.
- Checking available storage.
- Checking write permissions.
- Preventing overlapping backup executions.
- Verifying storage availability between repository operations.
- Reporting failed Git operations.
- Returning a nonzero exit status when a backup fails.
- Periodically checking repository integrity.

Forgejo Actions provides execution logs that allow failures to be investigated without physically accessing the machine.

Diagnostic output should avoid exposing credentials, internal network addresses, unnecessary hardware identifiers, or other sensitive infrastructure information.

## Restoring a Repository

A local Git mirror can be used to recreate a working repository.

```bash
git clone /mnt/backup-storage/repositories/REPOSITORY.git
```

It can also be pushed to a new, empty remote repository:

```bash
git -C REPOSITORY.git push --mirror \
  https://example.com/OWNER/REPOSITORY.git
```

Use mirror pushes carefully. They can overwrite or delete references on the destination repository.

Periodically testing restoration is important because a successful backup execution does not necessarily guarantee that the stored data is recoverable.

## Limitations of Git Mirrors

Git mirrors are useful for preserving source code, but they are not complete GitHub account backups.

Additional procedures are required to preserve:

- Issues and discussions.
- Pull request metadata.
- Release attachments.
- GitHub Actions artifacts.
- Git LFS objects.
- Repository settings.
- Packages and container images.

Mirror synchronization can also propagate deleted branches and rewritten history.

Historical snapshots using tools such as Restic or BorgBackup provide additional protection against destructive changes.

## Security Considerations

The backup system should follow several basic security principles:

- Use read-only GitHub credentials wherever possible.
- Store credentials in Forgejo Actions secrets.
- Restrict access to automation repositories.
- Avoid granting the runner unrestricted sudo permissions.
- Keep backup storage inaccessible from the public internet.
- Encrypt sensitive backup data where appropriate.
- Maintain an independent or offline backup copy.
- Avoid publishing actual infrastructure configuration and execution logs.

A permanently connected USB drive remains vulnerable to hardware failure, ransomware, accidental deletion, and compromise of the host machine.

For critical data, USB backups should form part of a broader 3-2-1 backup strategy.

## Conclusion

Using Forgejo Actions and dedicated USB storage provides an affordable way to maintain independent, automated copies of GitHub repositories.

The most important improvement is treating the USB drive as persistent server-managed storage rather than relying on desktop-managed removable storage.

By combining filesystem verification, automatic mounting, restricted permissions, repository discovery, and scheduled execution, the backup process can operate with minimal manual intervention.

The goal is to maintain ownership and recoverability of source code without introducing unnecessary infrastructure, subscriptions, or administrative overhead.
