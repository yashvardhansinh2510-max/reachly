// Types

export type MockProspect = {
  id: string
  name: string
  company: string
  role: string
  source: 'LinkedIn' | 'CSV'
  addedAt: string
  status: 'Active' | 'Replied' | 'Uncontacted'
}

export type MockSentEmail = {
  id: string
  prospectName: string
  company: string
  subject: string
  sentAt: string
  opened: boolean
  clicked: boolean
  replied: boolean
  status: 'sent' | 'opened' | 'clicked' | 'replied'
}

export type MockSequence = {
  id: string
  name: string
  steps: number
  prospectCount: number
  status: 'draft' | 'active' | 'paused'
}

// Generated email for Sarah Chen at Acme Corp

export const mockGeneratedEmail = {
  subject: "Congrats on the Series B — and a thought on your microservices move",
  body: `Hi Sarah,

Congrats on closing the $42M Series B last month — that's a significant milestone, especially in the current climate. I caught your QCon 2024 talk on distributed systems reliability and it was clear your team has been thinking hard about the tradeoffs of the microservices migration before committing.

That's actually why I'm reaching out. We work with engineering orgs going through exactly that transition — helping teams instrument their services from day one so the observability debt doesn't compound as you scale. With 12 open eng roles, you're about to grow fast, and the patterns you establish now will be load-bearing for the next few years.

Would it be worth a 20-minute call to compare notes? I have a few ideas specific to where Acme Corp is in the journey that I think you'd find genuinely useful — not a pitch, just a useful conversation.

Best,
Alex`,
}

// Prospect card for the Generate page output panel

export const mockProspectCard = {
  name: 'Sarah Chen',
  role: 'VP of Engineering',
  company: 'Acme Corp',
  avatarUrl:
    'https://ui-avatars.com/api/?name=Sarah+Chen&background=FF9F0A&color=060504&size=64&bold=true',
  signals: [
    'Series B ($42M)',
    'Spoke at QCon 2024',
    'Hiring 12 engineers',
    'Migrating to microservices',
  ],
}

// Sequences

export const mockSequences: MockSequence[] = [
  { id: '1', name: 'SaaS Founders — Q1 Push', steps: 4, prospectCount: 28, status: 'active' },
  { id: '2', name: 'DevTools CTOs', steps: 3, prospectCount: 14, status: 'active' },
  { id: '3', name: 'Enterprise Re-engage', steps: 5, prospectCount: 7, status: 'paused' },
  { id: '4', name: 'Cold Inbound Follow-up', steps: 2, prospectCount: 0, status: 'draft' },
]

// Sent emails — 8 rows, past 2 weeks

export const mockSentEmails: MockSentEmail[] = [
  {
    id: 'e1',
    prospectName: 'Marcus Webb',
    company: 'Lumenara',
    subject: 'Quick thought on your Kubernetes rollout',
    sentAt: '2026-03-18T09:14:00Z',
    opened: true,
    clicked: true,
    replied: true,
    status: 'replied',
  },
  {
    id: 'e2',
    prospectName: 'Priya Natarajan',
    company: 'Stackfield',
    subject: 'Congrats on the Series A — and a scaling question',
    sentAt: '2026-03-17T11:42:00Z',
    opened: true,
    clicked: true,
    replied: false,
    status: 'clicked',
  },
  {
    id: 'e3',
    prospectName: 'Jordan Ellis',
    company: 'Gridline AI',
    subject: 'Re: your DevOps hiring push',
    sentAt: '2026-03-16T08:05:00Z',
    opened: true,
    clicked: false,
    replied: false,
    status: 'opened',
  },
  {
    id: 'e4',
    prospectName: 'Aisha Okafor',
    company: 'Mira Health',
    subject: 'Your panel at SREcon was spot-on',
    sentAt: '2026-03-14T15:30:00Z',
    opened: false,
    clicked: false,
    replied: false,
    status: 'sent',
  },
  {
    id: 'e5',
    prospectName: 'Tomás Herrera',
    company: 'Vantage Systems',
    subject: 'Thought on your data platform migration',
    sentAt: '2026-03-13T10:22:00Z',
    opened: true,
    clicked: false,
    replied: false,
    status: 'opened',
  },
  {
    id: 'e6',
    prospectName: 'Yuki Tanaka',
    company: 'Crescent Labs',
    subject: "Saw your post on eng culture — let's talk",
    sentAt: '2026-03-11T14:00:00Z',
    opened: true,
    clicked: true,
    replied: true,
    status: 'replied',
  },
  {
    id: 'e7',
    prospectName: 'Devon Osei',
    company: 'Paladin Cloud',
    subject: 'Quick question about your observability stack',
    sentAt: '2026-03-09T09:58:00Z',
    opened: false,
    clicked: false,
    replied: false,
    status: 'sent',
  },
  {
    id: 'e8',
    prospectName: 'Lena Kovač',
    company: 'Northsail',
    subject: 'Following up on your open platform roles',
    sentAt: '2026-03-07T13:17:00Z',
    opened: true,
    clicked: false,
    replied: false,
    status: 'opened',
  },
]

// Prospects — 10 rows for the Prospects page

export const mockProspects: MockProspect[] = [
  {
    id: 'p1',
    name: 'Marcus Webb',
    company: 'Lumenara',
    role: 'CTO',
    source: 'LinkedIn',
    addedAt: '2026-03-10',
    status: 'Replied',
  },
  {
    id: 'p2',
    name: 'Priya Natarajan',
    company: 'Stackfield',
    role: 'VP Engineering',
    source: 'LinkedIn',
    addedAt: '2026-03-11',
    status: 'Active',
  },
  {
    id: 'p3',
    name: 'Jordan Ellis',
    company: 'Gridline AI',
    role: 'Head of Platform',
    source: 'CSV',
    addedAt: '2026-03-08',
    status: 'Active',
  },
  {
    id: 'p4',
    name: 'Aisha Okafor',
    company: 'Mira Health',
    role: 'Engineering Manager',
    source: 'LinkedIn',
    addedAt: '2026-03-12',
    status: 'Uncontacted',
  },
  {
    id: 'p5',
    name: 'Tomás Herrera',
    company: 'Vantage Systems',
    role: 'Director of Infrastructure',
    source: 'CSV',
    addedAt: '2026-03-05',
    status: 'Active',
  },
  {
    id: 'p6',
    name: 'Yuki Tanaka',
    company: 'Crescent Labs',
    role: 'CTO',
    source: 'LinkedIn',
    addedAt: '2026-03-01',
    status: 'Replied',
  },
  {
    id: 'p7',
    name: 'Devon Osei',
    company: 'Paladin Cloud',
    role: 'Staff Engineer',
    source: 'CSV',
    addedAt: '2026-03-06',
    status: 'Uncontacted',
  },
  {
    id: 'p8',
    name: 'Lena Kovač',
    company: 'Northsail',
    role: 'VP Product Engineering',
    source: 'LinkedIn',
    addedAt: '2026-03-09',
    status: 'Active',
  },
  {
    id: 'p9',
    name: 'Ravi Subramaniam',
    company: 'Fenix Data',
    role: 'Principal Engineer',
    source: 'CSV',
    addedAt: '2026-03-03',
    status: 'Replied',
  },
  {
    id: 'p10',
    name: 'Chloe Mwangi',
    company: 'Orbis Tech',
    role: 'Engineering Lead',
    source: 'LinkedIn',
    addedAt: '2026-03-14',
    status: 'Uncontacted',
  },
]
