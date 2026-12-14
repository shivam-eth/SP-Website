export const intro = 'I’m a product manager with six years of experience taking products from idea to launch and growth. My work includes generative AI apps for US healthcare clients, payments and trading platforms, and blockchain infrastructure for 82 enterprise customers. I keep the first release small. How people use it guides what I build next.'

export const openings = 'I’m open to Product Manager roles.'
export const availability = openings + ' I can start with 30 days’ notice. Email is the quickest way to reach me.'

export const contact = {
  email: 'shivampan98@gmail.com',
  linkedin: 'https://linkedin.com/in/shivam-sot',
  github: 'https://github.com/DefiTanjiro',
  x: 'https://x.com/ShivamPandiya3',
  telegram: 'https://t.me/DefiTanjiro',
}

const instanodes = {
  slug: 'instanodes',
  name: 'Instanodes',
  category: 'Blockchain infrastructure, 2024 to present',
  summary: 'Instanodes lets developers run apps on 50+ blockchains without managing servers. I set the strategy, priced the plans and led the launch. Today, 82 enterprise customers use the platform, with 99.95% uptime.',
  alt: 'The Instanodes demo shows a request, its response time and network usage.',
  caption: 'The public demo uses simulated data.',
  url: 'https://instanodes.io/',
  source: 'Public demo',
  heading: 'Why I put reliability first',
  body: [
    'I led the launch of Instanodes, a platform that connects apps to blockchains. We had six months of feature requests when I went back through our sales calls.',
    'Buyers kept asking what we’d do if a network went down. I prioritised reliability and told customers which features would have to wait.',
    'Our conversion rate improved. Instanodes now handles 600 to 700 million requests a day at 99.95% uptime.',
  ],
}

const vuelo = {
  slug: 'vuelo',
  name: 'Vuelo',
  category: 'GenAI healthcare, 2024',
  summary: 'I led Vuelo, a generative AI app for US healthcare clients. I evaluated GPT, Claude, Grok, Llama and Amazon Bedrock for quality, safety and cost. I fine-tuned the model for medical conversations, added HIPAA safeguards and set rules for doctor review.',
  illustration: true,
  alt: 'Illustration of patient notes on a clipboard beside a stethoscope.',
  caption: 'An illustration of the clinical notes doctors review in Vuelo.',
  heading: 'What should an AI assistant do first?',
  body: [
    'We planned a full assistant for doctors. I narrowed the first release to two tasks doctors could try in their daily work.',
    'I compared GPT, Claude, Grok, Llama and Amazon Bedrock for quality, safety and cost. I fine-tuned the model for medical conversations, added HIPAA safeguards for patient information and defined when doctors must review answers.',
    'We shipped prescription drafts and patient history summaries months earlier. Doctors’ feedback guided the next releases.',
  ],
}

const blockmaze = {
  slug: 'blockmaze',
  name: 'Blockmaze',
  category: 'Real-world asset tokenisation, 2024',
  summary: 'Blockmaze lets companies issue digital tokens backed by gold, bonds or shares. I led product from the two-week consultation and designed identity checks (KYC) for issuers and investors. The engagement grew from $120K to $500K as the client added more apps and a mainnet launch.',
  alt: 'The Blockmaze issuer preview offers utility tokens, stablecoins and security tokens.',
  caption: 'A company chooses which type of token to issue.',
  url: 'https://blockmaze.com/build/launch-a-token',
  source: 'Issuer preview',
  heading: 'Who needs to verify what?',
  body: [
    'Companies that issue tokens for assets such as gold and bonds need to verify their business. Investors need to prove their identity.',
    'I designed separate sign-up flows with Know Your Customer (KYC) checks for India, the UAE and the US. I also mapped what happens when someone fails a check.',
    'A two-week consultation led to a $120K engagement. The client added more apps and a launch of the live network, bringing the total to $500K.',
  ],
}

const detector = {
  slug: 'ai-slop-detector',
  name: 'AI Slop Detector',
  category: 'Open source',
  summary: 'I built an open-source skill for Claude Code and Codex that flags generic AI patterns in writing, design and code. It suggests fixes. I published it on GitHub and skills.sh.',
  alt: 'The AI Slop Detector listing on skills.sh with the install command and skill instructions.',
  caption: 'The installation guide on skills.sh.',
  url: 'https://github.com/DefiTanjiro/ai-slop-detector',
  listing: 'https://www.skills.sh/defitanjiro/ai-slop-detector/ai-slop-detector',
  source: 'GitHub',
  heading: 'A second read before publishing',
  body: [
    'When I review a draft, I look for claims without evidence and phrases that could fit any product.',
    'I turned those checks into a skill for Claude Code and Codex. It flags the lines that need work and suggests edits. I published the rules on GitHub so anyone can read or change them.',
  ],
}

const tomi = {
  slug: 'tomi',
  name: 'Tomi',
  category: 'Storage and billing, 2023',
  summary: 'Tomi offers decentralised storage and hosting. I designed the customer dashboard for storage use, billing and developer tools. I also wrote the storage API documentation.',
  alt: 'The Tomi storage dashboard shows an active plan, usage over time and storage limits.',
  caption: 'Tomi’s public preview of the storage dashboard.',
  url: 'https://tomi.com/storage',
  heading: 'How much storage am I using?',
  body: [
    'I put storage use and plan details together so customers could check how much space they had left and manage their bill in one place.',
    'I designed how developers access the API and manage their storage services. I also wrote the storage API documentation.',
  ],
}

export const work = [instanodes, vuelo, blockmaze, detector]
export const cases = [...work, tomi]

export const decisions = [
  {
    label: 'Starting small with GenAI',
    summary: 'I cut Vuelo’s first release to two features. We shipped months earlier.',
    detail: 'We planned a full AI assistant for doctors. I chose prescription drafts and patient history summaries first, with clear rules for when doctors should review an answer. Feedback from doctors shaped the next releases.',
  },
  {
    label: 'Reliability before features',
    summary: 'I put reliability ahead of six months of feature requests at Instanodes.',
    detail: 'I listened to our sales calls. Buyers kept asking about uptime and network outages. I explained the delay to customers whose requests moved back. Demos stopped stalling, conversion improved and we could sell two premium services.',
  },
  {
    label: 'A launch review',
    summary: 'I scored a crypto exchange 22 out of 100 for launch readiness and flagged five launch blockers.',
    detail: 'I tested the spot exchange against two trading platforms, Hyperliquid and Lighter. I logged each gap in a bug report and marked the fixes the team needed before release.',
  },
  {
    label: 'A trading competition',
    summary: 'An exchange needed more orders. I designed a points competition for traders instead of paying market makers.',
    detail: 'The competition drew 1,000 to 1,500 active users and $1.1M in trading volume in three months. It cost a fraction of what we’d have paid a firm to keep orders on the exchange.',
  },
]

export const site = 'https://shivampandiya.com'
export const routes = ['/', '/resume', ...cases.map(item => '/work/' + item.slug)]
export function metadata(path) {
  const project = cases.find(item => path === '/work/' + item.slug)
  if (project) return { title: project.name + ' | Shivam Pandiya, Product Manager', description: project.summary }
  if (path === '/resume') return {
    title: 'Résumé | Shivam Pandiya, Product Manager',
    description: 'Six years in GenAI, fintech and Web3. Read about my work as Senior Product Owner at Antier Solutions or download my résumé.',
  }
  return {
    title: 'Shivam Pandiya | Product Manager in GenAI, fintech and Web3',
    description: 'I’m a product manager with six years of experience in AI for doctors, payments, trading and blockchain infrastructure for 82 enterprise customers.',
  }
}
