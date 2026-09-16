
// ContactSection.tsx
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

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
    <section className='px-4 pt-10'>
        <h2 className="text-5xl font-bold text-gray-100 mb-12">
          Contact
        </h2>
      <div
        id="contact"
        className="flex flex-col items-center justify-center min-h-screen px-4 text-gray-300"
      >

        <form
          ref={form}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 w-full max-w-md"
        >
          <input
            type="text"
            name="user_name"
            placeholder="Name"
            required
            className="bg-cyan-950/20 border border-gray-500 rounded py-2 px-4 focus:outline-none focus:border-cyan-400"
          />
          <input
            type="email"
            name="user_email"
            placeholder="Email"
            required
            className="bg-cyan-950/20 border border-gray-500 rounded py-2 px-4 focus:outline-none focus:border-cyan-400"
          />
          <textarea
            name="message"
            placeholder="Tell me about your project..."
            rows={5}
            required
            className="bg-cyan-950/20 border border-gray-500 rounded py-2 px-4 focus:outline-none focus:border-cyan-400 resize-none"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="bg-transparent hover:bg-cyan-950/20 font-semibold py-2 px-4 rounded border-gray-500 border-2 disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending...' : 'Send'}
          </button>

          {status === 'sent' && <p className="text-cyan-400 text-center">Message sent. Thanks!</p>}
          {status === 'error' && <p className="text-red-400 text-center">Something went wrong. Try again.</p>}
        </form>
      </div>
    </section>
  );
}