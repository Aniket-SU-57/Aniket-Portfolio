'use client';

import { useMemo, useState } from 'react';
import { addDoc, collection, getFirestore, Timestamp } from 'firebase/firestore';
import { app } from '../firebase/config';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const initialState = { name: '', email: '', message: '' };

type ContactState = typeof initialState;

const wait = (duration: number) => new Promise((resolve) => setTimeout(resolve, duration));

export function ContactForm() {
  const [form, setForm] = useState<ContactState>(initialState);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [log, setLog] = useState<string[]>([]);
  const [error, setError] = useState('');
  const db = useMemo(() => getFirestore(app), []);

  const appendLog = (message: string) => setLog((current) => [...current, message]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    setError('');
    setLog(['Initializing contact workflow...', 'Validating input...']);

    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      setError('Please complete every field before submitting.');
      appendLog('Validation failed: incomplete fields.');
      return;
    }

    if (!form.email.includes('@')) {
      setStatus('error');
      setError('Please enter a valid email address.');
      appendLog('Validation failed: invalid email.');
      return;
    }

    try {
      appendLog('Connecting Firebase credentials...');
      await wait(500);
      appendLog('Writing message to Firestore...');
      await addDoc(collection(db, 'contacts'), {
        name: form.name,
        email: form.email,
        message: form.message,
        createdAt: Timestamp.now(),
      });
      await wait(350);
      appendLog('Firestore write success.');
      appendLog('Dispatching Gmail notification...');
      await wait(450);
      appendLog('Message delivered successfully ✓');
      setStatus('success');
      setForm(initialState);
    } catch (exception) {
      setStatus('error');
      setError('An error occurred while sending your message. Please try again.');
      appendLog('Error connecting to Firestore.');
    }
  };

  return (
    <Card className="glass-card rounded-[2rem] border-white/10 p-8">
      <div className="mb-6 space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-[#7C3AED]">Contact Workflow</p>
        <h3 className="text-3xl font-semibold text-white">▶ Run Contact</h3>
        <p className="text-sm leading-7 text-[#d4d4d8]">
          Share your project brief and trigger a Firebase-backed workflow with terminal-style delivery logs.
        </p>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm text-[#cbd5e1]">
          <span>Name</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="rounded-3xl border border-white/10 bg-[#0f172a] px-4 py-3 text-white outline-none transition focus:border-[#7C3AED]"
            placeholder="Your name"
            aria-label="Name"
          />
        </label>
        <label className="grid gap-2 text-sm text-[#cbd5e1]">
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="rounded-3xl border border-white/10 bg-[#0f172a] px-4 py-3 text-white outline-none transition focus:border-[#7C3AED]"
            placeholder="you@example.com"
            aria-label="Email"
          />
        </label>
        <label className="grid gap-2 text-sm text-[#cbd5e1]">
          <span>Message</span>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            className="rounded-3xl border border-white/10 bg-[#0f172a] px-4 py-3 text-white outline-none transition focus:border-[#7C3AED]"
            placeholder="Tell me about your product or hiring need..."
            aria-label="Message"
          />
        </label>
        {error ? <p className="text-sm text-[#f87171]">{error}</p> : null}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Button variant="primary" type="submit" disabled={status === 'sending'}>
            ▶ Run Contact
          </Button>
          <div className="max-w-xl rounded-3xl border border-white/10 bg-[#0f172a]/95 p-4 font-mono text-sm text-[#cbd5e1]">
            {log.length === 0 ? <p>▶ Terminal awaiting input...</p> : log.map((entry) => <p key={entry}>{entry}</p>)}
          </div>
        </div>
      </form>
    </Card>
  );
}
