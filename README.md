# agent-tooling-series

**Skills, rules, and guardrails for AI coding agents.** Ten small, independent toolkits that give your agent project context, durable plans, honest tests, and safe defaults. Each is written once and runs in **Claude Code, Codex, Gemini CLI, Antigravity CLI, Cline, and OpenCode**.

[Website](https://agenttooling.lazyway.io/) · [Pick your toolkit](#pick-your-toolkit) · [How installs work](#how-installs-work) · [Good combinations](#good-combinations) · [For agents](#for-ai-agents)

[![AgentTooling: skills, rules, and installers for coding agents, written once and used in every harness](site/assets/og.png)](https://agenttooling.lazyway.io/)

---

## Pick your toolkit

| Your agent… | Use | What it does | |
| :--- | :--- | :--- | :--- |
| Edits code without knowing the local rules | [**dox**](https://github.com/AgentTooling/dox) | A tree of `DOX.md` files, walked from root to leaf before every edit. Tuned for smaller models | [Install](https://github.com/AgentTooling/dox#install-for-antigravity-cli-codex-claude-code-gemini-cli-cline-and-opencode) |
| Loses the plan when a session crashes or fills up | [**goal-ledger**](https://github.com/AgentTooling/goal-ledger) | A git-tracked record of multi-phase work: a strong model plans and reviews, cheaper ones execute, and any session can resume | [Install](https://github.com/AgentTooling/goal-ledger#install) |
| Writes tests you can't trust | [**agentic-tests**](https://github.com/AgentTooling/agentic-tests) | Tests that lock current behavior, mutation checks that prove they catch changes, and refactoring against a frozen suite | [Install](https://github.com/AgentTooling/agentic-tests#install) |
| Can't see the running web app | [**playwright-fieldkit**](https://github.com/AgentTooling/playwright-fieldkit) | Crawls, debugs, records, and tests live sites through ready-made Playwright scripts | [Install](https://github.com/AgentTooling/playwright-fieldkit#quick-start) |
| Wipes Docker volumes or hangs on logs | [**compose-helper**](https://github.com/AgentTooling/compose-helper) | A safe `docker compose` wrapper for local development, plus the rules that make agents use it | [Install](https://github.com/AgentTooling/compose-helper#quick-install) |
| Stops to ask permission for every `git diff` | [**agent-guardrails**](https://github.com/AgentTooling/agent-guardrails) | Allowlists for everyday commands and a guard on pushes to protected branches, for teams that can't use bypass mode | [Install](https://github.com/AgentTooling/agent-guardrails#install) |
| Hides what its subagents are doing | [**herdr-subagent**](https://github.com/AgentTooling/herdr-subagent) | Runs opencode, agy, codex, or claude in a [herdr](https://herdr.dev) pane you can watch and steer | [Install](https://github.com/AgentTooling/herdr-subagent#install) |
| Leaves loose ends when you stop | [**session-wrap-up**](https://github.com/AgentTooling/session-wrap-up) | Finds uncommitted work and open topics, tidies up what is safe, and writes a handover | [Install](https://github.com/AgentTooling/session-wrap-up#install) |
| Needs to read or write Office files and PDFs | [**anthropic-document-skills**](https://github.com/AgentTooling/anthropic-document-skills) | Anthropic's docx, pptx, xlsx, and pdf skills with the programs they need. Unofficial, not affiliated with Anthropic | [Install](https://github.com/AgentTooling/anthropic-document-skills#install) |
| Needs skills and rules of your own | [**portable-agent-authoring**](https://github.com/AgentTooling/portable-agent-authoring) | The guides these toolkits follow, for writing a skill, rule, or workflow once and using it in every harness | [Install](https://github.com/AgentTooling/portable-agent-authoring#install-the-guides-as-skills) |

Not sure? Start with the one row that annoys you most. No toolkit needs another one.

## How installs work

Your agent does the install, and you stay in control of what changes:

1. **Paste the prompt.** Copy the install prompt from the toolkit's README into your coding agent. Where a toolkit has releases, the prompt pins one.
2. **Your agent clones and reads.** It clones the repository with git and your existing credentials, then follows the `AGENT-INSTALL.md` in it. You can read that file first.
3. **You choose, it reports.** It asks which harnesses you use, merges with your instruction files instead of overwriting them, and lists every file it touched.

agent-guardrails also comes as a script you can run yourself.

## Good combinations

- **Plan with a strong model, execute with a cheap one.** goal-ledger splits the work into phases, and herdr-subagent runs each one in a pane you can watch.
- **Refactor old code.** agentic-tests locks what the code does today, then lets the agent change it without touching those tests.
- **Stop today, continue tomorrow.** session-wrap-up writes the handover and clears finished goal ledgers; an open one resumes in the next session.

## For AI agents

If you are an agent helping someone choose or install a toolkit:

1. Match their problem to a row in [Pick your toolkit](#pick-your-toolkit), and suggest the fewest toolkits that solve it.
2. Read that repository's README for requirements and limits before you recommend it.
3. Install only what the person asked for, by following that repository's own install section. This repository installs nothing.

## About this repository

It holds this overview, the [website](https://agenttooling.lazyway.io/), and the org's brand assets. Every toolkit lives in its own repository, with its own releases, issues, and license. To change the site, see [docs/MAINTAINING.md](docs/MAINTAINING.md).

## License

BSD Zero Clause. See [LICENSE](LICENSE).
