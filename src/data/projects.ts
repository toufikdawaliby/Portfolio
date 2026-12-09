export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  technologies: string[];
  features: string[];
  coverImage: string;
  screenshots: ProjectScreenshot[];
  /** Optional direct repository URL for this project. */
  githubUrl?: string;
  /** Optional live deployment URL for this project. */
  liveUrl?: string;
}

/**
 * Data-driven project catalog.
 * To add a new project:
 * 1. Place optimized screenshots under `public/assets/projects/<project-id>/`.
 * 2. Append a new `ProjectItem` object to `PROJECTS` below.
 * Category filter tabs update automatically from the items in this array.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'data-analyst-ai',
    title: 'Data Analyst AI',
    category: 'AI & Automation',
    summary:
      'Allows users to query and analyze their Excel and CSV files using human language while keeping their data private and inaccessible to AI models.',
    description:
      'A privacy-preserving spreadsheet analysis platform where the LLM generates analytical queries and chart specifications from schema metadata rather than ever seeing raw dataset rows. Queries run locally against DuckDB and Pandas, returning verified tables and interactive Plotly charts.',
    technologies: ['Python', 'LLM API', 'Pandas', 'Plotly', 'FastAPI', 'DuckDB', 'React', 'Vite'],
    features: [
      'Import Excel (.xlsx, .xls) and CSV workbooks directly into the workspace',
      'Inspect each sheet and column metadata, including types, missing percentages, and unique counts',
      'Query data in natural language translated into local DuckDB SQL queries',
      'Generate custom interactive Plotly visualizations from conversational requests',
    ],
    coverImage: '/assets/projects/data-analyst/analyst-4.webp',
    screenshots: [
      {
        src: '/assets/projects/data-analyst/analyst-4.webp',
        alt: 'Data Analyst AI generating a Plotly pie chart from a natural language prompt',
        caption: 'Conversational visualization generating an interactive Plotly pie chart',
      },
      {
        src: '/assets/projects/data-analyst/analyst-3.webp',
        alt: 'Natural language question translated to DuckDB SQL and tabular results',
        caption: 'Natural-language query translated into local DuckDB SQL with live execution log',
      },
      {
        src: '/assets/projects/data-analyst/analyst-2.webp',
        alt: 'Workbook schema and column statistics sidebar',
        caption: 'Sheet and column metadata inspector (types, missing values, unique counts)',
      },
      {
        src: '/assets/projects/data-analyst/analyst-5.webp',
        alt: 'Follow-up dataset query showing distinct year results and SQL trace',
        caption: 'Transparent SQL trace and query insights without exposing raw data rows',
      },
      {
        src: '/assets/projects/data-analyst/analyst-1.webp',
        alt: 'Data Analyst AI empty upload workspace with suggested questions',
        caption: 'Drag-and-drop Excel/CSV upload workspace and suggested prompts',
      },
    ],
  },
  {
    id: 'job-hunter',
    title: 'Job Hunter',
    category: 'Automation',
    summary:
      'A tool that combines multiple Lebanese job searching websites into one searchable, filterable feed.',
    description:
      'Built to eliminate checking half a dozen regional job boards every day. Job Hunter runs asynchronous Playwright scrapers behind a FastAPI backend to aggregate listings from LinkedIn, Bayt, Hire Lebanese, Telegram channels, and BDD into one unified feed with direct links to original postings.',
    technologies: ['Python', 'Playwright', 'FastAPI', 'HTML/CSS/JS'],
    features: [
      'Asynchronous scraping across multiple Lebanese job posting platforms',
      'Filter aggregated listings by source platform, keywords, location, and date window',
      'Direct one-click links from every card straight to the original job posting',
    ],
    coverImage: '/assets/projects/job-hunter/jobhunt-2.webp',
    screenshots: [
      {
        src: '/assets/projects/job-hunter/jobhunt-2.webp',
        alt: 'Job Hunter filtered results from LinkedIn across Lebanon',
        caption: 'Source-filtered results with direct links to original postings',
      },
      {
        src: '/assets/projects/job-hunter/jobhunt-1.webp',
        alt: 'Job Hunter search header with keyword, location, and time window controls',
        caption: 'Unified search across LinkedIn, Bayt, Hire Lebanese, Telegram, and BDD',
      },
      {
        src: '/assets/projects/job-hunter/jobhunt-3.webp',
        alt: 'Job Hunter filtered results from Bayt with posting timestamps',
        caption: 'Cross-board filtering and chronological sorting across aggregated listings',
      },
    ],
  },
  {
    id: 'smart-post-ai',
    title: 'Smart-Post AI',
    category: 'AI & Automation',
    summary:
      'Users can connect their social media accounts, generate AI-powered posts based on trends or custom topics, and schedule automated posting across platforms.',
    description:
      'An end-to-end automated content system combining OAuth2 account linking, LLM-assisted post and image generation, n8n workflow orchestration, and Redis-backed rate limiting—with an email confirmation safeguard so no draft publishes without user approval.',
    technologies: ['Python', 'LLM API', 'OAuth2', 'Node.js', 'Redis', 'n8n', 'React', 'Vite', 'MySQL'],
    features: [
      'Secure OAuth2 authentication and social account connection',
      'Custom recurring post scheduling by topic, tone, and cadence',
      'Optional AI-generated image paired with generated post copy',
      'Human-in-the-loop publishing: drafts only go live after user confirmation via email',
      'Smart rate limiting and workflow error handling across AI model fallbacks',
    ],
    coverImage: '/assets/projects/smartpost/smartpost-1.webp',
    screenshots: [
      {
        src: '/assets/projects/smartpost/smartpost-1.webp',
        alt: 'Smart-Post AI sign-in interface with OAuth2 Google login',
        caption: 'Authentication interface with email login and OAuth2 integration',
      },
      {
        src: '/assets/projects/smartpost/smartpost-2.webp',
        alt: 'Smart-Post AI recurring post scheduler screen',
        caption: 'Recurring scheduler with tone presets, AI image option, and LinkedIn toggle',
      },
      {
        src: '/assets/projects/smartpost/smartpost-3.webp',
        alt: 'AI Post Generator prompt and tone selection UI',
        caption: 'On-demand AI post generator with tone control and media generation',
      },
      {
        src: '/assets/projects/smartpost/smartpost-4.webp',
        alt: 'Generated social media post preview with source count',
        caption: 'Generated post draft with scraped source attribution and visual preview',
      },
      {
        src: '/assets/projects/smartpost/smartpost-5.webp',
        alt: 'Published AI-generated posts live on LinkedIn',
        caption: 'Live posts published to LinkedIn after approval',
      },
      {
        src: '/assets/projects/smartpost/smartpost-n8n.webp',
        alt: 'n8n automation workflow diagram for Smart-Post AI',
        caption: 'n8n pipeline handling scraping, model fallbacks, draft generation, and error emails',
      },
    ],
  },
  {
    id: 'bill-split-ai',
    title: 'Bill Split AI',
    category: 'AI Engineering',
    summary:
      'Website built to split large bills between groups without confusion.',
    description:
      'Removes the friction of dividing multi-item restaurant receipts among friends. Users upload a photo of the receipt, a multimodal LLM extracts each line item and verifies the math against the printed bill total, and each person claims what they ordered in turn.',
    technologies: ['Python', 'Multimodal LLM', 'FastAPI', 'React', 'Vite'],
    features: [
      'Receipt image text and line-item extraction via multimodal LLM',
      'Checksum total validation to ensure extracted items match the receipt total',
      'Interactive per-person item selection with automatic locking of claimed items and instant per-person totals',
    ],
    coverImage: '/assets/projects/billsplit/billsplit-4.webp',
    screenshots: [
      {
        src: '/assets/projects/billsplit/billsplit-4.webp',
        alt: 'Bill Split AI participant selection screen showing running total',
        caption: 'Turn-based item selection showing live personal subtotal',
      },
      {
        src: '/assets/projects/billsplit/billsplit-2.webp',
        alt: 'Receipt image upload screen in Bill Split AI',
        caption: 'Receipt photo upload and camera capture step',
      },
      {
        src: '/assets/projects/billsplit/billsplit-3.webp',
        alt: 'Bill Verified screen listing extracted items and verified prices',
        caption: 'Checksum verification confirming extracted items match the receipt total',
      },
      {
        src: '/assets/projects/billsplit/billsplit-5.webp',
        alt: 'Second participant screen with already claimed items marked',
        caption: 'Claimed items disabled for subsequent participants to prevent double billing',
      },
      {
        src: '/assets/projects/billsplit/billsplit-6.webp',
        alt: 'Final itemized split breakdown per person',
        caption: 'Final per-person itemized breakdown and totals',
      },
      {
        src: '/assets/projects/billsplit/billsplit-1.webp',
        alt: 'Group size and participant names setup view',
        caption: 'Group size selector and participant setup',
      },
    ],
  },
  {
    id: 'pnc-paddle-network-caffe',
    title: 'PNC – Paddle Network Caffe',
    category: 'Full Stack & AI',
    summary:
      'Website built based on a real local business with AI customer support.',
    description:
      'A production-oriented business web application for a coffee shop, paddle court, and gaming lounge. Includes a searchable menu, an anti-spam reservation workflow backed by Google Forms and Google Sheets, and an AI customer assistant hardened against prompt injection.',
    technologies: ['LLM API', 'Google Forms', 'Google Sheets', 'React', 'Vite'],
    features: [
      'Customer support chatbot hardened with prompt-injection security',
      'Reservation system protected with rate limiting for anti-spam',
      'Reservations automatically stored in Google Sheets via Google Forms integration',
      'Simple, searchable, and easily editable menu across categories',
    ],
    coverImage: '/assets/projects/pnc/pnc-1.webp',
    screenshots: [
      {
        src: '/assets/projects/pnc/pnc-1.webp',
        alt: 'Paddle Network Caffe landing page hero section',
        caption: 'Landing page showcasing venue overview, navigation, and quick actions',
      },
      {
        src: '/assets/projects/pnc/pnc-4.webp',
        alt: 'PNC AI chatbot resisting a prompt injection attempt while answering pricing questions',
        caption: 'Prompt-injection-resistant AI assistant alongside reservation confirmation',
      },
      {
        src: '/assets/projects/pnc/pnc-2.webp',
        alt: 'Filterable and searchable menu for Paddle Network Caffe',
        caption: 'Searchable, category-filtered menu designed for easy updates',
      },
      {
        src: '/assets/projects/pnc/pnc-3.webp',
        alt: 'Reservation booking form for paddle courts and gaming sessions',
        caption: 'Rate-limited reservation form synced to Google Sheets',
      },
    ],
  },
];
