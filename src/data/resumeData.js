import { work } from './story.js'

export const summary = '6+ years in product across fintech, AI and Web3'

export const experiences = [
  {
    company: 'Antier Solutions',
    duration: 'Jun 2021 to present',
    roles: [['Senior Product Owner', '2024 to present'], ['Product Owner', 'Jun 2021 to 2024']],
    achievements: [
      'I launched Instanodes. Today, 82 enterprise customers use it across 50+ networks.',
      'I priced the premium plans. The platform brought in over $250K in one quarter across all modules and tiers.',
      'I built invoicing tools, integrated Stripe and added Fireblocks custody to crypto exchanges.',
      'I fine-tuned models for an AI assistant and decided which answers a doctor should review.',
    ],
    more: [
      'I led 25+ client engagements worth up to $1.5M each in the US, the UAE and India. I worked alongside 12 product managers and owners and 80+ engineers.',
      'I integrated Circle’s CCTP for USDC transfers across networks. I also built a USDT lending product and centralised and decentralised marketplaces for peer-to-peer trading.',
      'I designed a trading competition that drew 1,000 to 1,500 active users and $1.1M in volume in three months.',
      'I scored a spot exchange 22 out of 100 in a launch review. I found five issues the team needed to fix before release.',
      'I built agents in n8n and Notion that cut research time from three days to one hour. We used them across 350+ deliverables.',
      'I design API endpoints, schemas, authentication and error handling. I maintain the Swagger documentation and Postman collections developers use.',
      'I rebuilt the Instanodes website with Claude Code and Codex. I introduced feature flags and CI/CD pipelines to move releases from every two weeks to daily.',
      'I worked with security teams to schedule audits with CertiK and Hacken. I also helped partners plan token economics and token launches.',
    ],
  },
  {
    company: '5ireChain',
    duration: 'Oct 2022 to Mar 2025',
    roles: [['Product Owner, Antier affiliate']],
    achievements: [
      'I led work on wallets, staking and voting. The network recorded 10M+ transactions in its first month, including validator activity, partner use, developer tests and campaign activity.',
    ],
    more: [
      'I wrote acceptance criteria and worked with the team to agree on when a story was complete. Sprint velocity rose about 20%.',
      'I designed how people move assets between networks and walked developers through the product.',
    ],
  },
  {
    company: 'Sanghvi Consultancy',
    duration: 'Oct 2020 to Mar 2021',
    roles: [['Research Analyst']],
    achievements: [
      'I automated client database tasks in Excel. My plan to attract new clients grew the client base by 4%.',
      'I used Google Analytics to track how our search and social media campaigns affected visits and conversions.',
    ],
  },
]

export const projects = [
  work[0],
  {
    name: 'AgenticRPC',
    category: 'In development',
    summary: 'I’m building a way for AI agents to pay for each request to Instanodes using x402. They won’t need an API key or a subscription.',
  },
  {
    name: 'Vuelo',
    category: 'AI for doctors, 2024',
    summary: 'I evaluated GPT, Claude, Grok, Llama and Amazon Bedrock for quality, safety and cost. We shipped months earlier by starting with prescription drafts and patient histories.',
  },
  {
    name: 'Voice AI Agent',
    category: 'Call centres',
    summary: 'I built a prototype with our CTO. We paired a fine-tuned model with speech recognition and text-to-speech so it could take calls.',
  },
  work[1],
  {
    name: 'Asset tokenisation',
    category: 'Public sector',
    summary: 'I worked on a platform for a UAE Government entity to issue digital assets and show proof of reserves across blockchain networks.',
  },
  {
    name: 'Perpetuals exchange',
    category: 'Trading',
    summary: 'I wrote requirements for a dYdX-based exchange with USDC margin and spot trading.',
  },
  {
    name: 'Qubetics',
    category: 'Blockchain infrastructure, 2024',
    summary: 'I designed how people use multiple networks, run validators and stake tokens.',
    url: 'https://www.qubetics.com/',
  },
  work[2],
  {
    name: 'BlockDAG',
    category: 'Mobile onboarding',
    summary: 'I redesigned the first steps in the mining app. Downloads rose about 35% after the update.',
    url: 'https://blockdag.network/product/blockdagx1',
    slug: 'blockdag',
    alt: 'A hand holds a phone with the BlockDAG X1 mining app open.',
  },
  {
    name: 'Vine Labs',
    category: 'Metaverse',
    summary: 'I built modules that let metaverse applications work across different blockchains.',
  },
  work[3],
]

export const skills = [
  ['Product', 'Strategy, roadmaps, customer research, prioritisation, pricing and packaging, product requirements, user stories, acceptance criteria, API design, go-to-market, funnel metrics, stakeholder management and Scrum.'],
  ['Fintech and infrastructure', 'Payment gateways, Stripe, invoicing, stablecoins, Circle CCTP, Fireblocks, lending, P2P marketplaces, asset tokenisation, RPC and node infrastructure, EVM, Substrate, Cosmos and x402.'],
  ['AI and tools', 'Generative AI, model evaluation, guardrails, AI agents, speech recognition and synthesis, n8n, Claude Code, Codex, Jira, Confluence, Figma, Postman and Swagger.'],
]

export const certifications = [
  ['Product Management with Generative & Agentic AI', 'BITS Pilani'],
  ['CCBA', 'IIBA, 2022'],
  ['Equity Derivatives', 'NISM'],
  ['Blockchain Development & Product Planning', 'Coursera'],
]

export const education = [
  ['MBA, Business Analytics', 'Narsee Monjee Institute of Management Studies (NMIMS), in progress'],
  ['Bachelor of Commerce (Honours), Entrepreneurship', 'Vivekananda Global University, Jaipur'],
]
