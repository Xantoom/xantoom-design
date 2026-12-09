# Updating a project to the latest design system

When the user asks to update a project, or to apply the latest design system to it, the result is first an **audit of
that project**: every change the new version asks for, and every rule it does not follow yet. Then the changes, once the
user has said yes.

## 1. Gather

1. Commands, from the project's root: `bunx github:Xantoom/xantoom-design audit` (on a machine with a checkout of the
   design system, `bun <checkout>/scripts/cli.ts audit`). It prints what changed since the installed version, what breaks
   the rules, the files that redraw a component, and the stylesheets loaded for nothing. It changes nothing.
2. The project's own rules (`AGENTS.md`). They win over the design system's; a conflict is a question for the user.
3. The project running: each main page, as [review.md](review.md) says. Half of what matters is only visible there.

## 2. Judge

Go through every entry and open the code it names. For each one, one verdict with its reason:

- **Change**: what is wrong here, what it becomes, which files.
- **Not concerned**: the change touches something this project does not have.
- **Keep**: an exception the content justifies, with its reason written in the code (`x-lint-ignore <rule>: <reason>`)
  or in `package.json` (`"xantoom-design": { "off": { "<rule>": "<reason>" } }`). Not a way to silence a rule that is
  merely tedious.

A file named like a component is a lead, not a fault: read it. It is a copy if the design system's component could take
its place; it is fine if it only adapts data. Look also for the opposite: something this project does better than the
design system, or that two projects now share. Propose it for xantoom-design.

## 3. Report

The whole audit goes in the message, in the user's language, before anything changes:

- the version installed and the latest;
- the changes, the most visible to a user first, each with its place (`file:line`), what it becomes and why;
- the local copies to replace and what is deleted with them;
- what is kept, with its reason;
- what could not be checked;
- what could move into the design system.

Then ask once whether to apply it, all or in part.

## 4. Apply

In this order, the project's checks passing after each step, one commit each: the version and what it removed, the
components replaced (delete the old ones and their styles), the rules, the pages. Add `xantoom-design lint` to the
project's checks if it is not there. Look at every page touched again. End with what changed, and the lint and audit
run once more.
