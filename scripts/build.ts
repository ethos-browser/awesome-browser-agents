// Generates README.md from data/list.yaml.
//   bun run build        write README.md
//   bun run build:check  exit 1 if README.md is stale or the data breaks a rule

type Entry = {
  name: string
  url: string
  desc: string
  repo?: string
  license?: string
  tags?: string[]
}
type Section = { title: string; intro?: string; entries: Entry[] }
type List = { tags: Record<string, string>; sections: Section[] }

const root = new URL('..', import.meta.url).pathname
const data = Bun.YAML.parse(await Bun.file(`${root}data/list.yaml`).text()) as List

function validate(list: List): string[] {
  const errors: string[] = []
  const seen = new Map<string, string>()
  for (const section of list.sections) {
    for (const e of section.entries) {
      const at = `${section.title} › ${e.name}`
      if (!e.name || !e.url || !e.desc) errors.push(`${at}: name, url and desc are required`)
      if (!/^https:\/\//.test(e.url)) errors.push(`${at}: url must be https`)
      if (e.desc && !/[.)]$/.test(e.desc)) errors.push(`${at}: desc must end with a period`)
      if (e.desc && e.desc.length > 180) errors.push(`${at}: desc over 180 characters`)
      if (e.repo && !/^[\w.-]+\/[\w.-]+$/.test(e.repo)) errors.push(`${at}: repo must be owner/name`)
      for (const t of e.tags ?? []) if (!(t in list.tags)) errors.push(`${at}: unknown tag "${t}"`)
      const key = e.url.replace(/\/$/, '').toLowerCase()
      if (seen.has(key)) errors.push(`${at}: duplicate url (also ${seen.get(key)})`)
      seen.set(key, at)
    }
  }
  return errors
}

// GitHub's heading anchor: lowercase, punctuation dropped, spaces to hyphens.
const slug = (s: string) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-')

const md = (s: string) => s.replace(/([[\]])/g, '\\$1')

function line(e: Entry): string {
  const meta: string[] = []
  if (e.repo)
    meta.push(
      `[![GitHub stars](https://img.shields.io/github/stars/${e.repo}?style=flat-square&label=%E2%98%85&color=555)](https://github.com/${e.repo})`,
    )
  for (const t of e.tags ?? []) if (t !== 'paper') meta.push(`\`${t}\``)
  if (e.license) meta.push(`\`${e.license}\``)
  return `- [${md(e.name)}](${e.url}) - ${e.desc}${meta.length ? ` ${meta.join(' ')}` : ''}`
}

function render(list: List): string {
  const count = list.sections.reduce((n, s) => n + s.entries.length, 0)
  const toc = list.sections.map((s) => `- [${s.title}](#${slug(s.title)})`).join('\n')
  const legend = Object.entries(list.tags)
    .filter(([t]) => t !== 'paper')
    .map(([t, d]) => `\`${t}\` ${d.replace(/\.$/, '').replace(/^./, (c) => c.toLowerCase())}`)
    .join(' · ')
  const body = list.sections
    .map((s) =>
      [`## ${s.title}`, s.intro ? `\n${s.intro}\n` : '', s.entries.map(line).join('\n')].join('\n'),
    )
    .join('\n\n**[⬆ back to top](#contents)**\n\n')

  return `<!-- Generated from data/list.yaml by scripts/build.ts. Edit the data, not this file. -->

# Awesome Browser Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of browsers, browser infrastructure, frameworks, benchmarks and research for AI agents that use the web.

AI browser agents read web pages and act in a real browser: they click, type, sign in and finish tasks. This list covers the whole stack behind them: browsers for AI agents (cloud and headless browsers built for LLM agents), browser agent frameworks, MCP servers, computer-use models, consumer agentic browsers, auth and session persistence, human-in-the-loop controls, observability, benchmarks, protocols and papers. ${count} entries, each checked by hand and link-checked weekly.

Maintained by the team behind [Ethos](https://ethos-browser.com). For an overview of how these categories fit together, see [The browser agent stack: what 160+ tools actually cover](https://ethos-browser.com/blog/mapping-the-browser-agent-stack). Corrections and additions are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md).

**Tags:** ${legend}. Star counts are live badges.

## Contents

${toc}
- [Contributing](#contributing)

${body}

## Contributing

Additions and corrections are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), edit \`data/list.yaml\` and run \`bun run build\`.

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)

To the extent possible under law, the contributors have waived all copyright and related rights to this list. Made by [Celados](https://celados.com).
`
}

const errors = validate(data)
if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

const out = render(data)
const path = `${root}README.md`
if (process.argv.includes('--check')) {
  const current = await Bun.file(path).text().catch(() => '')
  if (current !== out) {
    console.error('README.md is out of date with data/list.yaml. Run `bun run build` and commit the result.')
    process.exit(1)
  }
  console.log('README.md is up to date.')
} else {
  await Bun.write(path, out)
  console.log(`Wrote README.md (${data.sections.reduce((n, s) => n + s.entries.length, 0)} entries).`)
}
