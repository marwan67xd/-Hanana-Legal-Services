// EDITABLE CONTENT — Legal Insights / Blog posts.
// Add or edit posts here. Each post needs: slug, title, excerpt, category,
// date (ISO string), readTime (minutes), and content (array of paragraphs).
// Category must match one of the values in `categories` below.

export const postCategories = [
  'Business Setup',
  'Visas & Immigration',
  'Doing Business in Thailand',
] as const;

export type PostCategory = (typeof postCategories)[number];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  date: string; // ISO date, e.g. '2026-01-15'
  readTime: number; // minutes
  content: string[]; // paragraphs
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'foreign-company-ownership-thailand',
    title: 'Can a Foreigner Own a Company in Thailand?',
    excerpt:
      'A general overview of foreign ownership rules, the Foreign Business Act, and how BOI promotion can change the picture.',
    category: 'Business Setup',
    date: '2026-01-15',
    readTime: 5,
    content: [
      'Many foreign investors ask the same first question: can I own a company in Thailand? The short answer is yes — but the details matter.',
      'Thai law restricts foreign ownership of certain business activities under the Foreign Business Act. Businesses are grouped into lists: List One activities are generally closed to foreigners, List Two require a foreign business license, and List Three activities may need a license depending on circumstances.',
      'However, there are important exceptions. Certain business structures allow 100% foreign ownership, particularly with Board of Investment (BOI) promotion, which can also provide tax incentives and faster work permit processing.',
      'This article is general information only and does not constitute legal advice. Requirements depend on your specific business activity, and rules change — always consult a qualified Thai lawyer before making decisions.',
    ],
  },
  {
    slug: 'boi-promotion-thailand-explained',
    title: 'BOI Promotion in Thailand: What Foreign Investors Should Know',
    excerpt:
      'How Board of Investment promotion works, who qualifies, and the incentives it can offer to foreign-owned businesses.',
    category: 'Business Setup',
    date: '2026-01-08',
    readTime: 6,
    content: [
      'The Board of Investment (BOI) is Thailand\u2019s primary investment promotion agency. It encourages investment in targeted industries by offering incentives that can significantly reduce setup costs and regulatory hurdles.',
      'Common BOI incentives include corporate income tax holidays, import duty exemptions on machinery and raw materials, and permission for foreign ownership and work permits that would otherwise be restricted.',
      'Eligibility depends on the business activity, the amount of investment, and technology or knowledge transfer criteria. Applications are submitted to the BOI and typically take several weeks to process.',
      'Because BOI rules are detailed and change periodically, this overview is general information. A Thai legal advisor can assess whether your business qualifies and guide the application.',
    ],
  },
  {
    slug: 'work-permit-visa-thailand-foreigners',
    title: 'Work Permits and Visas for Foreigners Working in Thailand',
    excerpt:
      'An overview of the Non-Immigrant B visa, work permit requirements, and the typical process for foreign employees.',
    category: 'Visas & Immigration',
    date: '2025-12-20',
    readTime: 5,
    content: [
      'Foreigners who want to work in Thailand generally need two things: a valid visa that permits employment (typically the Non-Immigrant B visa) and a work permit issued by the Department of Employment.',
      'The process usually starts with the employer sponsoring the visa application at a Thai embassy or consulate abroad, followed by the work permit application in Thailand. Processing times and document requirements vary by nationality and job type.',
      'Working without a valid work permit is illegal in Thailand and can result in fines, deportation, and future entry bans — for both the employee and the employer.',
      'Immigration rules change frequently. This article is general information only; check current requirements with the relevant Thai authorities or a qualified immigration lawyer.',
    ],
  },
  {
    slug: 'monthly-compliance-thailand-company',
    title: 'Monthly Compliance for Companies in Thailand',
    excerpt:
      'What ongoing accounting, tax filing, and corporate obligations Thai companies need to keep up with.',
    category: 'Doing Business in Thailand',
    date: '2025-12-05',
    readTime: 4,
    content: [
      'Registering a company is only the first step. Thai companies have ongoing compliance obligations, including monthly accounting records, semi-annual and annual tax filings, and corporate filings with the Department of Business Development.',
      'Most foreign-owned companies appoint a Thai accounting firm or lawyer to handle monthly bookkeeping, withholding tax filings, and annual corporate income tax returns.',
      'Missing deadlines can result in penalties and, in serious cases, affect the company\u2019s good standing. Staying compliant is usually far cheaper than fixing problems after they occur.',
      'This is general information about common obligations. Specific requirements depend on your company\u2019s activities and size — consult a Thai accountant or lawyer for advice tailored to your situation.',
    ],
  },
];
