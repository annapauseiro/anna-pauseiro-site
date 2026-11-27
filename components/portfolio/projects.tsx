import { ArrowUpRight } from 'lucide-react'
import { ProjectCarousel } from './project-carousel'

const GITHUB = 'https://github.com/annapauseiro'

type Project = {
  slides: string
  count: number
  wide?: boolean
  tag: string
  title: string
  description: string[]
  tags: string[]
  link?: { href: string; label: string; external?: boolean }
  extraLink?: { href: string; label: string; download?: boolean }
}

const slidesFor = (name: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/slides/${name}-${String(i + 1).padStart(2, '0')}.webp`)

const featured: Project = {
  slides: 'consolidation',
  count: 14,
  wide: true,
  tag: 'Excel · SQL · Power Query',
  title: 'Multi-Office Finance & Controlling Consolidation',
  description: [
    'Built a full month-end close and Group consolidation model for a 3-office firm using 18 months of data. Includes bank reconciliation to the cent, a close checklist, and a Group P&L with intercompany elimination. Built on a star-schema data model, SQL, and an Excel workbook driven by live formulas with a documented Power Query ETL.',
  ],
  tags: ['Excel', 'SQL', 'Power Query', 'Star schema'],
  link: { href: `${GITHUB}/financial_data_consolidation`, label: 'View the repository' },
}

const adsDashboard: Project = {
  slides: 'ads',
  count: 4,
  wide: true,
  tag: 'Excel · Marketing analytics · Dashboard',
  title: 'Paid Ads & Lead-Source Dashboard',
  description: [
    'An interactive dashboard and Excel workbook that show where an SME’s ad budget goes and what it returns, across Google Ads, Meta Ads, LinkedIn Ads and Email. It brings spend, leads, cost per lead, CAC and ROAS into one view, with a channel filter, a campaign scorecard and a plain-language recommendation. In this sample data, one campaign takes 20% of spend and brings in under 1% of revenue.',
    'The workbook runs on live formulas and includes reconciliation checks against the raw data. All figures are fictional sample data.',
  ],
  tags: ['Excel', 'ROAS & CAC', 'Dashboard', 'Marketing analytics'],
  link: { href: '/dashboards/paid-ads.html', label: 'Open the interactive dashboard', external: false },
  extraLink: { href: '/downloads/Paid_Ads_Lead_Source_Dashboard.xlsx', label: 'Download the Excel workbook', download: true },
}

const cleanup: Project = {
  slides: 'clean',
  count: 3,
  wide: true,
  tag: 'Python · Excel · Data quality',
  title: 'Multi-Source Contact Cleanup',
  description: [
    'Three messy exports (a CRM, an ad-platform lead list and an email list) merged into one reliable contact table. The pipeline standardises names, emails, phones, countries and dates, then links records of the same person. In this sample, 1,224 raw rows became 623 unique people, with 98% of duplicates merged and no two different people combined.',
    'Every rule is logged with a count and a before/after example, and anything uncertain goes to a review queue instead of being guessed. The workbook reconciles raw rows to the final list with live formulas. All data is fictional sample data.',
  ],
  tags: ['Python', 'pandas', 'Excel', 'Data quality', 'Deduplication'],
  link: { href: '/dashboards/contact-cleanup.html', label: 'Open the interactive merge explorer', external: false },
  extraLink: { href: '/downloads/Contact_Cleanup_Project.xlsx', label: 'Download the Excel workbook', download: true },
}

const monthlyReport: Project = {
  slides: 'rep',
  count: 3,
  wide: true,
  tag: 'Python · Reporting automation · QC',
  title: 'Automated Monthly Client Report',
  description: [
    'A script that turns a monthly ad-platform export into a finished, branded client report in one run: headline numbers against the previous month, a six-month trend, a campaign scorecard, plain-language findings and recommended actions. In this sample, it flags one campaign that takes 20% of spend and returns about 10 cents per dollar.',
    'Every report passes a data-check gate first. If a check fails, no report is produced. The download includes the script, the template, sample data and the reports for two months. All data is fictional sample data.',
  ],
  tags: ['Python', 'pandas', 'Reporting automation', 'Data quality'],
  link: { href: '/reports/monthly-report.html', label: 'Open the sample report', external: false },
  extraLink: { href: '/downloads/Monthly_Report_Pack.zip', label: 'Download the generator and samples', download: true },
}

const retail: Project = {
  slides: 'retail',
  count: 3,
  wide: true,
  tag: 'Excel · Retail analytics · Inventory',
  title: 'Retail Sales & Stock Health Dashboard',
  description: [
    'For a small retail shop: which products earn the money, which are about to run out, and where cash is stuck on the shelf. In this sample shop of 150 products, 43 bring in 80% of revenue, 14 need reordering now, and $31k could be freed from dead and overstocked items.',
    'The Excel workbook uses live formulas, a settings sheet for the reorder rules, an automatic reorder list and 11 reconciliation checks. This sample uses a different palette from the other projects, to show the same work in a retail brand. All data is fictional sample data.',
  ],
  tags: ['Excel', 'Inventory analysis', 'ABC analysis', 'Data quality'],
  link: { href: '/dashboards/retail-stock.html', label: 'Open the interactive dashboard', external: false },
  extraLink: { href: '/downloads/Retail_Sales_Stock_Health.xlsx', label: 'Download the Excel workbook', download: true },
}

const projects: Project[] = [
  {
    slides: 'dwh',
    count: 6,
    tag: 'SQL Server · Data engineering',
    title: 'Building a Sales Data Warehouse from Raw CRM & ERP Exports',
    description: [
      'A Microsoft SQL Server warehouse built on the Bronze-Silver-Gold medallion pattern: two disconnected source systems go in as CSV exports and come out as a documented, query-ready star schema for sales analytics.',
    ],
    tags: ['SQL Server', 'Data Modeling', 'ETL'],
    link: { href: `${GITHUB}/sql-data-warehouse-project`, label: 'View the repository with all code and queries' },
  },
  {
    slides: 'analytics',
    count: 6,
    tag: 'SQL · Analytics',
    title: 'Practical SQL Data Analytics',
    description: [
      'A comprehensive collection of SQL scripts focused on transforming raw data into meaningful business insights. They cover database exploration, measures and metrics, time-based trends, cumulative analytics, segmentation, and more, helping data analysts and BI professionals quickly explore, segment, and analyze data within a relational database. Each script focuses on a specific analytical theme and demonstrates SQL best practices.',
    ],
    tags: ['SQL', 'Analytics', 'Segmentation'],
    link: { href: `${GITHUB}/sql-data-analytics-project`, label: 'View the repository with all code and queries' },
  },
  {
    slides: 'powerbi',
    count: 4,
    tag: 'Power BI',
    title: 'Sales Performance Dashboard',
    description: [
      "An interactive Power BI report built on a SQL Server data warehouse (Bronze-Silver-Gold architecture) modeling four years of sales, customer, and product data. The report brings together KPI summary cards, a quarterly sales trend, and category/product breakdowns, all connected through DAX measures and cross-filtering slicers for country, order date, and category - turning a raw sales dataset into a single page that shows what's happening and where, at a glance.",
    ],
    tags: ['Power BI', 'DAX', 'SQL Server'],
    link: { href: `${GITHUB}/power-bi-sales-dashboard/tree/main`, label: 'View the repository' },
  },
  {
    slides: 'etf',
    count: 8,
    tag: 'Google Sheets',
    title: 'Irish ETFs and Crypto Live Portfolio - updated with functions',
    description: [
      "A two-tab Google Sheet that tracks a domestic investment portfolio's live value, historical contributions, and growth from an initial seed investment.",
      "The Portfolio tab pulls each holding's current price in real time through a custom function that scrapes the Tradegate exchange, alongside the client's number of holdings and a comparison of current vs. target allocation.",
      'The Contributions tab logs historical contributions and resulting growth over time, comparing performance against the amount originally invested.',
    ],
    tags: ['Google Sheets', 'IMPORTXML', 'Custom functions'],
  },
]

function ProjectBody({ p }: { p: Project }) {
  return (
    <div className={`flex flex-1 flex-col gap-2.5 ${p.wide ? 'p-7' : 'px-6 pb-6 pt-5'}`}>
      <span className="self-start rounded-full bg-[#e9cbc6]/60 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
        {p.tag}
      </span>
      <h3 className={`text-balance font-serif font-bold leading-tight text-ink ${p.wide ? 'text-2xl' : 'text-xl'}`}>
        {p.title}
      </h3>
      {p.description.map((d) => (
        <p key={d.slice(0, 32)} className="text-[0.96rem] leading-relaxed text-foreground/75">
          {d}
        </p>
      ))}
      <div className="mt-auto flex flex-col gap-3 border-t border-border pt-3.5">
        <div className="flex flex-wrap gap-x-3.5 gap-y-1 text-sm">
          {p.tags.map((t) => (
            <span key={t}>
              <span className="text-[0.7em] text-gold">◆ </span>
              {t}
            </span>
          ))}
        </div>
        {p.link && (
          <a
            href={p.link.href}
            {...(p.link.external === false ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            className="inline-flex items-center gap-1 self-start border-b border-current text-[0.95rem] font-semibold text-brand hover:text-gold"
          >
            {p.link.label}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
        {p.extraLink && (
          <a
            href={p.extraLink.href}
            {...(p.extraLink.download ? { download: true } : {})}
            className="inline-flex items-center gap-1 self-start border-b border-current text-[0.95rem] font-semibold text-brand hover:text-gold"
          >
            {p.extraLink.label}
          </a>
        )}
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="px-4 py-16 sm:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold">Portfolio</p>
        <h2 className="mt-1 text-balance font-serif text-3xl font-bold text-brand md:text-4xl">Projects Summary</h2>
        <p className="mb-9 mt-3 max-w-2xl text-foreground/75">
          Data engineering, analytics, and finance projects built end to end. Each preview rotates through the
          project&apos;s slides; hover to pause, or use the arrows and dots to browse.
        </p>

        <div className="grid gap-7">
          {[featured, adsDashboard, cleanup, monthlyReport, retail].map((w, i) => (
            <article
              key={w.slides}
              className="grid overflow-hidden rounded-2xl border border-border bg-white shadow-[0_10px_30px_-18px_rgba(58,42,48,.45)] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]"
            >
              <div className="self-start">
                <ProjectCarousel images={slidesFor(w.slides, w.count)} title={w.title} wide startDelay={i * 900} />
              </div>
              <ProjectBody p={w} />
            </article>
          ))}

          <div className="grid gap-7 md:grid-cols-2">
            {projects.map((p, i) => (
              <article
                key={p.slides}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_10px_30px_-18px_rgba(58,42,48,.45)]"
              >
                <ProjectCarousel images={slidesFor(p.slides, p.count)} title={p.title} startDelay={(i + 1) * 700} />
                <ProjectBody p={p} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
