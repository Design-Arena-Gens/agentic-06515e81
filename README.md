# Social Media Content Manager Agent

Agentic workspace that translates your brand inputs into a multi-platform social media campaign. Plug in your strategy constraints and instantly receive tailored platform tactics, post ideas, execution calendar, experiments, and measurement checklist.

## Features
- Campaign blueprint summarizing positioning, narrative, and tone guardrails
- Platform-aware content engine covering Instagram, TikTok, LinkedIn, YouTube Shorts, and X
- Auto-generated posting windows, creative prompts, and hashtag clusters
- Execution calendar aligned to your cadence and campaign length
- Experiment backlog, repurposing map, and measurement checklist to keep iteration tight

## Getting Started
- Install dependencies: `npm install`
- Launch the workspace: `npm run dev` then open `http://localhost:3000`
- Populate the campaign form (brand, offer, goal, voice, cadence, platforms)
- Hit `Generate campaign` to refresh every output panel; use `Regenerate all outputs` or the per-platform `Refresh ideas` button to explore alternates

## Customising The Agent
- Adjust default form values inside `src/app/page.tsx`
- Extend the generation logic or heuristics in `src/lib/agent.ts`
- Update styling quickly via the CSS module `src/app/page.module.css`

## Production
- Type check and lint: `npm run lint`
- Build for deployment: `npm run build`
- Deploy to Vercel (production): `vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-06515e81`
