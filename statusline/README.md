# statusline

Configurable Claude Code statusline: project and branch, model and effort, context, cache hit rate, cost, rate limits, MCP servers and agents. Empty sections are hidden.

Install: `/plugin install statusline@duyet-claude-plugins`, then `/statusline:setup`.

- `/statusline:setup`, `/statusline:config`, `/statusline:status`, `/statusline:disable`.
- Config: `~/.claude/statusline.config.json`. Presets in `scripts/templates/`. Field reference in `skills/statusline-workflow/SKILL.md`.
- Subagent rows: a mod (`hooks/register.ts`) shows each subagent's model and token count, for example `haiku 5.5 · 100K tokens · Check docs`. It needs a Claude Code version with mods (built on 2.1.336) and no setup. Test: `claude plugin test statusline`.
- Requires Claude Code, Python 3.8+, and git.
