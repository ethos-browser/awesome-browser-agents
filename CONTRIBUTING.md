# Contributing

Thanks for helping keep this list accurate. Pull requests for additions, corrections and removals are all welcome.

## What belongs here

An entry is a tool, service, dataset, paper or article about AI agents that use a web browser. To be listed it must:

- **Be publicly verifiable.** It needs a public page that describes the tool: a website, documentation or a repository. Readers should be able to check what it does without signing up. Invite-only or paid products are fine if that page exists; they get the `invite-only` tag.
- **Be live and maintained.** No dead links, no archived repositories, and no projects without a commit or release in the last 12 months unless they are a reference work (a benchmark or paper).
- **Be specific to browser agents.** General LLM frameworks, scrapers and test runners belong here only when browser control by agents is a primary use.
- **Be one line.** One factual sentence: what it is and what sets it apart. No marketing adjectives ("best", "revolutionary", "#1") and no pricing.

The list covers tools for building agents, not for evading detection, so tools built mainly to disguise automated browsers, manage disguised browser profiles or solve CAPTCHAs are out of scope.

Vendors may add their own products; say so in the pull request.

## How to add an entry

Entries live in [`data/list.yaml`](data/list.yaml). `README.md` is generated from it, so do not edit the README by hand.

1. Add the entry to the right section. Within a section, put it near comparable tools; there is no alphabetical rule.

   ```yaml
   - name: Example Browser
     url: https://example.com
     repo: example/example-browser # optional, GitHub owner/name; adds a stars badge
     license: Apache-2.0           # optional, SPDX id
     desc: Hosted Chromium sessions for agents with live view and saved profiles.
     tags: [hosted, free-tier]     # optional, from the `tags` list at the top of the file
   ```

2. Run `bun run build` ([Bun](https://bun.sh)) and commit both files.
3. Open a pull request with a one-line reason the entry belongs.

CI rejects a pull request whose README does not match the data, whose description is missing a final period, or whose tags are unknown. A weekly job checks every link and opens an issue for any that break.

## Removing or correcting an entry

If a link is dead, a project was renamed, or a description is wrong, open a pull request or an issue. Vendors can ask for their own entry to be corrected or removed.
