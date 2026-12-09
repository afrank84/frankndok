---
description: Learn how to use OpenAI Codex for a small repository change, from choosing where it runs to reviewing the diff and opening a pull request.
---

# Getting Started with Codex

OpenAI Codex is a coding agent that can read a repository, edit files, and run commands in its working environment. You can use it to explain unfamiliar code, investigate a failing build, write documentation, or implement a focused change. A good first task is a README correction. You can describe what should change in a sentence and verify the result in a small diff.

## Choose where Codex runs

Use the CLI when you already have a local checkout and want to work from your terminal. It can use your local development tools, subject to your sandbox and approval settings. For a task you want Codex to run in the background, use Codex cloud. Connect GitHub, select the repository and branch, and make sure the cloud environment can install the project's dependencies and run its checks. You can review the resulting changes and open a pull request from the task when the repository connection allows it. [Codex quickstart](https://learn.chatgpt.com/docs/quickstart) · [Codex cloud](https://learn.chatgpt.com/docs/cloud)

## Make a small change with the CLI

If you use npm, install the CLI with the command below. The official CLI guide lists other installation options. [Codex CLI](https://learn.chatgpt.com/docs/codex/cli)

```bash
npm install -g @openai/codex
```

From the root of your local checkout, check for existing edits and launch Codex. If the working tree has changes you want to keep separate, start from a clean checkout or worktree.

```bash
git status --short
codex
```

Follow the sign-in prompts on your first run. Then give Codex a task with a file to inspect, a clear scope, and a check to run. Here's a prompt for a Docusaurus repo like this one.

```text
Check whether the local setup steps in README.md match package.json
and .node-version. Fix any mismatches in README.md only. Run the
production build if dependencies are available. Summarize the diff
and report the build result. Leave the changes uncommitted for review.
```

For an investigation, you can ask a question before authorizing edits. For example, ask Codex to trace a failing command to the script that runs it, cite the relevant files, and explain what it would check next.

## Review the work before opening a PR

Run these from the repository root after the task finishes.

```bash
git status --short
git diff --stat
git diff --check
git diff
```

Use `git status --short` to spot new files, since plain `git diff` omits untracked files. Read the changed instructions and check them against the project. For a docs site, look at the generated page after the build and try its links. If a check was skipped or failed, record that in the PR description so reviewers know what was verified.

Once the diff matches the task, commit it on a branch and open a pull request using your usual GitHub workflow. Include why the change was needed and the command you used to verify it.

## Give Codex project instructions

Put recurring repository guidance in an `AGENTS.md` file. Good entries include the build command, where new docs belong, and which directories contain generated files. Codex can also read instructions from nested directories, so a subproject can document its own workflow. [How Codex reads AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

For example, a docs repo might use these instructions.

```markdown
# Repository instructions

- Put DevOps guides under docs/devops/ in the matching topic directory.
- Use the Node.js version in .node-version and install with npm ci.
- Run npm run build for docs changes and report the result.
```

Use `~/.codex/config.toml` for personal CLI defaults. Use a trusted project's `.codex/config.toml` when a supported setting belongs with that project. Keep task-specific details in the prompt so the shared instructions stay short. [Codex configuration](https://learn.chatgpt.com/docs/config-file/config-basic)
