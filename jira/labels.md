# Nom Nom - Jira Label Conventions

Using uniform labels allows for accurate backlog filtering, quick search queries, and cleaner metrics reporting in Jira.

## Label Architecture

| Label | Scope / Meaning |
| :--- | :--- |
| `nom-nom` | Applied to all issues within this project repository |
| `sprint-plan` | Applied to planning elements scheduled for Sprint release iterations |
| `sprint-1` to `sprint-12` | Designates specific sprint assignments for quick filtering |
| `backlog` | Unscheduled items marked for future sprint planning |
| `task` | Standard development execution tasks |
| `subtask` | Component implementation details attached to parent Stories |
| `story` | Agile User Stories representing features from user perspectives |
| `bug` | Defects discovered during unit testing or QA stages |
| `epic` | Project-level milestones tracking roadmap epics |
| `ui` | Frontend rendering, designs, layout alignments, or animation tasks |
| `db` | Database queries, Prisma schemas, migrations, or database setup |
| `api` | Server actions, route handlers, webhooks, or API requests |