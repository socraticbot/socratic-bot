'use client';

import { FormEvent, useState } from 'react';

export default function SlackSetupPage() {
  const [apiKey, setApiKey] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setStatus(null);
    try {
      const response = await fetch('/api/slack/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(data.error || 'Could not save the API key');
      setApiKey('');
      setStatus('Saved. Invite Socratic Bot to a channel, then mention it.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Could not save the API key');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFBF9] px-4 py-10">
      <form onSubmit={onSubmit} className="max-w-xl mx-auto space-y-4">
        <h1 className="text-3xl font-serif text-black">Add your API key</h1>
        <p className="text-gray-700 leading-relaxed">
          Paste a Grok API key for this Slack workspace. The key stays on the server, encrypted, and is
          used only for this workspace. Mentions and DMs then get one Socratic question at a time.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          More detail:{' '}
          <a
            href="https://github.com/socraticbot/socratic-bot/blob/main/docs/slack-bot.md"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline hover:text-gray-700"
          >
            Slack bot guide
          </a>
          .
        </p>
        <label className="block space-y-2">
          <span className="text-sm text-gray-600">Grok API key</span>
          <input
            type="password"
            value={apiKey}
            onChange={(event) => setApiKey(event.target.value)}
            autoComplete="off"
            className="w-full px-3 py-3 border border-gray-300 rounded-lg"
          />
        </label>
        <button
          type="submit"
          disabled={busy || !apiKey.trim()}
          className="px-4 py-3 bg-black text-white rounded-lg disabled:opacity-50"
        >
          Save key
        </button>
        {status && <p className="text-sm text-gray-700">{status}</p>}
      </form>
    </main>
  );
}
