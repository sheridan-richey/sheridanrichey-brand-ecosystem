'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
  communityCode?: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export default function ContactForm() {
  const searchParams = useSearchParams()
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    communityCode: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    const source = searchParams.get('source')
    const code = searchParams.get('code')
    const subject = searchParams.get('subject')

    if (source === 'community' && code) {
      setFormData(prev => ({
        ...prev,
        subject: 'Community Access Request',
        communityCode: code,
        message: `I'm requesting access to The ZAG Collective community. Access Code: ${code}\n\nPlease tell me about your situation and how you're applying the ZAG Matrix framework...`
      }))
    } else if (subject) {
      setFormData(prev => ({
        ...prev,
        subject: decodeURIComponent(subject)
      }))
    }
  }, [searchParams])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.subject || formData.subject === 'Select a topic') {
      newErrors.subject = 'Please select a topic'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message must be at least 10 characters long'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          newsletterSignup: false,
          communityCode: formData.communityCode,
          source: searchParams.get('source') || 'contact_page',
          _hp_company: '',
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('Contact form submission failed:', errorData)
        setSubmitStatus('error')
        return
      }

      await response.json()

      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        communityCode: ''
      })

      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)

    } catch (error) {
      console.error('Contact form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-smoke p-8">
      {submitStatus === 'success' && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-medium">
            Thank you! Your message has been sent successfully. I&apos;ll get back to you soon.
            {formData.subject === 'Speaking Engagement' && (
              <span className="block mt-2">I&apos;ll review your speaking inquiry and get back to you within 24 hours.</span>
            )}
          </p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 font-medium">
            Sorry, there was an error sending your message. Please try again or email me directly at sheridan@sheridanrichey.com
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div
          className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="_hp_company">Company</label>
          <input
            type="text"
            name="_hp_company"
            id="_hp_company"
            tabIndex={-1}
            autoComplete="off"
            value=""
            onChange={() => {}}
            data-testid="contact-honeypot"
          />
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-phantom font-manrope">
            Name *
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleInputChange}
            className={`mt-2 block w-full rounded-md border px-3 py-2 text-phantom placeholder-graphite focus:outline-none focus:ring-primary-500 font-manrope ${
              errors.name ? 'border-red-300 focus:border-red-500' : 'border-smoke focus:border-primary-500'
            }`}
            placeholder="Your name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-phantom font-manrope">
            Email *
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleInputChange}
            className={`mt-2 block w-full rounded-md border px-3 py-2 text-phantom placeholder-graphite focus:outline-none focus:ring-primary-500 font-manrope ${
              errors.email ? 'border-red-300 focus:border-red-500' : 'border-smoke focus:border-primary-500'
            }`}
            placeholder="your.email@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-phantom font-manrope">
            Subject *
          </label>
          <select
            name="subject"
            id="subject"
            value={formData.subject}
            onChange={handleInputChange}
            className={`mt-2 block w-full rounded-md border px-3 py-2 text-phantom focus:outline-none focus:ring-primary-500 font-manrope ${
              errors.subject ? 'border-red-300 focus:border-red-500' : 'border-smoke focus:border-primary-500'
            }`}
          >
            <option value="">Select a topic</option>
            {formData.communityCode && (
              <option value="Community Access Request">Community Access Request</option>
            )}
            <option value="Executive Coaching">Executive Coaching</option>
            <option value="Speaking Engagement">Speaking Engagement</option>
            <option value="ZAG Matrix Workshop">ZAG Matrix Workshop</option>
            <option value="Partnership Opportunity">Partnership Opportunity</option>
            <option value="General Inquiry">General Inquiry</option>
          </select>
          {errors.subject && (
            <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-phantom font-manrope">
            Message *
          </label>
          <textarea
            name="message"
            id="message"
            rows={4}
            value={formData.message}
            onChange={handleInputChange}
            className={`mt-2 block w-full rounded-md border px-3 py-2 text-phantom placeholder-graphite focus:outline-none focus:ring-primary-500 font-manrope ${
              errors.message ? 'border-red-300 focus:border-red-500' : 'border-smoke focus:border-primary-500'
            }`}
            placeholder="Tell me about your situation and how I can help..."
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-600">{errors.message}</p>
          )}
        </div>

        {formData.communityCode && (
          <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
            <p className="text-teal-800 text-sm font-medium">
              Community Access Code: <code className="bg-teal-100 px-2 py-1 rounded font-mono">{formData.communityCode}</code>
            </p>
            <p className="text-teal-700 text-sm mt-1">
              This code shows you&apos;ve read the community page and understand the process.
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary font-manrope disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}
