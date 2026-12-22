import type { Metadata } from 'next'
import Link from 'next/link'
import { pageStructuredData, serviceNode, toJsonLd } from '@/lib/seo/structuredData'
import {
    ShieldAlert,
    AlertTriangle,
    Search,
    Hammer,
    FileText,
    ArrowRight,
    Receipt,
    Scale,
    Zap,
} from 'lucide-react'

const siteUrl = process.env.NEXT_PUBLIC_URL || 'https://a11ypros.com'
const pageTitle = 'Technical ADA Litigation Support & Remediation - A11Y Pros'
const pageDescription =
    'Technical ADA litigation support alongside your legal counsel: manual WCAG 2.2 AA audits, code-level remediation, and VPAT/ACR documentation.'

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: `${siteUrl}/services/ada-litigation-support` },
    openGraph: {
        title: pageTitle,
        description: pageDescription,
        type: 'website',
        url: `${siteUrl}/services/ada-litigation-support`,
        images: [{ url: `${siteUrl}/og_banner.jpg`, alt: 'A11Y Pros Logo', width: 1200, height: 630 }],
    },
    twitter: {
        card: 'summary_large_image',
        title: pageTitle,
        description: pageDescription,
        images: [`${siteUrl}/og_banner.jpg`],
    },
}

const roadmapSteps = [
    {
        step: '01',
        title: 'Accessibility Audit & Remediation Roadmap',
        icon: <Search className="w-6 h-6" aria-hidden="true" />,
        what: 'We perform deep-dive manual and automated testing on the unique templates and functional states of your site using a combination of browsers, devices and screen readers (Windows, OSX, iPhone, Android, VoiceOver, NVDA, JAWS, TalkBack).',
        goal: "This audit produces a comprehensive WCAG 2.2 AA conformance report (covering every WCAG 2.1 AA criterion commonly referenced in accessibility claims) documenting accessibility barriers across the tested scope, prioritized by user impact and WCAG severity. The deliverable is a formal Remediation Roadmap your legal counsel can reference to document good-faith accessibility progress.",
    },
    {
        step: '02',
        title: 'Remediation (The Fix)',
        icon: <Hammer className="w-6 h-6" aria-hidden="true" />,
        what: 'Based on the audit findings and the detailed remediation roadmap we deliver, we begin fixing your site at the code level. This includes custom component updates for complex templates, structural code changes for deeper issues, and targeted adjustments for content barriers, all prioritized by user impact and WCAG severity.',
        goal: 'Resolve identified accessibility barriers efficiently and at the source, focusing budget on the highest-impact issues first. All fixes are implemented directly in the source code (never via overlays or automated patches) to address root causes and support ongoing WCAG conformance.',
    },
    {
        step: '03',
        title: 'Verification & Formal VPAT/ACR',
        icon: <FileText className="w-6 h-6" aria-hidden="true" />,
        what: 'Once fixes are live, we re-test the remediated scope to verify they work. We then author and deliver your formal VPAT 2.5Rev / ACR document detailing point-in-time conformance to WCAG 2.2 Level AA, including clear documentation of any remaining technical barriers and the steps taken to address them.',
        goal: "This is your documented technical record of conformance at the time of testing: an independent report showing how the audited scope aligns with WCAG 2.2 AA (and therefore 2.1 AA) that your legal counsel can use alongside your ongoing accessibility program.",
    },
]

