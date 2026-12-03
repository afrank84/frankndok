---
title: Common Linux Commands
description: A beginner's guide to navigating, searching, and troubleshooting from the Linux terminal, with a hands-on Bash exercise.
tags: [linux]
---

Open a terminal and use this guide to find files, inspect their contents, and answer basic questions about your Linux system. The examples assume Bash on Linux. The practice session uses files you create in a temporary directory and requires no administrator access.

## Navigate directories

| Command | What it does |
| --- | --- |
| `pwd` | Prints the full path to your current directory. |
| `ls -lah` | Lists files with details, including hidden entries (`-a`) and readable sizes (`-h`, with `-l`). |
| `cd ~/Downloads` | Opens the Downloads directory in your home directory, if it exists. |
| `cd ..` | Moves up to the parent directory. |
| `cd -` | Returns to your previous working directory. |

An absolute path starts at `/`, as in `/etc/os-release`. A relative path starts from your current directory, as in `reports/today.txt`. Quote paths that contain spaces, such as `cd "Project Notes"`.

## Edit, search, and copy practice files

Paste the first block into Bash to start a practice session. Keep using the same terminal for the remaining blocks. If either setup command prints an error, stop before running the file commands.

```bash
practice_dir=$(mktemp -d) && cd "$practice_dir"
```

Create two files inside a directory called `logs`:

```bash
mkdir logs
printf '%s\n' 'INFO started' 'ERROR disk full' 'INFO finished' > logs/app.log
touch logs/notes.txt
```

`mkdir` creates a directory, and `touch` creates an empty file or updates an existing file's timestamps. The shell operator `>` writes output to a file and replaces any existing contents. Use `>>` to append.

```bash
cat logs/app.log
head -n 1 logs/app.log
tail -n 1 logs/app.log
grep -n 'ERROR' logs/app.log
find logs -type f -name '*.log'
```

- `cat` prints the whole file. For longer files, use `less logs/app.log` and press `q` to quit.
- `head` and `tail` show the first and last lines. With `-n 1`, they show one line each.
- `grep -n` prints matching lines with line numbers. Here it prints `2:ERROR disk full`.
- `find` searches under `logs`. Here `-type f` limits the results to regular files and `-name '*.log'` matches filenames ending in `.log`. The quotes pass the pattern to `find` so it can check each directory it visits.

A pipe (`|`) sends the output of one command into the next. Count the matching lines by piping `grep` into `wc -l`:

```bash
grep 'ERROR' logs/app.log | wc -l
```

The result is `1`. To copy, rename, and protect the log copy:

```bash
cp -i logs/app.log logs/app-copy.log
mv -i logs/app-copy.log logs/archive.log
chmod u=rw,go= logs/archive.log
ls -l logs/archive.log
```

`cp` copies the file, and `mv` renames it in place here. The `-i` option prompts if the destination already exists. The `chmod` example grants the owner read and write permissions and clears permissions for the group and others. The permission field starts with `-rw-------`. Use `id` to see your user ID and group memberships.

To clean up, run the following commands and answer each removal prompt. `rm` typically bypasses the desktop trash. `rmdir` removes only empty directories, so any files you added will prevent the corresponding directory from being removed.

```bash
rm -i logs/app.log logs/archive.log logs/notes.txt
rmdir logs
cd "$practice_dir" && cd .. && rmdir "$practice_dir"
```

## Check system resources

| Question | Command | What to look for |
| --- | --- | --- |
| Which filesystem is running out of space? | `df -h` | The `Use%` column shows how full each mounted filesystem is. |
| How much space does this directory use? | `du -sh .` | A single human-readable total for the current directory. |
| How much memory can applications use? | `free -h` | The `available` column estimates how much RAM is available for new applications without swapping. |
| Which processes are active? | `ps -ef` | A snapshot with process IDs (PIDs) and command lines. |
| What is using CPU or memory right now? | `top` | A live view of processes and resource use. Press `q` to exit. |
| Which distribution am I running? | `cat /etc/os-release` | The distribution name and version. |

If you need to stop a process you own, identify its PID with `ps -ef`, then run `kill PID` with that number. The default signal, `SIGTERM`, requests that the process terminate and gives it a chance to clean up. Double-check the PID before sending the signal.

## Check basic connectivity

| Command | What it tells you |
| --- | --- |
| `ip -brief address` | Which interfaces are present and which IP addresses they have. |
| `ip route` | Which routes the system knows about, including the default gateway when one is configured. |
| `ping -c 4 example.com` | Whether the host responds to up to four ICMP echo requests. A firewall can block these requests while normal web traffic still works. |
| `curl -I https://example.com` | The HTTP response headers, including the status code, if DNS resolution and the connection succeed. Some servers handle HEAD requests differently from GET requests. |

## Find help and software

Use `man ls` to open the manual, `ls --help` for a short option summary, and `help cd` for Bash's built-in commands. Use `command -v curl` to see whether Bash can find `curl`. Minimal Linux installations may omit tools such as `man`, `less`, or `curl`.

Package tools vary by distribution. Try `apt search curl` on Ubuntu or Debian, `dnf search curl` on Fedora, or `pacman -Ss curl` on Arch Linux. These commands search package metadata. Installing or removing system packages modifies the machine and generally requires administrator privileges.
