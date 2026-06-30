import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Button } from './Button'

interface ContactFormValues {
  name: string
  email: string
  message: string
}

export const ContactForm = () => {
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>()

  const onSubmit = async (values: ContactFormValues) => {
    try {
      setStatusMessage(null)
      const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mpqebwye'
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      })

      if (response.ok) {
        setStatusMessage('Thanks! Your message has been received. I will respond within 24 hours.')
        reset()
      } else {
        const data = await response.json()
        if (Object.hasOwn(data, 'errors')) {
          setStatusMessage(data.errors.map((error: any) => error.message).join(', '))
        } else {
          setStatusMessage('Oops! There was a problem submitting your form.')
        }
      }
    } catch (error) {
      console.error(error)
      setStatusMessage('Something went wrong. Please check your internet connection and try again.')
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-3xl bg-white p-8 shadow-xl shadow-slate-900/10 dark:bg-slate-900 dark:shadow-black/40"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-secondary dark:text-white/70">
          Name
        </label>
        <input
          id="name"
          type="text"
          placeholder="Your name"
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-primary shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
          {...register('name', { required: 'Please share your name so I know how to address you.' })}
        />
        {errors.name && <p className="mt-2 text-sm text-rose-500">{errors.name.message}</p>}
      </div>
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-secondary dark:text-white/70"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@gmail.com"
          className="font-mono mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-primary shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
          {...register('email', {
            required: 'Email helps me get in touch with you.',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Please enter a valid email address.',
            },
          })}
        />
        {errors.email && <p className="mt-2 text-sm text-rose-500">{errors.email.message}</p>}
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-secondary dark:text-white/70"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Share details about your project, timeline, or goals."
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-primary shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-white/10 dark:bg-slate-800 dark:text-white"
          {...register('message', {
            required: 'A short message helps me ensure we are the right fit.',
            minLength: { value: 20, message: 'Please provide at least 20 characters.' },
          })}
        />
        {errors.message && <p className="mt-2 text-sm text-rose-500">{errors.message.message}</p>}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-secondary dark:text-white/70">
          Response time:{' '}
          <span className="font-semibold text-primary dark:text-white">within 24 hours</span>
        </p>
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </Button>
      </div>
      {statusMessage && (
        <p className="text-sm font-medium text-primary dark:text-white">{statusMessage}</p>
      )}
    </motion.form>
  )
}

