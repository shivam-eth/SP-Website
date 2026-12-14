export const intro = 'I’ve spent over six years building software. My work includes payment systems, AI tools for doctors and infrastructure for blockchain apps.'

export const contact = {
  email: 'shivampan98@gmail.com',
  linkedin: 'https://linkedin.com/in/shivam-sot',
  github: 'https://github.com/DefiTanjiro',
  x: 'https://x.com/ShivamPandiya3',
  telegram: 'https://t.me/DefiTanjiro',
}

export const work = [
  {
    slug: 'instanodes',
    name: 'Instanodes',
    category: 'Developer infrastructure, 2024 to present',
    summary: 'I launched a platform that helps developers run blockchain apps without managing servers. It now serves 82 enterprise customers.',
    alt: 'The Instanodes demo shows a request, its response time and network usage.',
    caption: 'The public demo uses simulated data.',
    url: 'https://instanodes.io/',
    source: 'Public demo',
    heading: 'Why I put reliability first',
    body: [
      'I went through our sales calls. We had six months of feature requests, but buyers kept asking what we’d do if a network went down.',
      'I moved reliability up the list and told customers which features would have to wait. Our conversion rate improved.',
      'The platform handles 600 to 700 million requests a day at 99.95% uptime.',
    ],
  },
  {
    slug: 'blockmaze',
    name: 'Blockmaze',
    category: 'Digital assets, 2024',
    summary: 'I designed identity checks for investors and companies issuing digital assets. A two-week consultation grew into a $500K project.',
    alt: 'The Blockmaze issuer preview offers utility tokens, stablecoins and security tokens.',
    caption: 'A company chooses which type of token to issue.',
    url: 'https://blockmaze.com/build/launch-a-token',
    source: 'Issuer preview',
    heading: 'Who needs to verify what?',
    body: [
      'A business issuing tokens for gold, bonds or shares needs to verify the company. An investor needs to prove their identity.',
      'I designed both sign-up flows for India, the UAE and the US. I also mapped what happens when someone fails a check.',
      'What started as a two-week consultation grew into a $120K engagement, then $500K.',
    ],
  },
  {
    slug: 'tomi',
    name: 'Tomi',
    category: 'Storage and billing, 2023',
    summary: 'I designed a dashboard where customers can check storage use, manage billing and access developer tools.',
    alt: 'The Tomi storage dashboard shows an active plan, usage over time and storage limits.',
    caption: 'Tomi’s public preview of the storage dashboard.',
    url: 'https://tomi.com/storage',
    source: 'Storage dashboard',
    heading: 'How much storage am I using?',
    body: [
      'I put storage use and plan details together so customers could check how much space they had left and manage their bill in the same place.',
      'I also designed how developers access the API and manage their storage services.',
    ],
  },
  {
    slug: 'ai-slop-detector',
    name: 'AI Slop Detector',
    category: 'Open source',
    summary: 'I built a tool for Claude Code and Codex that spots generic writing and design.',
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
  },
]

export const decisions = [
  {
    label: 'AI for doctors',
    summary: 'We shipped months earlier when I limited the first release to drafting prescriptions and summarising patient histories.',
    detail: 'At Vuelo, I compared five options for quality, safety and cost. I fine-tuned models and decided when the assistant should ask a doctor to review an answer. Feedback from doctors shaped what we built next.',
  },
  {
    label: 'Launch review',
    summary: 'I found five issues we needed to fix before a trading platform could go live.',
    detail: 'I reviewed a spot exchange ahead of launch. I scored it 22 out of 100 and flagged the five issues that should hold up the release.',
  },
  {
    label: 'Online trading',
    summary: 'I designed a points-based competition. Participants traded $1.1M in three months.',
    detail: 'The exchange needed more people placing orders. Before paying a firm to provide that activity, we tried rewarding traders with points. The competition drew 1,000 to 1,500 active users in three months.',
  },
]

export const site = 'https://shivampandiya.com'
export const routes = ['/', '/resume', ...work.map(item => '/work/' + item.slug)]
export function metadata(path) {
  const project = work.find(item => path === '/work/' + item.slug)
  if (project) return { title: project.name + ' | Shivam Pandiya, Product Manager', description: project.summary }
  if (path === '/resume') return {
    title: 'Résumé | Shivam Pandiya, Product Manager',
    description: 'My work in fintech, AI and Web3, including six years in product, my promotion at Antier Solutions and a downloadable résumé.',
  }
  return {
    title: 'Shivam Pandiya | Product Manager in fintech, AI and Web3',
    description: intro,
  }
}
