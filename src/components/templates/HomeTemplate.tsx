import { getPostsForListing, Post } from '@/lib/api/posts/dataApi'
import ServicesCompact from '@/components/features/ServicesCompact'
import CompliancesCompact from '@/components/features/CompliancesCompact'
import IconHomeHero from '@/components/icons/IconHomeHero'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Calendar, CheckCircle2, ScanSearch } from 'lucide-react'

export default async function HomeTemplate({
    title,
    content,
}: {
    title?: string
    content?: string
} = {}) {
    void title
    void content
    const posts: Post[] = await getPostsForListing()

    return (
        <div className="font-[family-name:var(--font-inter)] bg-white text-slate-900">
            <main id="main-content" tabIndex={-1}>
                {/* Hero Section */}
                <div className="home-hero isolate mx-auto w-full px-6 py-12 lg:px-8 bg-slate-50 border-b border-slate-200">
                    <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 text-left md:flex-row">
                        <div className="flex flex-col max-w-2xl justify-center md:w-3/5">
                            <h1 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight mb-4">
                                WCAG, ADA & Section 508
                                <span className="block font-semibold text-2xl sm:text-3xl text-slate-700 mt-1">
                                    Web Accessibility Compliance Consultants
                                </span>
                            </h1>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                Expert manual auditing, VPAT® / ACR authoring, website remediation, and ADA litigation support by certified accessibility engineers.
                            </p>
                            <p className="mt-3 mb-0 text-lg font-bold text-slate-900">
                                No interns. No junior devs. Only professionals.
                            </p>
                        </div>

                        <div className="flex justify-center md:w-2/5 w-full">
                            <IconHomeHero aria-hidden="true" />
                        </div>
                    </div>

                    <div className="mx-auto mt-8 flex max-w-5xl flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                        <Link
                            href="/pricing"
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0E8168] px-6 py-3.5 text-base font-bold text-white shadow-md hover:bg-[#0a6b57] transition-colors"
                        >
                            View Services & Pricing <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/free-accessibility-scan"
                            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#0E8168] bg-white px-6 py-3 text-base font-bold text-[#0a6b57] shadow-md hover:bg-emerald-50 transition-colors"
                        >
                            <ScanSearch className="w-5 h-5" aria-hidden="true" />
                            Free Website Accessibility Check
                        </Link>
                    </div>
                </div>

                {/* Visually Appealing Trusted By Section */}
                <section className="py-10 bg-slate-50/80 border-b border-slate-200">
                    <div className="max-w-5xl mx-auto px-6">
                        <div className="text-center max-w-xl mx-auto mb-6">
                            <h2 className="text-sm font-bold text-slate-600 uppercase tracking-widest">
                                Trusted By
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#0E8168] transition-all flex items-center justify-center h-24 group">
                                <Image
                                    src="/coforma_logo.png"
                                    alt="Coforma"
                                    className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
                                    width={160}
                                    height={50}
                                />
                            </div>

                            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#0E8168] transition-all flex items-center justify-center h-24 group">
                                <Image
                                    src="/savvy_insure_logo.webp"
                                    alt="Savvy Insure"
                                    className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
                                    width={140}
                                    height={50}
                                />
                            </div>

                            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#0E8168] transition-all flex items-center justify-center h-24 group">
                                <Image
                                    src="/Mogli_Logo.png"
                                    alt="Mogli"
                                    className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
                                    width={140}
                                    height={50}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Compact Services Grid */}
                <ServicesCompact />

                {/* A11Y Studio monitoring */}
                <section aria-labelledby="studio-heading" className="py-14 bg-[#001d2f] text-white">
                    <div className="max-w-5xl mx-auto px-6 grid gap-10 md:grid-cols-5 items-center">
                        <div className="md:col-span-3">
                            <p className="flex items-center gap-3 mb-4">
                                <Image src="/images/a11y-studio-emblem.png" alt="" width={40} height={40} className="w-10 h-10" />
                                <span className="text-sm font-bold uppercase tracking-widest text-emerald-300">New: A11Y Studio</span>
                            </p>
                            <h2 id="studio-heading" className="text-2xl sm:text-3xl font-extrabold mb-4">
                                Keep your site accessible between audits
                            </h2>
                            <p className="text-lg text-slate-200 leading-relaxed mb-6">
                                Most accessibility checkers read your code. We use your site the way people with disabilities do, every week, then a certified specialist checks the results. Your team tracks every issue to a fix in A11Y Studio.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/services/accessibility-monitoring"
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#0E8168] px-6 py-3.5 font-bold text-white hover:bg-[#0a6b57] transition-colors"
                                >
                                    How A11Y Studio works <ArrowRight className="w-5 h-5" aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/services/accessibility-monitoring#plans"
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors"
                                >
                                    Plans from $499/month
                                </Link>
                            </div>
                        </div>
                        <ul className="md:col-span-2 space-y-3" role="list">
                            {[
                                'Weekly scans with keyboard, zoom, mobile and high contrast testing',
                                'A certified specialist manually reviews what the scan finds',
                                'Every issue tracked to a fix, and the next scan confirms the fixes it can check',
                                'A signed monthly report for leadership and procurement',
                            ].map((point) => (
                                <li key={point} className="flex gap-3 rounded-xl bg-white/5 border border-white/15 p-4 text-slate-100">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* The scan engine: claims here must match what a11y-engine actually does (see its README). */}
                    <div className="max-w-5xl mx-auto px-6 mt-12">
                        <h3 className="mt-0 mb-2 text-xl sm:text-2xl font-extrabold text-white">
                            A scan engine that goes further than a code check
                        </h3>
                        <p className="mt-0 mb-6 text-slate-300 max-w-3xl">
                            Our in-house engine tests what static code scanners miss, across all four WCAG principles. It renders each page in Chromium and WebKit, the engines behind Chrome and Safari, and operates it by keyboard across multiple viewports and user settings.
                        </p>
                        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" role="list">
                            {[
                                { principle: 'Perceivable', label: '8 conditions per page', body: 'Desktop, 200% and 400% zoom, phone portrait and landscape, high contrast, reduced motion and wider text spacing, to catch text that’s cut off, overlaps or scrolls sideways.' },
                                { principle: 'Operable', label: 'Keyboard only', body: 'Tabs through each page to find keyboard traps, controls you can’t reach, focus you can’t see and focus hidden behind sticky headers.' },
                                { principle: 'Understandable', label: 'Forms', body: 'Checks every field is labeled for screen readers, then submits required fields empty to check errors appear, are tied to their fields and don’t rely on color. Nothing is sent to your site.' },
                                { principle: 'Robust', label: 'Menus, dialogs and tabs', body: 'Opens each one with the keyboard and checks it tells screen readers what it is and whether it’s open or selected.' },
                            ].map((item) => (
                                <li key={item.principle} className="rounded-xl bg-white/5 border border-white/15 p-5">
                                    <h4 className="m-0 text-2xl font-extrabold text-emerald-300">{item.principle}</h4>
                                    <p className="mt-1 mb-3 text-sm font-bold uppercase tracking-wider text-white">{item.label}</p>
                                    <p className="m-0 text-sm text-slate-300 leading-relaxed">{item.body}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Compact Compliance Standards Bar */}
                <CompliancesCompact />





                {/* Articles List */}
                {posts && posts.length > 0 && (
                    <section className="py-16 bg-white border-t border-slate-100">
                        <div className="max-w-5xl mx-auto px-6">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
                                <div>
                                    <span className="text-xs font-bold text-[#0E8168] uppercase tracking-wider block mb-1">
                                        Insights & Best Practices
                                    </span>
                                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                                        Accessibility Articles
                                    </h2>
                                </div>
                                <Link
                                    href="/blog"
                                    className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#0E8168] hover:text-[#0a6b57] transition-colors"
                                >
                                    View All Articles
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {posts.slice(0, 3).map((post: Post) => (
                                    <Link
                                        key={post.id}
                                        href={`/blog/${post.slug}`}
                                        className="group flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:border-[#0E8168]/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden focus-visible:ring-2 focus-visible:ring-[#0E8168] focus-visible:outline-none"
                                    >
                                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                                            {post.featured_image_url ? (
                                                <Image
                                                    src={post.featured_image_url}
                                                    alt=""
                                                    fill
                                                    sizes="(max-width: 640px) 100vw, 33vw"
                                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#084A3B]/10 to-slate-100 text-[#084A3B]">
                                                    <Calendar className="w-8 h-8 opacity-40" />
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-5 flex flex-col flex-1 justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2.5">
                                                    <Calendar className="w-3.5 h-3.5 text-[#0E8168]" />
                                                    <time dateTime={new Date(post.date).toISOString().split('T')[0]}>
                                                        {new Date(post.date).toLocaleDateString('en-US', {
                                                            year: 'numeric',
                                                            month: 'short',
                                                            day: 'numeric',
                                                        })}
                                                    </time>
                                                </div>
                                                <h3
                                                    className="font-bold text-base text-slate-900 group-hover:text-[#0E8168] transition-colors leading-snug"
                                                    dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                                                />
                                            </div>

                                            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center text-xs font-bold text-[#0E8168] group-hover:text-[#0a6b57]">
                                                Read Article
                                                <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </main>
        </div>
    )
}