export default function ADALitigationSupport() {
    return (
        <main id="main-content" tabIndex={-1}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: toJsonLd(
                        pageStructuredData({
                            path: '/services/ada-litigation-support',
                            title: pageTitle,
                            description: pageDescription,
                            crumbs: [
                                { name: 'Services', path: '/services' },
                                { name: 'ADA Litigation Support', path: '/services/ada-litigation-support' },
                            ],
                            extra: [
                                serviceNode({
                                    path: '/services/ada-litigation-support',
                                    name: 'Technical ADA Litigation Support & Remediation',
                                    description: pageDescription,
                                    serviceType: 'Accessibility Auditing and Remediation',
                                }),
                            ],
                        })
                    ),
                }}
            />
            {/* ── Hero ── */}
            <section
                aria-labelledby="hero-heading"
                className="relative overflow-hidden pt-24 pb-32 text-white bg-[#001d2f]"
            >
                {/* Decorative background icon — hidden from assistive tech */}
                <Scale
                    aria-hidden="true"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-[720px] h-[720px] text-white opacity-[0.04] pointer-events-none select-none"
                />
                <div className="max-w-6xl mx-auto px-6 relative">
                    <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8 bg-[#0E8168] text-[#fff]">
                        <ShieldAlert size={14} aria-hidden="true" />
                        Technical Litigation Support &amp; Remediation
                    </p>

                    <h1
                        id="hero-heading"
                        className="text-5xl md:text-7xl font-black tracking-tight mb-8 max-w-4xl leading-[1.1]"
                    >
                        Technical ADA Support for Title III Website Claims.
                    </h1>
                    <p className="text-xl text-white max-w-2xl mb-4 leading-relaxed">
                        Small businesses face ADA Title III demand letters and lawsuits
                        every day, often with little warning and no clear technical plan.
                        A11Y Pros works alongside your legal counsel to identify
                        accessibility barriers and map out a clear path to remediation.
                    </p>

                    <p className="text-xl text-white max-w-2xl mb-12 leading-relaxed">
                        From manual WCAG auditing to code-level remediation and VPAT/ACR
                        documentation, we handle the technical work so your team and
                        attorneys can move forward with confidence.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="/contact-us"
                            className="px-10 py-5 rounded-xl font-black text-lg shadow-2xl transition-all flex items-center justify-center gap-3 bg-[#0E8168] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                           Talk to an Expert Today{' '}
                            <ArrowRight size={20} aria-hidden="true" />
                        </Link>
                        <Link
                            href="#roadmap"
                            className="px-10 py-5 rounded-xl font-bold text-lg border-2 border-[#ccd2d5] transition-all hover:bg-white/10 flex items-center justify-center gap-2 text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            View the Process
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── Threat ── */}
            <section
                aria-labelledby="litigation-heading"
                className="max-w-5xl mx-auto px-6 py-20"
            >
                <h2
                    id="litigation-heading"
                    className="text-4xl font-bold mb-6"
                >
                    The Rising Threat of{' '}
                    <span className="text-[#b02027]">ADA Website Litigation</span>
                </h2>
                <p className="text-lg text-gray-700 mb-10 leading-relaxed ">
                    Aggressive litigators use automated scanners to target thousands of
                    businesses a month. If your site has keyboard traps, missing labels, poor contrast, or other accessibility issues, you are a target. Settlements average{' '}
                    <strong>$15,000–$50,000</strong> plus your own legal fees and
                    most businesses have no plan when the demand letter arrives.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none p-0 mb-16">
                    {[
                        'Demand letters often arrive with a 10-day response window, leaving little time to act.',
                        'Aggressive litigators file hundreds of cases per month using automated scanning tools.',
                        `Most businesses don't budget for this — by the time a demand arrives, options are limited.`,
                    ].map((item) => (
                        <li
                            key={item}
                            className="flex gap-3 p-5 rounded-2xl bg-red-50 border border-red-100"
                        >
                            <AlertTriangle
                                size={20}
                                className="text-[#b02027] flex-shrink-0 mt-0.5"
                                aria-hidden="true"
                            />
                            <span className="text-sm font-semibold leading-relaxed">{item}</span>
                        </li>
                    ))}
                </ul>

                {/* ── Cost of Reacting Too Late ── */}
                <h3 className="text-2xl text-center font-black tracking-tight mb-6 text-[#b02027]">
                    The Escalating Cost of Reacting Too Late
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    {[
                        {
                            heading: 'Repeat Lawsuits Are the New Normal',
                            body: 'Over 1,400 businesses faced multiple ADA claims in 2025 alone — even after previous settlements. One quick fix rarely ends the cycle; plaintiffs return when issues reappear or new barriers emerge.',
                            sub: 'Hidden ongoing exposure: $20k–$100k+ in cumulative legal and remediation costs across repeat filings.',
                            citation: {
                                url: 'https://accessiblemindstech.com/ada-web-lawsuits-2026-insights-from-2025-filings/',
                                label: 'Accessible Minds Tech: ADA Lawsuit Trends',
                            },
                        },
                        {
                            heading: 'Hidden Demand Letters Add Up Fast',
                            body: 'Pre-lawsuit demand letters go largely untracked each year — used to pressure businesses into quick private settlements that never appear in court records.',
                            sub: 'Attorney fees, settlement payouts, and remediation work frequently cost more than the original demand itself.',
                            citation: {
                                url: 'https://www.ecomback.com/ada-website-lawsuits-recap-report/2025-mid-year-ada-website-lawsuit-report',
                                label: 'EcomBack: ADA Lawsuit Recap Report',
                            },
                        },
                        {
                            heading: 'Industry & Geographic Hotspots Amplify Risk',
                            body: 'E-commerce sites captured 70% of cases in 2025, while states like New York, Florida, California, and rising areas (e.g., Illinois up 746% YoY) drive filings. Overlay widgets failed in 22%+ of targeted sites.',
                            sub: 'Businesses in high-risk sectors or states face 30–50% higher average exposure.',
                            citation: {
                                url: 'https://darroweverett.com/ada-website-accessibility-litigation-insights-legal-analysis/',
                                label: 'Darrow Everett: ADA Litigation Insights',
                            },
                        },
                    ].map((card) => (
                        <div
                            key={card.heading}
                            className="flex flex-col gap-3 p-6 rounded-2xl bg-[#001d2f] text-white"
                        >
                            <h4 className="text-sm font-black uppercase tracking-widest text-[#d4e300] leading-snug">
                                {card.heading}
                            </h4>
                            <p className="text text-white leading-relaxed">{card.body}</p>
                            <p className="text-sm font-bold text-white border-t border-gray-700 pt-3 mt-auto leading-relaxed">
                                {card.sub}
                            </p>
                            {card.citation && (
                                <a
                                    href={card.citation.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs text-[#d4e300] underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4e300] mt-1"
                                >
                                    {card.citation.label}
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            )}
                        </div>
                    ))}
                </div>
                <div className="p-6 rounded-2xl bg-[#7a1519] text-white mb-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest mb-1">
                            Estimated Total Exposure
                        </p>
                        <p className="text-white max-w-md">
                           Including repeats, hidden demands, rush fixes, and fees with nearly 5,000 website accessibility lawsuits filed in federal and state courts in 2025, and federal filings up 27% over 2024.
                        </p>
                        
                    </div>
                    <div className='text-right w-2/5 flex-shrink-0'>
                    <p className="text-5xl font-black font-mono flex-shrink-0">$50,000+</p>
                    <small className='line-clamp-2 mt-2'>Estimated based on average settlement, defense fees, and remediation costs. Actual costs vary by case.</small>
                    </div>
                </div>

                {/* ── Proactive Path ── */}
                {/* <h3 className="text-2xl font-black uppercase tracking-tight mb-6 text-[#0E8168]">
                    The Proactive Path with A11Y Pros
                </h3>
                <p className="text-gray-600 mb-8 leading-relaxed max-w-2xl">
                    Avoid lawsuits altogether with a structured compliance program —
                    at a fraction of reactive costs. Here&apos;s what we deliver:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 mb-10">
                    {[
                        'WCAG Conformance Audits',
                        'Manual Screen Reader Testing',
                        'Code-Level Remediation',
                        'Formal VPAT/ACR Authoring',
                        
                    ].map((item) => (
                        <li
                            key={item}
                            className="flex items-center gap-3 p-5 rounded-2xl bg-emerald-50 border border-emerald-100"
                        >
                            <CheckCircle
                                size={20}
                                className="text-emerald-600 flex-shrink-0"
                                aria-hidden="true"
                            />
                            <span className="text-sm font-semibold text-gray-800">{item}</span>
                        </li>
                    ))}
                </ul>
                <Button
                    href="/contact-us"
                    className="inline-flex items-center gap-3 px-10 py-5 rounded-xl font-black text-lg shadow-xl transition-all hover:scale-105 bg-[#0E8168] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8168]"
                >
                    Start Your Audit Now <ArrowRight size={20} aria-hidden="true" />
                </Button> */}
            </section>

            {/* ── 3-Step Compliance Roadmap ── */}
            <section
                id="roadmap"
                aria-labelledby="roadmap-heading"
                className="py-24 bg-[#f0eee4]"
            >
                <div className="max-w-6xl mx-auto px-6">
                    <div className="mb-16">
                        <h2
                            id="roadmap-heading"
                            className="text-4xl font-black mb-4 uppercase tracking-tight text-center"
                        >
                            The 3-Step Compliance Roadmap
                        </h2>
                        <p className="font-medium">
                            In an era of surging ADA website lawsuits, driven by automated scanners and aggressive plaintiffs, meaningful accessibility requires more than quick fixes or overlays. Our 3-step roadmap guides you from thorough discovery to code-level remediation and formal documentation, helping your team align with WCAG 2.2 Level AA standards, address high-impact barriers, and document good-faith accessibility progress in coordination with your legal counsel.
                        </p>
                    </div>

                    <ol className="space-y-12 list-none p-0 relative">
                        {/* Decorative vertical line — hidden from assistive tech */}
                        <li aria-hidden="true" className="hidden lg:block absolute left-8 top-0 bottom-0 w-1 bg-stone-300 pointer-events-none" />

                        {roadmapSteps.map((s) => (
                            <li
                                key={s.step}
                                className="relative flex flex-col lg:flex-row gap-8 items-start"
                            >
                                <span
                                    aria-hidden="true"
                                    className="relative z-10 flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg bg-[#0E8168] text-[#fff]"
                                >
                                    {s.step}
                                </span>

                                <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-stone-200 flex-grow">
                                    <h3 className="text-2xl font-bold flex items-center gap-3 mb-6">
                                        <span
                                            className="text-[#0E8168]"
                                            aria-hidden="true"
                                        >
                                            {s.icon}
                                        </span>
                                        {s.title}
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div>
                                            <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3">
                                                What Happens
                                            </h4>
                                            <p className="text-gray-700 text-sm leading-relaxed">
                                                {s.what}
                                            </p>
                                        </div>
                                        <div className="p-6 rounded-2xl bg-[#f9f8f2]">
                                            <h4 className="text-xs font-black uppercase tracking-widest text-emerald-800 mb-3 flex items-center gap-2">
                                                <Zap
                                                    size={14}
                                                    aria-hidden="true"
                                                />{' '}
                                                The Goal
                                            </h4>
                                            <p className="text-emerald-900 text-sm font-semibold leading-relaxed">
                                                {s.goal}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ── IRS Tax Credit ── */}
            <section
                id="tax-credit"
                aria-labelledby="tax-credit-heading"
                className="py-24"
            >
                <div className="max-w-5xl mx-auto px-6">
                    <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl">
                        <div className="p-8 md:p-16">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                                <div>
                                    <p className="flex items-center gap-2 text-emerald-800 font-black uppercase tracking-widest text-sm mb-2">
                                        <Receipt
                                            size={18}
                                            aria-hidden="true"
                                        />{' '}
                                        Financial Subsidy
                                    </p>
                                    <h2
                                        id="tax-credit-heading"
                                        className="text-4xl font-black leading-tight"
                                    >
                                        The IRS Disabled Access Credit
                                    </h2>
                                </div>
                                <div className="bg-stone-100 p-4 rounded-2xl border border-stone-200 text-center flex-shrink-0">
                                    <span className="block text-xs font-bold text-gray-500 uppercase">
                                        IRS Form
                                    </span>
                                    <span className="text-2xl font-black text-gray-800">
                                        8826
                                    </span>
                                </div>
                            </div>

                            <p className="text-lg text-gray-700 mb-10 leading-relaxed">
                                Eligible small businesses may be able to use
                                federal tax incentives to help offset
                                accessibility costs via{' '}
                                <strong>IRS Form 8826</strong>. This credit was
                                designed to help qualifying small businesses
                                cover eligible expenses associated with
                                improving access for people with disabilities.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                                {[
                                    {
                                        title: 'Eligibility',
                                        body: 'Gross receipts of $1M or less or 30 or fewer full-time employees in the preceding year.',
                                    },
                                    {
                                        title: 'The Credit',
                                        body: '50% of eligible expenses above $250, capped at $5,000 per year.',
                                        highlight: '$5,000 per year',
                                    },
                                    {
                                        title: 'Potential Costs',
                                        body: 'May include eligible accessibility audits, manual testing, and remediation expenses depending on IRS rules and your business circumstances.',
                                    },
                                ].map((card) => (
                                    <div
                                        key={card.title}
                                        className="p-6 rounded-2xl bg-stone-50 border border-stone-100"
                                    >
                                        <h3 className="font-bold mb-2 text-gray-900">
                                            {card.title}
                                        </h3>
                                        <p className="text-gray-600">
                                            {card.body}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <p className="text-sm text-gray-700 bg-stone-50 border border-stone-200 rounded-2xl p-5 mb-10 leading-relaxed">
                                <strong>Tax Disclaimer:</strong> A11Y Pros does
                                not provide tax or accounting advice.
                                Eligibility for the IRS Disabled Access Credit
                                (Form 8826) depends on your specific business
                                circumstances and current IRS guidance. Please
                                consult a qualified CPA or tax advisor before
                                claiming this credit.
                            </p>

                            <div className="flex justify-center">
                                <a
                                    href="https://www.irs.gov/newsroom/tax-benefits-to-help-offset-the-cost-of-making-businesses-accessible-to-people-with-disabilities"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 font-bold underline text-[#0E8168] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8168]"
                                >
                                    Read official IRS documentation{' '}
                                    <ArrowRight size={16} aria-hidden="true" />
                                    <span className="sr-only">
                                        (opens in a new tab)
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Legal Disclaimer ── */}
            <section
                aria-labelledby="legal-disclaimer-heading"
                className="pb-24"
            >
                <div className="max-w-5xl mx-auto px-6">
                    <div className="p-8 md:p-10 rounded-3xl bg-[#f9f8f2] border border-stone-300 text-gray-800">
                        <h2
                            id="legal-disclaimer-heading"
                            className="text-xl font-black text-[#001d2f] mb-4 flex items-center gap-2.5"
                        >
                            <Scale
                                size={20}
                                className="text-[#0E8168] flex-shrink-0"
                                aria-hidden="true"
                            />
                            Important Notice: Technical Consulting, Not Legal Advice
                        </h2>
                        <div className="space-y-3 text-sm leading-relaxed">
                            <p>
                                <strong>Not a Law Firm:</strong> A11Y Pros is a
                                digital accessibility consultancy, not a law
                                firm, and does not have attorneys on staff.
                                Nothing on this website or in our deliverables
                                constitutes legal advice, legal representation,
                                or an opinion on legal liability.
                            </p>
                            <p>
                                <strong>Point-in-Time Technical Scope:</strong>{' '}
                                Our audits, code remediation, and VPAT/ACR
                                reports reflect a point-in-time technical
                                evaluation of the agreed scope against WCAG
                                standards. Because websites change continuously
                                and legal interpretations evolve, no technical
                                audit or remediation service can guarantee
                                permanent compliance or immunity from ADA demand
                                letters or lawsuits.
                            </p>
                            <p>
                                <strong>Working With Your Legal Counsel:</strong>{' '}
                                If you have received an ADA demand letter or
                                lawsuit, consult a qualified ADA defense
                                attorney promptly. We regularly coordinate
                                directly with our clients&apos; legal counsel,
                                including under attorney-directed engagements
                                where appropriate.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
