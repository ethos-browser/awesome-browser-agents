<!-- Generated from data/list.yaml by scripts/build.ts. Edit the data, not this file. -->

# Awesome Browser Agents [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of browsers, browser infrastructure, frameworks, benchmarks and research for AI agents that use the web.

AI browser agents read web pages and act in a real browser: they click, type, sign in and finish tasks. This list covers the whole stack behind them: browsers for AI agents (cloud and headless browsers built for LLM agents), browser agent frameworks, MCP servers, computer-use models, consumer agentic browsers, auth and session persistence, human-in-the-loop controls, observability, benchmarks, protocols and papers. 168 entries, each checked by hand and link-checked weekly.

Maintained by the team behind [Ethos](https://ethos-browser.com). For an overview of how these categories fit together, see [The browser agent stack: what 160+ tools actually cover](https://ethos-browser.com/blog/mapping-the-browser-agent-stack). Corrections and additions are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md).

**Tags:** `hosted` managed service · `self-hosted` runs on your own machines or cloud · `open-source` source code is public under an OSI-approved license · `source-available` source is public under a non-OSI license (SSPL, ELv2, PolyForm) · `free-tier` hosted plan with free usage · `invite-only` access by application or waitlist. Star counts are live badges.

## Contents

- [Cloud browser infrastructure](#cloud-browser-infrastructure)
- [Browser engines and automation libraries](#browser-engines-and-automation-libraries)
- [Agent frameworks](#agent-frameworks)
- [MCP servers and CLIs](#mcp-servers-and-clis)
- [Computer-use models and APIs](#computer-use-models-and-apis)
- [Consumer agentic browsers](#consumer-agentic-browsers)
- [Extensions](#extensions)
- [Auth, credentials and session persistence](#auth-credentials-and-session-persistence)
- [Human-in-the-loop and approvals](#human-in-the-loop-and-approvals)
- [Observability, recording and replay](#observability-recording-and-replay)
- [Benchmarks and evals](#benchmarks-and-evals)
- [Protocols and standards](#protocols-and-standards)
- [Papers](#papers)
- [Articles and talks](#articles-and-talks)
- [Related lists](#related-lists)
- [Contributing](#contributing)

## Cloud browser infrastructure

Managed browsers that an agent or script drives over CDP, Playwright, Puppeteer or a vendor SDK.

- [Browserbase](https://www.browserbase.com) - Serverless headless Chrome with session recording, live view, persistent contexts and a Playwright/Puppeteer-compatible endpoint. `hosted` `free-tier`
- [Steel](https://steel.dev) - Browser API for agents with session reuse, live view and replays; the core browser server is open source. [![GitHub stars](https://img.shields.io/github/stars/steel-dev/steel-browser?style=flat-square&label=%E2%98%85&color=555)](https://github.com/steel-dev/steel-browser) `hosted` `self-hosted` `open-source` `free-tier` `Apache-2.0`
- [Hyperbrowser](https://www.hyperbrowser.ai) - Cloud browsers with session APIs, scraping endpoints and hosted agents (Browser Use, Claude and OpenAI computer use). `hosted` `free-tier`
- [Kernel](https://www.kernel.sh) - Browsers-as-a-service with fast cold starts, persistent profiles, live view and replays; the browser images are open source. [![GitHub stars](https://img.shields.io/github/stars/kernel/kernel-images?style=flat-square&label=%E2%98%85&color=555)](https://github.com/kernel/kernel-images) `hosted` `open-source` `free-tier` `Apache-2.0`
- [Anchor Browser](https://anchorbrowser.io) - Cloud browsers for agentic workflows with authenticated profiles, live view and a task API. `hosted` `free-tier`
- [Airtop](https://www.airtop.ai) - Cloud browsers controlled with natural-language prompts, with profile persistence and live view for human takeover. `hosted` `free-tier`
- [Browserless](https://www.browserless.io) - Headless Chrome, Firefox and WebKit in Docker or as a hosted service, with REST APIs and BrowserQL. [![GitHub stars](https://img.shields.io/github/stars/browserless/browserless?style=flat-square&label=%E2%98%85&color=555)](https://github.com/browserless/browserless) `hosted` `self-hosted` `source-available` `free-tier` `SSPL-1.0`
- [Browser Use Cloud](https://cloud.browser-use.com) - Hosted browsers and agent runs from the Browser Use team, with an API, live preview and saved profiles. `hosted` `free-tier`
- [Notte](https://www.notte.cc) - Cloud browser sessions, hosted agents, credential vaults and agent identities, with a source-available framework. [![GitHub stars](https://img.shields.io/github/stars/nottelabs/notte?style=flat-square&label=%E2%98%85&color=555)](https://github.com/nottelabs/notte) `hosted` `source-available` `free-tier` `SSPL-1.0`
- [Cloudflare Browser Run](https://developers.cloudflare.com/browser-run/) - Headless Chrome on Cloudflare's network, driven from Workers via Puppeteer, Playwright or REST endpoints. `hosted` `free-tier`
- [Amazon Bedrock AgentCore Browser](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/browser-tool.html) - Managed, isolated browser runtime for agents on AWS with live view and session recording. `hosted`
- [E2B Desktop](https://e2b.dev) - Cloud sandboxes with a full graphical desktop and browser for computer-use agents. [![GitHub stars](https://img.shields.io/github/stars/e2b-dev/desktop?style=flat-square&label=%E2%98%85&color=555)](https://github.com/e2b-dev/desktop) `hosted` `open-source` `free-tier` `Apache-2.0`
- [AIO Sandbox](https://github.com/agent-infra/sandbox) - Docker image bundling a browser, shell, file system, VS Code Server and MCP endpoints for agents. [![GitHub stars](https://img.shields.io/github/stars/agent-infra/sandbox?style=flat-square&label=%E2%98%85&color=555)](https://github.com/agent-infra/sandbox) `self-hosted` `open-source` `Apache-2.0`
- [Cua](https://cua.ai) - Open-source sandboxes, drivers and SDKs for computer-use agents across macOS, Linux and Windows. [![GitHub stars](https://img.shields.io/github/stars/trycua/cua?style=flat-square&label=%E2%98%85&color=555)](https://github.com/trycua/cua) `hosted` `self-hosted` `open-source` `MIT`

**[⬆ back to top](#contents)**

## Browser engines and automation libraries

The layer agents sit on. Most agent frameworks wrap one of these.

- [Playwright](https://playwright.dev) - Cross-browser automation for Chromium, Firefox and WebKit with auto-waiting, tracing and accessibility snapshots. [![GitHub stars](https://img.shields.io/github/stars/microsoft/playwright?style=flat-square&label=%E2%98%85&color=555)](https://github.com/microsoft/playwright) `open-source` `Apache-2.0`
- [Puppeteer](https://pptr.dev) - Node.js API for Chrome and Firefox over CDP and WebDriver BiDi. [![GitHub stars](https://img.shields.io/github/stars/puppeteer/puppeteer?style=flat-square&label=%E2%98%85&color=555)](https://github.com/puppeteer/puppeteer) `open-source` `Apache-2.0`
- [Selenium](https://www.selenium.dev) - WebDriver-based automation with bindings for Java, Python, C#, Ruby and JavaScript. [![GitHub stars](https://img.shields.io/github/stars/SeleniumHQ/selenium?style=flat-square&label=%E2%98%85&color=555)](https://github.com/SeleniumHQ/selenium) `open-source` `Apache-2.0`
- [WebdriverIO](https://webdriver.io) - Node.js automation framework over WebDriver and WebDriver BiDi. [![GitHub stars](https://img.shields.io/github/stars/webdriverio/webdriverio?style=flat-square&label=%E2%98%85&color=555)](https://github.com/webdriverio/webdriverio) `open-source` `MIT`
- [chromedp](https://github.com/chromedp/chromedp) - Drives Chrome from Go over the Chrome DevTools Protocol with no external dependencies. [![GitHub stars](https://img.shields.io/github/stars/chromedp/chromedp?style=flat-square&label=%E2%98%85&color=555)](https://github.com/chromedp/chromedp) `open-source` `MIT`
- [Rod](https://go-rod.github.io) - Go driver for CDP with a high-level API and helpers for concurrency and iframes. [![GitHub stars](https://img.shields.io/github/stars/go-rod/rod?style=flat-square&label=%E2%98%85&color=555)](https://github.com/go-rod/rod) `open-source` `MIT`
- [Lightpanda](https://lightpanda.io) - Headless browser written in Zig for automation and agents, with a CDP server and low memory use. [![GitHub stars](https://img.shields.io/github/stars/lightpanda-io/browser?style=flat-square&label=%E2%98%85&color=555)](https://github.com/lightpanda-io/browser) `open-source` `hosted` `AGPL-3.0`
- [chrome-headless-shell](https://developer.chrome.com/blog/chrome-headless-shell) - Standalone build of Chrome's old headless mode, lighter than full Chrome for automation workloads. `open-source`
- [Crawlee](https://crawlee.dev) - Node.js and Python library for crawling and browser automation with queues, retries and session pools. [![GitHub stars](https://img.shields.io/github/stars/apify/crawlee?style=flat-square&label=%E2%98%85&color=555)](https://github.com/apify/crawlee) `open-source` `Apache-2.0`
- [Browser4](https://github.com/platonai/Browser4) - JVM browser automation platform with an agent harness, CLI and large-scale extraction. [![GitHub stars](https://img.shields.io/github/stars/platonai/Browser4?style=flat-square&label=%E2%98%85&color=555)](https://github.com/platonai/Browser4) `open-source` `Apache-2.0`

**[⬆ back to top](#contents)**

## Agent frameworks

Libraries that turn a model into an agent that reads pages and acts in a browser.

- [Browser Use](https://browser-use.com) - Python framework that lets LLMs control a Playwright/CDP browser using DOM extraction and vision. [![GitHub stars](https://img.shields.io/github/stars/browser-use/browser-use?style=flat-square&label=%E2%98%85&color=555)](https://github.com/browser-use/browser-use) `open-source` `MIT`
- [Stagehand](https://www.stagehand.dev) - TypeScript and Python SDK that mixes code with natural-language `act`, `extract` and `observe` primitives. [![GitHub stars](https://img.shields.io/github/stars/browserbase/stagehand?style=flat-square&label=%E2%98%85&color=555)](https://github.com/browserbase/stagehand) `open-source` `MIT`
- [Skyvern](https://www.skyvern.com) - Vision-and-LLM workflow automation for browser tasks, with a workflow builder and a hosted cloud. [![GitHub stars](https://img.shields.io/github/stars/Skyvern-AI/skyvern?style=flat-square&label=%E2%98%85&color=555)](https://github.com/Skyvern-AI/skyvern) `open-source` `hosted` `AGPL-3.0`
- [Magnitude](https://github.com/magnitudedev/browser-agent) - Vision-first browser agent framework that uses visually grounded models for interaction and testing. [![GitHub stars](https://img.shields.io/github/stars/magnitudedev/browser-agent?style=flat-square&label=%E2%98%85&color=555)](https://github.com/magnitudedev/browser-agent) `open-source` `Apache-2.0`
- [Midscene.js](https://midscenejs.com) - Vision-driven UI automation for web, Android and iOS with natural-language actions and assertions. [![GitHub stars](https://img.shields.io/github/stars/web-infra-dev/midscene?style=flat-square&label=%E2%98%85&color=555)](https://github.com/web-infra-dev/midscene) `open-source` `MIT`
- [Page Agent](https://github.com/alibaba/page-agent) - JavaScript agent that runs inside the page and controls its UI from natural-language instructions. [![GitHub stars](https://img.shields.io/github/stars/alibaba/page-agent?style=flat-square&label=%E2%98%85&color=555)](https://github.com/alibaba/page-agent) `open-source` `MIT`
- [HyperAgent](https://github.com/hyperbrowserai/HyperAgent) - Playwright extension that adds AI actions and an autonomous task mode. [![GitHub stars](https://img.shields.io/github/stars/hyperbrowserai/HyperAgent?style=flat-square&label=%E2%98%85&color=555)](https://github.com/hyperbrowserai/HyperAgent) `open-source` `AGPL-3.0`
- [AgentQL](https://www.agentql.com) - Query language and SDKs that locate elements and extract data by meaning rather than selectors. [![GitHub stars](https://img.shields.io/github/stars/tinyfish-io/agentql?style=flat-square&label=%E2%98%85&color=555)](https://github.com/tinyfish-io/agentql) `open-source` `hosted` `MIT`
- [Amazon Nova Act](https://nova.amazon.com/act) - AWS service and Python SDK for building browser agents from small, reliable steps. [![GitHub stars](https://img.shields.io/github/stars/aws/nova-act?style=flat-square&label=%E2%98%85&color=555)](https://github.com/aws/nova-act) `hosted` `Apache-2.0`
- [Agent-E](https://github.com/EmergenceAI/Agent-E) - Hierarchical planner-and-navigator web agent built on AutoGen and Playwright. [![GitHub stars](https://img.shields.io/github/stars/EmergenceAI/Agent-E?style=flat-square&label=%E2%98%85&color=555)](https://github.com/EmergenceAI/Agent-E) `open-source` `MIT`
- [Eko](https://github.com/FellouAI/eko) - JavaScript framework for agentic workflows that run in the browser, an extension or Node.js. [![GitHub stars](https://img.shields.io/github/stars/FellouAI/eko?style=flat-square&label=%E2%98%85&color=555)](https://github.com/FellouAI/eko) `open-source` `MIT`
- [Libretto](https://github.com/cashew-labs/libretto) - Toolkit for generating and maintaining deterministic browser automations with AI. [![GitHub stars](https://img.shields.io/github/stars/cashew-labs/libretto?style=flat-square&label=%E2%98%85&color=555)](https://github.com/cashew-labs/libretto) `open-source` `MIT`
- [Workflow Use](https://github.com/browser-use/workflow-use) - Records browser workflows once and replays them deterministically, with an agent as fallback. [![GitHub stars](https://img.shields.io/github/stars/browser-use/workflow-use?style=flat-square&label=%E2%98%85&color=555)](https://github.com/browser-use/workflow-use) `open-source` `AGPL-3.0`
- [CUAWright](https://github.com/microsoft/CUAWright) - Minimal browser and desktop agent framework from Microsoft Research for long-horizon tasks. [![GitHub stars](https://img.shields.io/github/stars/microsoft/CUAWright?style=flat-square&label=%E2%98%85&color=555)](https://github.com/microsoft/CUAWright) `open-source` `MIT`
- [MagenticLite](https://github.com/microsoft/magentic-ui) - Microsoft Research's experimental human-centered agent for the browser and local files, formerly Magentic-UI. [![GitHub stars](https://img.shields.io/github/stars/microsoft/magentic-ui?style=flat-square&label=%E2%98%85&color=555)](https://github.com/microsoft/magentic-ui) `open-source` `MIT`
- [OpenBrowser](https://github.com/billy-enrizky/openbrowser-ai) - Direct-CDP browser automation harness with a CodeAgent loop executing Python in a persistent namespace. [![GitHub stars](https://img.shields.io/github/stars/billy-enrizky/openbrowser-ai?style=flat-square&label=%E2%98%85&color=555)](https://github.com/billy-enrizky/openbrowser-ai) `open-source` `MIT`

**[⬆ back to top](#contents)**

## MCP servers and CLIs

Give coding agents and chat clients a browser as a tool.

- [Playwright MCP](https://github.com/microsoft/playwright-mcp) - MCP server that exposes Playwright through accessibility snapshots rather than screenshots. [![GitHub stars](https://img.shields.io/github/stars/microsoft/playwright-mcp?style=flat-square&label=%E2%98%85&color=555)](https://github.com/microsoft/playwright-mcp) `open-source` `Apache-2.0`
- [Playwright CLI](https://playwright.dev/docs/getting-started-cli) - Official token-efficient Playwright CLI and installable skills built for coding agents. [![GitHub stars](https://img.shields.io/github/stars/microsoft/playwright-cli?style=flat-square&label=%E2%98%85&color=555)](https://github.com/microsoft/playwright-cli) `open-source` `Apache-2.0`
- [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) - MCP server from the Chrome DevTools team for driving, debugging and profiling a live Chrome. [![GitHub stars](https://img.shields.io/github/stars/ChromeDevTools/chrome-devtools-mcp?style=flat-square&label=%E2%98%85&color=555)](https://github.com/ChromeDevTools/chrome-devtools-mcp) `open-source` `BSD-3-Clause`
- [agent-browser](https://github.com/vercel-labs/agent-browser) - Browser automation CLI for agents with compact snapshots and element refs. [![GitHub stars](https://img.shields.io/github/stars/vercel-labs/agent-browser?style=flat-square&label=%E2%98%85&color=555)](https://github.com/vercel-labs/agent-browser) `open-source` `Apache-2.0`
- [Browser Harness](https://github.com/browser-use/browser-harness) - Connects Claude Code, Codex or Cursor to your own signed-in Chrome. [![GitHub stars](https://img.shields.io/github/stars/browser-use/browser-harness?style=flat-square&label=%E2%98%85&color=555)](https://github.com/browser-use/browser-harness) `open-source` `MIT`
- [Browser MCP](https://browsermcp.io) - MCP server plus Chrome extension that automates your existing browser profile. [![GitHub stars](https://img.shields.io/github/stars/BrowserMCP/mcp?style=flat-square&label=%E2%98%85&color=555)](https://github.com/BrowserMCP/mcp) `open-source` `Apache-2.0`
- [Chrome MCP Server](https://github.com/hangwin/mcp-chrome) - Chrome extension that exposes browser control, tabs, history and semantic search over MCP. [![GitHub stars](https://img.shields.io/github/stars/hangwin/mcp-chrome?style=flat-square&label=%E2%98%85&color=555)](https://github.com/hangwin/mcp-chrome) `open-source` `MIT`
- [Playwriter](https://github.com/remorses/playwriter) - Chrome extension and CLI that let agents run Playwright snippets in your own browser. [![GitHub stars](https://img.shields.io/github/stars/remorses/playwriter?style=flat-square&label=%E2%98%85&color=555)](https://github.com/remorses/playwriter) `open-source` `MIT`
- [Firefox MCP](https://github.com/mozilla/firefox-mcp) - Mozilla's MCP server for browsing and debugging pages in Firefox. [![GitHub stars](https://img.shields.io/github/stars/mozilla/firefox-mcp?style=flat-square&label=%E2%98%85&color=555)](https://github.com/mozilla/firefox-mcp) `open-source` `Apache-2.0`
- [Selenium MCP](https://github.com/SeleniumHQ/mcp) - Official Model Context Protocol server from the Selenium project, exposing accessibility snapshots and element refs. [![GitHub stars](https://img.shields.io/github/stars/SeleniumHQ/mcp?style=flat-square&label=%E2%98%85&color=555)](https://github.com/SeleniumHQ/mcp) `open-source` `Apache-2.0`
- [OpenCLI](https://github.com/jackwener/OpenCLI) - Turns websites into CLI commands and drives a signed-in Chrome for coding agents. [![GitHub stars](https://img.shields.io/github/stars/jackwener/OpenCLI?style=flat-square&label=%E2%98%85&color=555)](https://github.com/jackwener/OpenCLI) `open-source` `Apache-2.0`
- [BrowserSkill](https://github.com/Tencent/BrowserSkill) - CLI and extension that let agents use your signed-in browser in background tabs. [![GitHub stars](https://img.shields.io/github/stars/Tencent/BrowserSkill?style=flat-square&label=%E2%98%85&color=555)](https://github.com/Tencent/BrowserSkill) `open-source` `MIT`
- [mcp-browser-use](https://github.com/Saik0s/mcp-browser-use) - MCP server that runs Browser Use agents and deep-research tasks. [![GitHub stars](https://img.shields.io/github/stars/Saik0s/mcp-browser-use?style=flat-square&label=%E2%98%85&color=555)](https://github.com/Saik0s/mcp-browser-use) `open-source` `MIT`
- [Browserbase Skills](https://github.com/browserbase/skills) - Agent skills that give coding agents web access through Browserbase. [![GitHub stars](https://img.shields.io/github/stars/browserbase/skills?style=flat-square&label=%E2%98%85&color=555)](https://github.com/browserbase/skills)

**[⬆ back to top](#contents)**

## Computer-use models and APIs

Models that read screenshots and emit clicks and keystrokes.

- [OpenAI computer use](https://platform.openai.com/docs/guides/tools-computer-use) - Computer-use tool in the Responses API, with a sample app for browser and desktop environments. `hosted`
- [Claude computer use](https://docs.claude.com/en/docs/agents-and-tools/tool-use/computer-use-tool) - Anthropic's computer-use tool for Claude models, with a reference Docker implementation. `hosted`
- [Gemini computer use](https://ai.google.dev/gemini-api/docs/computer-use) - Gemini API computer-use model and tool, with a reference browser agent. [![GitHub stars](https://img.shields.io/github/stars/google-gemini/computer-use-preview?style=flat-square&label=%E2%98%85&color=555)](https://github.com/google-gemini/computer-use-preview) `hosted`
- [Fara](https://github.com/microsoft/fara) - Microsoft's small open-weight computer-use models for web tasks. [![GitHub stars](https://img.shields.io/github/stars/microsoft/fara?style=flat-square&label=%E2%98%85&color=555)](https://github.com/microsoft/fara) `open-source` `MIT`
- [OpenCUA](https://opencua.xlang.ai) - Open framework, dataset and models for training computer-use agents. [![GitHub stars](https://img.shields.io/github/stars/xlang-ai/OpenCUA?style=flat-square&label=%E2%98%85&color=555)](https://github.com/xlang-ai/OpenCUA) `open-source` `MIT`
- [MolmoWeb](https://github.com/allenai/molmoweb) - Ai2's open web-agent models and training data. [![GitHub stars](https://img.shields.io/github/stars/allenai/molmoweb?style=flat-square&label=%E2%98%85&color=555)](https://github.com/allenai/molmoweb) `open-source` `Apache-2.0`
- [OmniParser](https://microsoft.github.io/OmniParser/) - Screen-parsing model that turns UI screenshots into structured elements for vision-only agents. [![GitHub stars](https://img.shields.io/github/stars/microsoft/OmniParser?style=flat-square&label=%E2%98%85&color=555)](https://github.com/microsoft/OmniParser) `open-source` `CC-BY-4.0`

**[⬆ back to top](#contents)**

## Consumer agentic browsers

End-user browsers and assistants with a built-in agent.

- [ChatGPT Atlas](https://chatgpt.com/atlas) - OpenAI's browser with ChatGPT built in and an agent mode that acts in tabs.
- [Comet](https://www.perplexity.ai/comet) - Perplexity's Chromium-based browser with an assistant that can take actions on pages.
- [Dia](https://www.diabrowser.com) - AI browser from The Browser Company with an assistant that works across tabs.
- [Copilot Mode in Edge](https://www.microsoft.com/en-us/edge/copilot-mode) - Edge mode in which Copilot can reason over open tabs and carry out actions.
- [Gemini in Chrome](https://gemini.google/overview/gemini-in-chrome/) - Gemini assistant built into Chrome, including agentic browsing.
- [Opera Neon](https://www.operaneon.com) - Opera's subscription agentic browser with built-in agents and MCP and CLI access for external agents.
- [BrowserOS](https://www.browseros.com) - Open-source Chromium fork with a built-in agent and support for local models. [![GitHub stars](https://img.shields.io/github/stars/browseros-ai/BrowserOS?style=flat-square&label=%E2%98%85&color=555)](https://github.com/browseros-ai/BrowserOS) `open-source` `AGPL-3.0`
- [Genspark AI Browser](https://www.genspark.ai/browser) - Chromium-based browser whose agent works in the user's signed-in tabs and asks before consequential steps.
- [Strawberry](https://strawberrybrowser.com) - Browser with AI companions that run research and sales tasks across sites.
- [Sigma](https://sigmabrowser.com) - AI browser with an agent for research and multi-step tasks.
- [ChatGPT agent](https://openai.com/index/introducing-chatgpt-agent/) - ChatGPT mode that uses its own virtual browser and terminal to finish tasks; successor to Operator.

**[⬆ back to top](#contents)**

## Extensions

Agents that live in the browser you already use.

- [Claude in Chrome](https://claude.com/chrome) - Anthropic's Chrome extension that lets Claude read, click and fill forms in the side panel.
- [Nanobrowser](https://nanobrowser.ai) - Multi-agent web automation in a Chrome extension, using your own model keys. [![GitHub stars](https://img.shields.io/github/stars/nanobrowser/nanobrowser?style=flat-square&label=%E2%98%85&color=555)](https://github.com/nanobrowser/nanobrowser) `open-source` `Apache-2.0`
- [rtrvr.ai](https://www.rtrvr.ai) - Extension and cloud agent that automates tasks and extracts data in the user's browser. `free-tier`
- [HARPA AI](https://harpa.ai) - Chrome extension combining an AI assistant with page monitoring and automation commands. `free-tier`
- [AIPex](https://github.com/AIPexStudio/AIPex) - Browser automation assistant as an extension, with no separate browser to install. [![GitHub stars](https://img.shields.io/github/stars/AIPexStudio/AIPex?style=flat-square&label=%E2%98%85&color=555)](https://github.com/AIPexStudio/AIPex) `open-source` `MIT`
- [Fuji-Web](https://github.com/normal-computing-oss/fuji-web) - Side-panel agent that completes tasks on the current site. [![GitHub stars](https://img.shields.io/github/stars/normal-computing-oss/fuji-web?style=flat-square&label=%E2%98%85&color=555)](https://github.com/normal-computing-oss/fuji-web) `open-source` `Apache-2.0`
- [Agent Browser Shield](https://github.com/pixiebrix/agent-browser-shield) - Extension with rules that keep a browsing agent away from risky pages and actions. [![GitHub stars](https://img.shields.io/github/stars/pixiebrix/agent-browser-shield?style=flat-square&label=%E2%98%85&color=555)](https://github.com/pixiebrix/agent-browser-shield) `source-available` `PolyForm-Shield-1.0.0`

**[⬆ back to top](#contents)**

## Auth, credentials and session persistence

Signing agents in, keeping them signed in, and letting sites know who they are.

- [Playwright authentication](https://playwright.dev/docs/auth) - Guide to saving and reusing signed-in browser state with `storageState`.
- [Browserbase Contexts](https://docs.browserbase.com/features/contexts) - Persist cookies, local storage and cache across Browserbase sessions.
- [Kernel profiles](https://www.kernel.sh/docs/browsers/profiles) - Save and reload browser profiles so agents stay signed in between sessions.
- [Steel credentials](https://docs.steel.dev/overview/credentials-api/overview) - Store site credentials that Steel injects into sessions without exposing them to the agent.
- [Skyvern credentials](https://www.skyvern.com/docs/credentials/introduction) - Password, 2FA and TOTP handling for Skyvern workflows, with password-manager integrations.
- [1Password Secure Agentic Autofill](https://1password.com/blog/closing-the-credential-risk-gap-for-browser-use-ai-agents) - Fills credentials into an agent's browser at the moment of login, with human approval, so the model never sees them.
- [Ethos](https://ethos-browser.com) - Chromium build on your own Macs that gives each agent a persistent signed-in persona, with approvals and live takeover, driven from a CLI. `invite-only`
- [Web Bot Auth](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/) - Cloudflare's implementation of HTTP message signatures that identify agent traffic to sites. [![GitHub stars](https://img.shields.io/github/stars/cloudflare/web-bot-auth?style=flat-square&label=%E2%98%85&color=555)](https://github.com/cloudflare/web-bot-auth) `open-source` `Apache-2.0`
- [Visa Trusted Agent Protocol](https://developer.visa.com/capabilities/trusted-agent-protocol) - Framework for merchants to recognise trusted AI agents and the consumer behind them at checkout.
- [Auth0 for AI Agents](https://auth0.com/ai) - User authentication, token vault and async authorization for agents acting on a user's behalf. `hosted` `free-tier`

**[⬆ back to top](#contents)**

## Human-in-the-loop and approvals

Watch a run, approve a risky step, or take the wheel.

- [Browserbase Live View](https://docs.browserbase.com/features/session-live-view) - Embeddable live view of a running session that a person can watch or control.
- [Kernel live view](https://www.kernel.sh/docs/browsers/live-view) - Shareable live view of a cloud browser for monitoring and manual takeover.
- [Hyperbrowser live view](https://docs.hyperbrowser.ai/sessions/live-view) - Embeddable live session view with optional user interaction.
- [gotoHuman](https://www.gotohuman.com) - Review inbox and API for approving or editing agent outputs before they act. `hosted` `free-tier`
- [Magentic-UI action guards](https://www.microsoft.com/en-us/research/blog/magentic-ui-an-experimental-human-centered-web-agent/) - Microsoft Research write-up on co-planning, co-tasking and approval guards for a browser agent.

**[⬆ back to top](#contents)**

## Observability, recording and replay

See what the agent saw and did, step by step.

- [rrweb](https://www.rrweb.io) - Records DOM mutations and replays web sessions as a lightweight, inspectable stream. [![GitHub stars](https://img.shields.io/github/stars/rrweb-io/rrweb?style=flat-square&label=%E2%98%85&color=555)](https://github.com/rrweb-io/rrweb) `open-source` `MIT`
- [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer) - Timeline of actions, DOM snapshots, network and console for a Playwright run. `open-source`
- [Chrome DevTools Recorder](https://developer.chrome.com/docs/devtools/recorder) - Records, replays and exports user flows from DevTools to Puppeteer scripts.
- [Puppeteer Replay](https://github.com/puppeteer/replay) - Library that replays and converts Chrome DevTools Recorder flows. [![GitHub stars](https://img.shields.io/github/stars/puppeteer/replay?style=flat-square&label=%E2%98%85&color=555)](https://github.com/puppeteer/replay) `open-source` `Apache-2.0`
- [Laminar](https://www.lmnr.ai) - Agent observability with browser session recordings synced to LLM traces. [![GitHub stars](https://img.shields.io/github/stars/lmnr-ai/lmnr?style=flat-square&label=%E2%98%85&color=555)](https://github.com/lmnr-ai/lmnr) `open-source` `hosted` `Apache-2.0`
- [Browserbase Session Replay](https://docs.browserbase.com/features/session-replay) - Replays of past sessions with logs and network events.
- [Kernel replays](https://www.kernel.sh/docs/browsers/replays) - Video recordings of cloud browser sessions for debugging agent runs.
- [Langfuse](https://langfuse.com) - Open-source LLM tracing, evals and prompt management, with integrations for browser agent frameworks. [![GitHub stars](https://img.shields.io/github/stars/langfuse/langfuse?style=flat-square&label=%E2%98%85&color=555)](https://github.com/langfuse/langfuse) `open-source` `hosted` `MIT`
- [AgentOps](https://www.agentops.ai) - SDK for agent session replays, cost tracking and failure analysis. [![GitHub stars](https://img.shields.io/github/stars/AgentOps-AI/agentops?style=flat-square&label=%E2%98%85&color=555)](https://github.com/AgentOps-AI/agentops) `open-source` `hosted` `MIT`
- [Arize Phoenix](https://phoenix.arize.com) - OpenTelemetry-based tracing and evaluation for LLM applications and agents. [![GitHub stars](https://img.shields.io/github/stars/Arize-ai/phoenix?style=flat-square&label=%E2%98%85&color=555)](https://github.com/Arize-ai/phoenix) `source-available` `Elastic-2.0`

**[⬆ back to top](#contents)**

## Benchmarks and evals

How well browser agents actually do, and how to measure it.

- [WebArena](https://webarena.dev) - Self-hosted replicas of e-commerce, forum, code and CMS sites with 812 long-horizon tasks. [![GitHub stars](https://img.shields.io/github/stars/web-arena-x/webarena?style=flat-square&label=%E2%98%85&color=555)](https://github.com/web-arena-x/webarena) `open-source` `Apache-2.0`
- [VisualWebArena](https://jykoh.com/vwa) - WebArena extension with tasks that require understanding images on the page. [![GitHub stars](https://img.shields.io/github/stars/web-arena-x/visualwebarena?style=flat-square&label=%E2%98%85&color=555)](https://github.com/web-arena-x/visualwebarena) `open-source` `MIT`
- [WebArena-Verified](https://github.com/ServiceNow/webarena-verified) - Audited version of WebArena with corrected tasks and deterministic evaluators. [![GitHub stars](https://img.shields.io/github/stars/ServiceNow/webarena-verified?style=flat-square&label=%E2%98%85&color=555)](https://github.com/ServiceNow/webarena-verified) `open-source` `Apache-2.0`
- [Mind2Web](https://osu-nlp-group.github.io/Mind2Web/) - Dataset of over 2,000 tasks across 137 real websites for generalist web agents. [![GitHub stars](https://img.shields.io/github/stars/OSU-NLP-Group/Mind2Web?style=flat-square&label=%E2%98%85&color=555)](https://github.com/OSU-NLP-Group/Mind2Web) `open-source` `MIT`
- [Online-Mind2Web](https://github.com/OSU-NLP-Group/Online-Mind2Web) - Live-website benchmark of 300 tasks with an LLM-as-judge evaluator. [![GitHub stars](https://img.shields.io/github/stars/OSU-NLP-Group/Online-Mind2Web?style=flat-square&label=%E2%98%85&color=555)](https://github.com/OSU-NLP-Group/Online-Mind2Web) `open-source` `MIT`
- [Mind2Web 2](https://osu-nlp-group.github.io/Mind2Web-2/) - Benchmark for long-horizon agentic search judged by task-specific agent judges. [![GitHub stars](https://img.shields.io/github/stars/OSU-NLP-Group/Mind2Web-2?style=flat-square&label=%E2%98%85&color=555)](https://github.com/OSU-NLP-Group/Mind2Web-2) `open-source` `MIT`
- [WebVoyager](https://github.com/MinorJerry/WebVoyager) - Multimodal web agent and benchmark of tasks on 15 popular live websites. [![GitHub stars](https://img.shields.io/github/stars/MinorJerry/WebVoyager?style=flat-square&label=%E2%98%85&color=555)](https://github.com/MinorJerry/WebVoyager) `open-source` `Apache-2.0`
- [BrowserGym](https://github.com/ServiceNow/BrowserGym) - Gym environment that unifies MiniWoB++, WebArena, WorkArena and other web benchmarks. [![GitHub stars](https://img.shields.io/github/stars/ServiceNow/BrowserGym?style=flat-square&label=%E2%98%85&color=555)](https://github.com/ServiceNow/BrowserGym) `open-source` `Apache-2.0`
- [AgentLab](https://github.com/ServiceNow/AgentLab) - Framework for building, running and comparing web agents on BrowserGym benchmarks. [![GitHub stars](https://img.shields.io/github/stars/ServiceNow/AgentLab?style=flat-square&label=%E2%98%85&color=555)](https://github.com/ServiceNow/AgentLab) `open-source` `Apache-2.0`
- [WorkArena](https://github.com/ServiceNow/WorkArena) - Knowledge-work tasks on the ServiceNow platform for evaluating enterprise web agents. [![GitHub stars](https://img.shields.io/github/stars/ServiceNow/WorkArena?style=flat-square&label=%E2%98%85&color=555)](https://github.com/ServiceNow/WorkArena) `open-source` `Apache-2.0`
- [MiniWoB++](https://miniwob.farama.org) - Over 100 small web-interaction environments for reinforcement learning and agent testing. [![GitHub stars](https://img.shields.io/github/stars/Farama-Foundation/MiniWoB-plusplus?style=flat-square&label=%E2%98%85&color=555)](https://github.com/Farama-Foundation/MiniWoB-plusplus) `open-source` `MIT`
- [WebShop](https://webshop-pnlp.github.io) - Simulated e-commerce site with 12,000 crowd-sourced shopping instructions. [![GitHub stars](https://img.shields.io/github/stars/princeton-nlp/WebShop?style=flat-square&label=%E2%98%85&color=555)](https://github.com/princeton-nlp/WebShop) `open-source` `MIT`
- [WebLINX](https://mcgill-nlp.github.io/weblinx/) - Conversational web-navigation benchmark with 100,000 interactions from expert demonstrations. [![GitHub stars](https://img.shields.io/github/stars/McGill-NLP/weblinx?style=flat-square&label=%E2%98%85&color=555)](https://github.com/McGill-NLP/weblinx) `open-source` `Apache-2.0`
- [WebChoreArena](https://webchorearena.github.io) - 532 tedious, memory-heavy tasks built on the WebArena sites. [![GitHub stars](https://img.shields.io/github/stars/WebChoreArena/WebChoreArena?style=flat-square&label=%E2%98%85&color=555)](https://github.com/WebChoreArena/WebChoreArena) `open-source` `Apache-2.0`
- [BrowseComp](https://openai.com/index/browsecomp/) - OpenAI benchmark of 1,266 hard-to-find facts that require persistent browsing.
- [OSWorld](https://os-world.github.io) - Real desktop environments for evaluating computer-use agents, including browser tasks. [![GitHub stars](https://img.shields.io/github/stars/xlang-ai/OSWorld?style=flat-square&label=%E2%98%85&color=555)](https://github.com/xlang-ai/OSWorld) `open-source` `Apache-2.0`
- [ClawBench](https://github.com/TIGER-AI-Lab/ClawBench) - Benchmark of everyday online tasks on live websites for browser agents. [![GitHub stars](https://img.shields.io/github/stars/TIGER-AI-Lab/ClawBench?style=flat-square&label=%E2%98%85&color=555)](https://github.com/TIGER-AI-Lab/ClawBench) `open-source` `Apache-2.0`
- [AgentRewardBench](https://agent-reward-bench.github.io) - Benchmark for how well LLM judges evaluate web-agent trajectories. [![GitHub stars](https://img.shields.io/github/stars/McGill-NLP/agent-reward-bench?style=flat-square&label=%E2%98%85&color=555)](https://github.com/McGill-NLP/agent-reward-bench)
- [REAL](https://www.realevals.xyz) - Deterministic replicas of popular websites for evaluating and training web agents.
- [HUD](https://github.com/hud-evals/hud-python) - SDK and platform for building agent environments and running browser and desktop evals. [![GitHub stars](https://img.shields.io/github/stars/hud-evals/hud-python?style=flat-square&label=%E2%98%85&color=555)](https://github.com/hud-evals/hud-python) `open-source` `hosted` `MIT`
- [Steel Leaderboard](https://leaderboard.steel.dev) - Steel's leaderboard of reported scores for browser, computer-use and coding agents.

**[⬆ back to top](#contents)**

## Protocols and standards

- [Chrome DevTools Protocol](https://chromedevtools.github.io/devtools-protocol/) - Low-level protocol for instrumenting, inspecting and driving Chromium; the transport under most agent stacks. [![GitHub stars](https://img.shields.io/github/stars/ChromeDevTools/devtools-protocol?style=flat-square&label=%E2%98%85&color=555)](https://github.com/ChromeDevTools/devtools-protocol)
- [WebDriver BiDi](https://w3c.github.io/webdriver-bidi/) - W3C bidirectional, cross-browser automation protocol that brings CDP-style events to WebDriver. [![GitHub stars](https://img.shields.io/github/stars/w3c/webdriver-bidi?style=flat-square&label=%E2%98%85&color=555)](https://github.com/w3c/webdriver-bidi)
- [WebDriver](https://w3c.github.io/webdriver/) - W3C standard for remote control of browsers over HTTP, implemented by every major browser.
- [Model Context Protocol](https://modelcontextprotocol.io) - Open protocol for connecting models to tools; the common way browsers are exposed to agents. [![GitHub stars](https://img.shields.io/github/stars/modelcontextprotocol/modelcontextprotocol?style=flat-square&label=%E2%98%85&color=555)](https://github.com/modelcontextprotocol/modelcontextprotocol)
- [WebMCP](https://webmachinelearning.github.io/webmcp/) - Proposed web API that lets pages expose structured tools to in-browser agents. [![GitHub stars](https://img.shields.io/github/stars/webmachinelearning/webmcp?style=flat-square&label=%E2%98%85&color=555)](https://github.com/webmachinelearning/webmcp)
- [Web Bot Auth draft](https://datatracker.ietf.org/doc/draft-meunier-web-bot-auth-architecture/) - IETF draft for cryptographically identifying automated clients with HTTP message signatures.
- [Agent Payments Protocol (AP2)](https://ap2-protocol.org) - Open protocol from Google and partners for agent-initiated payments with verifiable user mandates.
- [Agentic Commerce Protocol](https://www.agenticcommerce.dev) - Open standard from OpenAI and Stripe for agents completing purchases with merchants.
- [llms.txt](https://llmstxt.org) - Proposal for a Markdown file that gives LLMs a concise map of a site.

**[⬆ back to top](#contents)**

## Papers

- [WebGPT: Browser-assisted question-answering with human feedback](https://arxiv.org/abs/2112.09332) - OpenAI, 2021. Fine-tunes GPT-3 to answer questions with a text-based browser.
- [WebShop: Towards Scalable Real-World Web Interaction with Grounded Language Agents](https://arxiv.org/abs/2207.01206) - Princeton, 2022. Simulated shopping environment and agents trained with imitation and RL.
- [Mind2Web: Towards a Generalist Agent for the Web](https://arxiv.org/abs/2306.06070) - OSU, 2023. Dataset and MindAct baseline for generalizing across real websites.
- [WebArena: A Realistic Web Environment for Building Autonomous Agents](https://arxiv.org/abs/2307.13854) - CMU, 2023. Reproducible multi-site environment and benchmark for long-horizon web tasks.
- [A Real-World WebAgent with Planning, Long Context Understanding, and Program Synthesis](https://arxiv.org/abs/2307.12856) - Google DeepMind, 2023. Plans, summarizes HTML and writes Python to act on real sites.
- [Set-of-Mark Prompting Unleashes Extraordinary Visual Grounding in GPT-4V](https://arxiv.org/abs/2310.11441) - Microsoft, 2023. Labels interactive regions on screenshots, a technique most vision agents now use.
- [GPT-4V(ision) is a Generalist Web Agent, if Grounded](https://arxiv.org/abs/2401.01614) - OSU, 2024. SeeAct framework and the grounding gap for multimodal web agents.
- [WebVoyager: Building an End-to-End Web Agent with Large Multimodal Models](https://arxiv.org/abs/2401.13919) - Zhejiang University and Tencent, 2024. Screenshot-based agent evaluated on live websites.
- [Tree Search for Language Model Agents](https://arxiv.org/abs/2407.01476) - CMU, 2024. Best-first search at inference time improves web-agent success rates.
- [Agent Workflow Memory](https://arxiv.org/abs/2409.07429) - CMU and MIT, 2024. Agents induce reusable workflows from past runs and reuse them on new tasks.
- [AgentOccam: A Simple Yet Strong Baseline for LLM-Based Web Agents](https://arxiv.org/abs/2410.13825) - 2024. Shows that aligning observation and action spaces with the model matters more than added machinery.
- [WebRL: Training LLM Web Agents via Self-Evolving Online Curriculum Reinforcement Learning](https://arxiv.org/abs/2411.02337) - Tsinghua, 2024. Online RL with a self-generated curriculum for open-weight web agents.
- [Is Your LLM Secretly a World Model of the Internet? Model-Based Planning for Web Agents](https://arxiv.org/abs/2411.06559) - OSU, 2024. WebDreamer simulates action outcomes with an LLM before acting.
- [Magentic-One: A Generalist Multi-Agent System for Solving Complex Tasks](https://arxiv.org/abs/2411.04468) - Microsoft, 2024. Orchestrator with a dedicated web-surfer agent.
- [UI-TARS: Pioneering Automated GUI Interaction with Native Agents](https://arxiv.org/abs/2501.12326) - ByteDance, 2025. End-to-end GUI agent model trained on large-scale screenshots and traces.
- [An Illusion of Progress? Assessing the Current State of Web Agents](https://arxiv.org/abs/2504.01382) - OSU, 2025. Re-evaluates web agents on live sites and finds much lower success than reported.
- [EIA: Environmental Injection Attack on Generalist Web Agents for Privacy Leakage](https://arxiv.org/abs/2409.11295) - 2024. Hidden page elements trick web agents into leaking user data.
- [Attacking Vision-Language Computer Agents via Pop-ups](https://arxiv.org/abs/2411.02391) - 2024. Adversarial pop-ups divert computer-use agents from their tasks.
- [WASP: Benchmarking Web Agent Security Against Prompt Injection Attacks](https://arxiv.org/abs/2504.18575) - Meta, 2025. Prompt-injection benchmark for web agents in realistic environments.
- [OpenCUA: Open Foundations for Computer-Use Agents](https://arxiv.org/abs/2508.09123) - HKU and others, 2025. Open data, tooling and models for computer-use agents.
- [Fara-7B: An Efficient Agentic Model for Computer Use](https://arxiv.org/abs/2511.19663) - Microsoft, 2025. A 7B model trained on synthetic web trajectories for on-device computer use.
- [MolmoWeb2: Advancing Open Visual Web Agents with Reinforcement Learning](https://arxiv.org/abs/2612.27067) - Ai2, 2026. Open visual web agent trained with reinforcement learning and fully released data and recipes.

**[⬆ back to top](#contents)**

## Articles and talks

- [Developing a computer use model](https://www.anthropic.com/news/developing-computer-use) - Anthropic on how Claude learned to operate computers from screenshots, and where it still fails.
- [Introducing Operator](https://openai.com/index/introducing-operator/) - OpenAI's launch post for its first browser agent, covering takeover mode and confirmations.
- [Piloting Claude in Chrome](https://claude.com/resources/articles/claude-for-chrome) - Anthropic on prompt-injection risk in browser agents and the mitigations behind its extension.
- [Agentic browser security and indirect prompt injection in Comet](https://brave.com/blog/comet-prompt-injection/) - Brave's security team demonstrates how page content can hijack an agentic browser.
- [When you give a Claude a mouse](https://www.oneusefulthing.org/p/when-you-give-a-claude-a-mouse) - Ethan Mollick's early hands-on look at computer-use agents.
- [Forget IPs, using cryptography to verify bot and agent traffic](https://blog.cloudflare.com/web-bot-auth/) - Cloudflare on signing agent requests so sites can tell agents apart.

**[⬆ back to top](#contents)**

## Related lists

- [Awesome Web Agents](https://github.com/steel-dev/awesome-web-agents) - Tools, frameworks and resources for building web agents. [![GitHub stars](https://img.shields.io/github/stars/steel-dev/awesome-web-agents?style=flat-square&label=%E2%98%85&color=555)](https://github.com/steel-dev/awesome-web-agents)
- [Awesome Browser Automation](https://github.com/angrykoala/awesome-browser-automation) - Browser automation tools, libraries and testing frameworks. [![GitHub stars](https://img.shields.io/github/stars/angrykoala/awesome-browser-automation?style=flat-square&label=%E2%98%85&color=555)](https://github.com/angrykoala/awesome-browser-automation)
- [Awesome Computer Use](https://github.com/ranpox/awesome-computer-use) - Papers, blogs and projects on computer-use GUI agents. [![GitHub stars](https://img.shields.io/github/stars/ranpox/awesome-computer-use?style=flat-square&label=%E2%98%85&color=555)](https://github.com/ranpox/awesome-computer-use)
- [HeadlessBrowsers](https://github.com/dhamaniasad/HeadlessBrowsers) - A list of headless web browsers. [![GitHub stars](https://img.shields.io/github/stars/dhamaniasad/HeadlessBrowsers?style=flat-square&label=%E2%98%85&color=555)](https://github.com/dhamaniasad/HeadlessBrowsers)
- [Awesome AI Agents](https://github.com/e2b-dev/awesome-ai-agents) - AI agents and agent frameworks across domains. [![GitHub stars](https://img.shields.io/github/stars/e2b-dev/awesome-ai-agents?style=flat-square&label=%E2%98%85&color=555)](https://github.com/e2b-dev/awesome-ai-agents)
- [Awesome Web Scraping](https://github.com/lorien/awesome-web-scraping) - Libraries, tools and APIs for web scraping and data processing. [![GitHub stars](https://img.shields.io/github/stars/lorien/awesome-web-scraping?style=flat-square&label=%E2%98%85&color=555)](https://github.com/lorien/awesome-web-scraping)

## Contributing

Additions and corrections are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), edit `data/list.yaml` and run `bun run build`.

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)

To the extent possible under law, the contributors have waived all copyright and related rights to this list. Made by [Celados](https://celados.com).
