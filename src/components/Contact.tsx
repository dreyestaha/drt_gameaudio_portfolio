import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import SectionTitle from './SectionTitle';
import { btnPrimary } from './ui';

const field =
  'w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-base text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-accent';

export default function ContactSection() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setStatus('sending');
    emailjs.sendForm('service_9m6q5nq', 'template_zqhyxwi', form.current, '440KN9BV-OQZ2I9eh')
      .then(() => {
        setStatus('sent');
        form.current?.reset();
      })
      .catch(() => setStatus('error'));
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-neutral-950 border-t border-white/5 px-4 sm:px-5 py-16 sm:py-24"
    >
      <div className="max-w-4xl mx-auto">
        <SectionTitle index="06">Contact</SectionTitle>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12 text-gray-300">
          <div>
            <p className="text-lg leading-relaxed">
              Have a game in the works? Tell me about your project, its mood and what
              you need, and I'll get back to you.
            </p>
          </div>

          <form
            ref={form}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 w-full"
          >
            <label className="sr-only" htmlFor="user_name">Name</label>
            <input
              id="user_name"
              type="text"
              name="user_name"
              placeholder="Name"
              autoComplete="name"
              required
              className={field}
            />
            <label className="sr-only" htmlFor="user_email">Email</label>
            <input
              id="user_email"
              type="email"
              name="user_email"
              placeholder="Email"
              autoComplete="email"
              required
              className={field}
            />
            <label className="sr-only" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me about your project..."
              rows={5}
              required
              className={`${field} resize-none`}
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className={`${btnPrimary} disabled:opacity-50`}
            >
              {status === 'sending' ? 'Sending...' : 'Send'}
            </button>

            <div aria-live="polite">
              {status === 'sent' && (
                <p className="flex items-center justify-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-accent">
                  <span aria-hidden="true">✓</span> Message sent. Thanks!
                </p>
              )}
              {status === 'error' && (
                <p className="flex items-center justify-center gap-2 rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-red-300">
                  <span aria-hidden="true">!</span> Something went wrong. Try again.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
