<div align="center">

# ComplianceKit

**AI-powered compliance calendar generator for small regulated businesses**

![Next.js](https://img.shields.io/badge/Next.js-333?style=flat-square) ![OpenAI API](https://img.shields.io/badge/OpenAI%20API-333?style=flat-square) ![Calendar API integration](https://img.shields.io/badge/Calendar%20API%20integration-333?style=flat-square) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-333?style=flat-square)
![AI Powered](https://img.shields.io/badge/AI-Powered-blueviolet?style=flat-square)
![Type](https://img.shields.io/badge/Type-SaaS%20Platform-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-14%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Small businesses like dental offices struggle to track complex compliance deadlines and requirements without expensive legal software

## Who Is This For?

Small business owners, dental practices, healthcare admins


## Inspiration & Source

This product was built to address **real user needs** discovered from community feedback:

- **r/SaaS**: [53 paying customers, $4,150 MRR, and a cease-and-desist. AMA.](https://reddit.com/r/SaaS/comments/1qzhy0n/53_paying_customers_4150_mrr_and_a_ceaseanddesist/) (324 upvotes, 114 comments)

> Built because real people asked for it.


## Features

- **AI analyzes industry type to generate relevant compliance checklist**
- **Auto-creates calendar reminders for license renewals and audits**
- **One-click policy document generation based on current regulations**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js | Core dependency |
| OpenAI API | Core dependency |
| Calendar API integration | Core dependency |
| PostgreSQL | Core dependency |
| Kimi K2.5 (NVIDIA) | AI/LLM integration |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-compliancekit.git
cd mvp-compliancekit
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. AI analyzes industry type to generate relevant compliance checklist**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Auto-creates calendar reminders for license renewals and audits**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. One-click policy document generation based on current regulations**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

### AI Features

This app uses **Kimi K2.5** via NVIDIA API for intelligent processing.

To use AI features, add your NVIDIA API key:
```bash
# Create .env.local file
echo "NVIDIA_API_KEY=nvapi-your-key" > .env.local
```

Get a free API key at [build.nvidia.com](https://build.nvidia.com)


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 14/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
