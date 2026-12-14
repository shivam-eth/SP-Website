import { cases } from './story.js'

const project = slug => cases.find(item => item.slug === slug)

export const summary = 'Six years in product across GenAI, fintech and Web3.'
export const profile = 'I’m a product manager with six years of experience leading AI, fintech and Web3 products from idea to launch. I lead product strategy and client delivery, define requirements, set prices and design APIs. I took Instanodes to 82 enterprise customers at 99.95% uptime and led 25+ client engagements worth up to $1.5M each.'

export const experiences = [
  {
    company: 'Antier Solutions',
    duration: 'Jun 2021 to present',
    roles: [['Senior Product Owner', '2024 to present'], ['Product Owner', 'Jun 2021 to 2024']],
    context: 'Antier builds software for Web3, AI and fintech clients. I lead client and in-house products from discovery to launch.',
    achievements: [
      'I led strategy, pricing and launch for Instanodes, a blockchain platform serving 82 enterprise customers on 50+ networks at 99.95% uptime. Total revenue across all modules and tiers exceeded $250K in one quarter.',
      'I led Vuelo, a GenAI app for US healthcare clients, and set HIPAA safeguards and doctor review rules. I evaluated GPT, Claude, Grok, Llama and Amazon Bedrock and fine-tuned the model for medical conversations.',
      'Across the US, the UAE and India, I led 25+ client engagements worth up to $1.5M each. I worked alongside 12 product managers and owners and 80+ engineers.',
      'I built invoicing tools and integrated Stripe for payments. For crypto exchanges, I added Fireblocks custody and integrated Circle’s CCTP to move USDC between blockchains.',
    ],
    more: [
      'I defined a USDT lending product and both centralised and decentralised marketplaces for peer-to-peer trading in stablecoins and tokens.',
      'A client exchange needed more trading activity. I designed a points competition that drew 1,000 to 1,500 active users and $1.1M in trading volume in three months.',
      'I benchmarked a spot exchange against Hyperliquid and Lighter before launch. I scored its readiness 22 out of 100 and flagged five issues the team needed to fix before release.',
      'Our CTO and I built a voice AI prototype for call centres. We combined speech recognition, a large language model (LLM) fine-tuned for support calls and text-to-speech.',
      'I led two real estate apps from scratch. Buyers could tour properties and book meetings in one, while residents could pay mortgages, request maintenance and book amenities in the other.',
      'I built AI agents in n8n and Notion for research and proposal drafting. Teams used them across 350+ deliverables and cut research time from three days to one hour.',
      'I design API endpoints, schemas, authentication and error handling. I maintain the Swagger documentation and Postman collections developers use.',
      'I rebuilt the Instanodes website with Claude Code and Codex. I introduced feature flags and CI/CD pipelines so we could release daily instead of every two weeks.',
      'I coordinated smart contract audits with CertiK and Hacken and helped partners plan token economics and launches.',
    ],
  },
  {
    company: '5ireChain',
    duration: 'Oct 2022 to Mar 2025',
    roles: [['Product Owner, Antier affiliate']],
    context: 'I took on this role at 5ireChain, a Layer 1 blockchain network, alongside my role at Antier.',
    achievements: [
      'I owned wallets, staking, governance and bridges from testnet to mainnet. The network recorded 10M+ transactions in its first month, including validator activity, partner use, developer tests and campaign activity.',
      'I wrote acceptance criteria and agreed on a definition of done with the team. Sprint velocity rose about 20%.',
      'I designed how people move assets between networks and walked partner developers through the bridge.',
    ],
  },
  {
    company: 'Sanghvi Consultancy',
    duration: 'Oct 2020 to Mar 2021',
    roles: [['Research Analyst']],
    achievements: [
      'I automated client database tasks in Excel and proposed a plan that grew the client base by 4%.',
      'I tracked search and social media campaigns in Google Analytics to measure their effect on visits and conversions.',
    ],
  },
]

