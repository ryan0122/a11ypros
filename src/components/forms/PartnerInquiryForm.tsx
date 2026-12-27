'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Input from '@/components/forms/Input'
import TextArea from '@/components/forms/TextArea'
import Button from '@/components/forms/Button'
import { recordNetlifySubmission } from '@/utils/recordNetlifySubmission'
import { getLeadSourceFields } from '@/utils/leadSource'

const ROLES = ['Named accessibility lead', 'Independent auditor', 'Not sure yet']

type Required = 'contact-first-name' | 'contact-last-name' | 'contact-email' | 'organization-name'
const REQUIRED_ORDER: Required[] = ['contact-first-name', 'contact-last-name', 'contact-email', 'organization-name']

const selectClass =
    'w-full rounded-md border-2 border-[#001d2f] bg-white p-2 text-base font-medium text-slate-800 focus:border-[#0E8168] focus:outline focus:outline-2 focus:outline-transparent focus:shadow-[0_0_0_2px_#fff,0_0_0_5px_#0E8168]'

function validate(data: FormData): Partial<Record<Required, string>> {
    const errors: Partial<Record<Required, string>> = {}
    const value = (name: Required) => String(data.get(name) ?? '').trim()
    if (!value('contact-first-name')) errors['contact-first-name'] = 'Enter your first name'
    if (!value('contact-last-name')) errors['contact-last-name'] = 'Enter your last name'
    if (!value('contact-email')) errors['contact-email'] = 'Enter your work email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('contact-email'))) errors['contact-email'] = 'Enter an email address like name@company.com'
    if (!value('organization-name')) errors['organization-name'] = 'Enter your company'
    return errors
}

/** The inquiry form on the RFP and bid support page. It goes to the lead inbox as "partner-inquiry". */
export default function PartnerInquiryForm() {
    const router = useRouter()
    const formRef = useRef<HTMLFormElement>(null)
    const [errors, setErrors] = useState<Partial<Record<Required, string>>>({})
    const [submitError, setSubmitError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const errorRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (submitError) errorRef.current?.focus()
    }, [submitError])

    // Clear a field's message as soon as what's typed is valid. Not on blur: clearing it then
    // shifts the form while the submit button is being clicked, and the click misses.
    const clearIfFilled = (name: Required) => () => {
        if (!errors[name]) return
        const data = new FormData(formRef.current!)
        if (!validate(data)[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const form = event.currentTarget
        const data = new FormData(form)
        const found = validate(data)
        setErrors(found)
        const first = REQUIRED_ORDER.find((name) => found[name])
        if (first) {
            form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus()
            return
        }
        if (data.get('bot-field')) {
            router.push('/contact-us-thank-you')
            return
        }

        setSubmitError(null)
        setIsSubmitting(true)
        data.set('source-page', window.location.pathname)
        Object.entries(getLeadSourceFields()).forEach(([key, value]) => data.set(key, value))

        const fields: Record<string, string> = {}
        data.forEach((value, key) => {
            if (typeof value === 'string') fields[key] = value
        })
        recordNetlifySubmission(fields)

        try {
            const res = await fetch('/api/contact', { method: 'POST', body: data })
            if (!res.ok) throw new Error(`Server responded with ${res.status}`)
            router.push('/contact-us-thank-you')
        } catch (error) {
            setSubmitError(
                error instanceof TypeError
                    ? 'We couldn’t reach our server. Check your connection and try again.'
                    : 'Your message didn’t go through. Please try again, or call +1 (720) 722-1775.',
            )
            setIsSubmitting(false)
        }
    }

    return (
        <form
            ref={formRef}
            name="partner-inquiry"
            method="POST"
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby="bid-inquiry"
            className="text-slate-800"
        >
            <input type="hidden" name="form-name" value="partner-inquiry" />
            <p className="hidden" aria-hidden="true">
                <label>
                    Don’t fill this out if you are human: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
            </p>

            {submitError && (
                <div ref={errorRef} tabIndex={-1} role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                    {submitError}
                </div>
            )}

            <p className="mt-0 mb-4 text-sm text-slate-700">
                <span className="text-[#da3940]">*</span> indicates a required field
            </p>

            <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                <Input label="First name" name="contact-first-name" id="partner-first-name" autoComplete="given-name" required
                    errorText={errors['contact-first-name']} aria-invalid={!!errors['contact-first-name']} onChange={clearIfFilled('contact-first-name')} disabled={isSubmitting} />
                <Input label="Last name" name="contact-last-name" id="partner-last-name" autoComplete="family-name" required
                    errorText={errors['contact-last-name']} aria-invalid={!!errors['contact-last-name']} onChange={clearIfFilled('contact-last-name')} disabled={isSubmitting} />
            </div>
            <Input label="Work email" name="contact-email" id="partner-email" type="email" autoComplete="email" required
                errorText={errors['contact-email']} aria-invalid={!!errors['contact-email']} onChange={clearIfFilled('contact-email')} disabled={isSubmitting} />
            <Input label="Company" name="organization-name" id="partner-organization" autoComplete="organization" required
                errorText={errors['organization-name']} aria-invalid={!!errors['organization-name']} onChange={clearIfFilled('organization-name')} disabled={isSubmitting} />
            <Input label="Link to the RFP" name="rfp-link" id="partner-rfp-link" inputMode="url" autoComplete="off" disabled={isSubmitting} />
            {/* A text field, not type="date": browser date pickers vary in accessibility, and the date is only read in an email. */}
            <div className="grid grid-cols-1 items-end gap-x-5 sm:grid-cols-2">
                <Input label="Proposal due date" name="rfp-due-date" id="partner-due-date" hintText="For example, January 15, 2027" autoComplete="off" disabled={isSubmitting} />
                <div className="mb-5 flex flex-col">
                    <label htmlFor="partner-role" className="mb-2 block">Role you need</label>
                    <select id="partner-role" name="partner-role" defaultValue="" className={selectClass} disabled={isSubmitting}>
                        <option value="">Choose one</option>
                        {ROLES.map((role) => <option key={role}>{role}</option>)}
                    </select>
                </div>
            </div>
            <TextArea label="Anything else I should know?" name="contact-message" id="partner-notes" disabled={isSubmitting} />

            <Button
                type="submit"
                disabled={isSubmitting}
                className={`w-full rounded-xl border-none px-6 py-4 text-center text-base font-bold text-white shadow-md transition-all ${isSubmitting ? 'cursor-not-allowed bg-slate-500' : 'bg-[#0E8168] hover:bg-[#0a6b57]'}`}
            >
                {isSubmitting ? 'Sending…' : 'Send to Ryan'}
            </Button>
            <p className="mt-4 mb-0 text-sm text-slate-700">
                Your information is used to reply to your inquiry. See our{' '}
                <Link href="/privacy-policy" className="font-semibold text-[#0a6b57] underline">Privacy Policy</Link>.
            </p>
        </form>
    )
}