export const projects = [
  {
    ...project('instanodes'),
    summary: 'Instanodes connects apps to 50+ blockchains through ready-made endpoints, dedicated nodes and validators. Developers can skip running their own servers. I lead product strategy, pricing and the current platform rebuild.',
  },
  {
    name: 'AgenticRPC',
    slug: 'agenticrpc',
    illustration: true,
    alt: 'Illustration of a robotic hand paying a server for one request.',
    category: 'In development',
    summary: 'I’m building a way for AI agents to pay per Instanodes request using x402, without an API key or subscription. I’m working out how much an agent can spend before it needs a person’s approval.',
  },
  {
    ...project('vuelo'),
    summary: 'Vuelo drafts prescriptions and summarises patient histories for doctors. I compared five options and fine-tuned the model for medical language. I added HIPAA safeguards and set rules for when doctors must review answers.',
  },
  {
    name: 'Voice AI Agent',
    slug: 'voice-ai',
    illustration: true,
    alt: 'Illustration of a call centre headset with a speech waveform.',
    category: 'Call centres',
    summary: 'This prototype handles support calls for call centres and outsourcing teams. Our CTO and I combined speech-to-text, an LLM fine-tuned for support calls and text-to-speech.',
  },
  {
    ...project('blockmaze'),
    summary: 'Blockmaze lets companies issue tokens backed by gold, bonds and shares. I designed Know Your Customer (KYC) checks for companies and investors. A two-week consultation grew into a $500K engagement.',
  },
  {
    name: 'Asset tokenisation',
    slug: 'asset-tokenisation',
    illustration: true,
    alt: 'Illustration of an open vault beside a token and a certificate.',
    category: 'Public sector',
    summary: 'I worked on a platform for a UAE Government entity to issue digital assets and publish proof of reserves across blockchains. I’ve built similar platforms for institutions in India.',
  },
  {
    name: 'Real estate apps',
    slug: 'real-estate',
    illustration: true,
    alt: 'Illustration of an apartment building, a key and a floor plan.',
    category: 'Mobile apps',
    summary: 'I led product strategy and managed the backlog for two apps. Homeland Group’s app lets buyers take virtual tours and book meetings. For a Canadian builder, I gave residents a way to pay mortgages, request maintenance and book amenities.',
  },
  {
    name: 'Perpetuals exchange',
    slug: 'perpetuals',
    illustration: true,
    alt: 'Illustration of a trading monitor with candlesticks and a stack of coins.',
    category: 'Trading',
    summary: 'This decentralised exchange uses dYdX for perpetual futures with USDC as collateral. I wrote the requirements and mapped out options for adding spot trading.',
  },
  {
    name: 'Qubetics',
    slug: 'qubetics',
    illustration: true,
    alt: 'Illustration of three validators connected around a verification mark.',
    category: 'Blockchain infrastructure, 2024',
    summary: 'Qubetics lets people use several blockchains from one place. I designed flows for transfers, validators and staking, including Bitcoin deposits from approved wallets only.',
    url: 'https://www.qubetics.com/',
  },
  project('tomi'),
  {
    name: 'BlockDAG',
    category: 'Mobile onboarding',
    summary: 'I redesigned onboarding and mining in the BlockDAG mobile app. Installs rose about 35% after the update.',
    url: 'https://blockdag.network/product/blockdagx1',
    slug: 'blockdag',
    alt: 'A hand holds a phone with the BlockDAG X1 mining app open.',
  },
  {
    name: 'Vine Labs',
    slug: 'vine-labs',
    illustration: true,
    alt: 'Illustration of a bridge connecting two small virtual worlds.',
    category: 'Metaverse',
    summary: 'I built modules that let metaverse apps work across different blockchains, including the Vine Naming Service.',
  },
  project('ai-slop-detector'),
]

export const skills = [
  {
    area: 'Product management',
    example: 'Instanodes',
    items: ['Product strategy and roadmaps', 'Customer research', 'Prioritisation', 'Pricing and packaging', 'Go-to-market planning', 'Product metrics'],
  },
  {
    area: 'AI and LLM products',
    example: 'Vuelo',
    items: ['LLM evaluation', 'Fine-tuning', 'Guardrails and human review', 'Voice AI, speech-to-text and text-to-speech', 'AI agents with n8n', 'Claude Code and Codex'],
  },
  {
    area: 'Payments and fintech',
    example: 'Perpetuals exchange',
    items: ['Payment gateways and Stripe', 'Invoicing', 'Stablecoins and Circle CCTP', 'Fireblocks custody', 'Lending and P2P marketplaces', 'Exchanges'],
  },
  {
    area: 'Web3 and infrastructure',
    example: 'AgenticRPC',
    items: ['RPC and node infrastructure', 'Asset tokenisation', 'EVM, Substrate and Cosmos SDK', 'x402 payments', 'Security audits'],
  },
  {
    area: 'APIs and delivery',
    example: 'Blockmaze',
    items: ['API design', 'Swagger and Postman', 'PRDs and FRDs', 'User stories and acceptance criteria', 'Scrum, Jira and Confluence', 'Figma'],
  },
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
