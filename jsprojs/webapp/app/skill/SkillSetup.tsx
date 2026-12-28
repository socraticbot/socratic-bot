'use client';

import { useState, type ReactNode } from 'react';

const CLI_INSTALL =
  'npx skills add socraticbot/socratic-bot --skill socratic-skill';

const MODES = [
  {
    name: 'Everyday Socratic Tutor',
    blurb:
      'Default. One question at a time, named reasoning moves, no verdicts on contested values.',
  },
  {
    name: 'Steelman Arena',
    blurb:
      'Build the strongest case for a view you disagree with. The tutor pressure-tests the case, not the view.',
  },
  {
    name: 'Pre-mortem',
    blurb:
      'Imagine the plan already failed. Find three reasons, get one follow-up each, copy the list.',
  },
  {
    name: 'Bias Spotter',
    blurb:
      'Look for bias in your own reasoning. Never use bias names to dismiss other people.',
  },
  {
    name: 'Scout Check',
    blurb:
      'Five thought experiments, a scout-or-soldier lean, and one tip for the week.',
  },
] as const;

function CopyBlock({
  label,
  text,
  multiline = false,
}: {
  label: string;
  text: string;
  multiline?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-gray-600">{label}</p>
        <button
          type="button"
          onClick={copy}
          className="text-xs sm:text-sm px-3 py-1.5 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      {multiline ? (
        <pre className="text-xs sm:text-sm bg-white border border-gray-200 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap text-gray-800 leading-relaxed">
          {text}
        </pre>
      ) : (
        <code className="block text-xs sm:text-sm bg-white border border-gray-200 rounded-lg p-3 overflow-x-auto text-gray-800">
          {text}
        </code>
      )}
    </div>
  );
}

function CopyFromUrl({
  label,
  url,
  downloadName,
}: {
  label: string;
  url: string;
  downloadName: string;
}) {
  const [text, setText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function loadAndCopy() {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = await res.text();
      setText(body);
      setError(null);
      await navigator.clipboard.writeText(body);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not load the file. Use the download link instead.');
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-600">{label}</p>
        <div className="flex items-center gap-2">
          <a
            href={url}
            download={downloadName}
            className="text-xs sm:text-sm px-3 py-1.5 border border-gray-300 rounded-lg text-gray-800 hover:bg-white transition-colors"
          >
            Download
          </a>
          <button
            type="button"
            onClick={loadAndCopy}
            className="text-xs sm:text-sm px-3 py-1.5 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      {error && <p className="text-sm text-red-700">{error}</p>}
      {text ? (
        <pre className="text-xs sm:text-sm bg-white border border-gray-200 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap text-gray-800 leading-relaxed max-h-80 overflow-y-auto">
          {text}
        </pre>
      ) : (
        <p className="text-sm text-gray-600 leading-relaxed">
          Click Copy to load the full text, or Download to save the file.
        </p>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-serif text-black">{title}</h2>
      {children}
    </section>
  );
}

export default function SkillSetup() {
  return (
    <main className="min-h-screen bg-[#FDFBF9] px-4 py-10">
      <div className="max-w-xl mx-auto space-y-10">
        <header className="space-y-4">
          <p className="text-sm text-gray-600">Portable Agent Skill</p>
          <h1 className="text-3xl font-serif text-black">socratic-skill</h1>
          <p className="text-gray-700 leading-relaxed">
            Install the same Socratic tutor rules used on socratic.bot into Claude Code, Cursor,
            Codex, Claude.ai, ChatGPT, or any LLM — with safety first, five reasoning modes, and a
            clear strictness default.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Spec:{' '}
            <a
              href="https://agentskills.io/specification"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline hover:text-gray-700"
            >
              agentskills.io
            </a>
            {' · '}
            Source:{' '}
            <a
              href="https://github.com/socraticbot/socratic-bot/tree/main/skills/socratic-skill"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline hover:text-gray-700"
            >
              skills/socratic-skill
            </a>
          </p>
        </header>

        <Section title="Defaults you can change">
          <p className="text-gray-700 leading-relaxed">
            All five modes are available. The default mode is Everyday Socratic Tutor. The default
            strictness is <span className="text-black">Stuck Valve</span>: the tutor stays Socratic
            while you reason, but if you sincerely try and remain stuck (or ask for a hint), it
            offers a brief nudge and invites you back into reasoning. Say{' '}
            <em>strict mode</em> if you want questions only — no hints until you explicitly exit.
          </p>
          <ul className="space-y-3 text-gray-700 leading-relaxed list-disc pl-5">
            {MODES.map((mode) => (
              <li key={mode.name}>
                <span className="text-black">{mode.name}</span> — {mode.blurb}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Safety boundaries">
          <p className="text-gray-700 leading-relaxed">
            Crisis language gets a warm reply that says this is an AI and points to{' '}
            <a
              href="https://findahelpline.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline hover:text-gray-700"
            >
              findahelpline.com
            </a>{' '}
            or local emergency services — no Socratic questioning. Beliefs about your own worth,
            guilt, body, or a specific relationship stay off limits even when calm. Conversations
            are not stored or logged by the tutor.
          </p>
        </Section>

        <Section title="Agent Skills CLI">
          <p className="text-gray-700 leading-relaxed">
            For Claude Code, Cursor, Codex, OpenClaw, and other skills-compatible agents:
          </p>
          <CopyBlock label="Install command" text={CLI_INSTALL} />
          <p className="text-sm text-gray-600 leading-relaxed">
            Requires Node.js. Add <code className="text-xs">-g</code> for a user-wide install, or{' '}
            <code className="text-xs">-a claude-code</code> (or another agent id) to target one
            client. Full CLI docs:{' '}
            <a
              href="https://github.com/vercel-labs/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline hover:text-gray-700"
            >
              vercel-labs/skills
            </a>
            .
          </p>
        </Section>

        <Section title="Claude.ai">
          <ol className="list-decimal pl-5 space-y-2 text-gray-700 leading-relaxed">
            <li>
              Download{' '}
              <a
                href="/skill/socratic-skill.zip"
                className="text-black underline hover:text-gray-700"
                download
              >
                socratic-skill.zip
              </a>
              .
            </li>
            <li>In Claude.ai, open your skills / custom capabilities settings.</li>
            <li>
              Upload the zip (it contains a top-level{' '}
              <code className="text-xs">socratic-skill/</code> folder).
            </li>
            <li>
              Start a chat and ask for Socratic tutoring, steelman, pre-mortem, bias spotting, or a
              scout check.
            </li>
          </ol>
        </Section>

        <Section title="ChatGPT">
          <p className="text-gray-700 leading-relaxed">
            Paste into Custom Instructions (or a Custom GPT system prompt). Fits the usual length
            limits; Stuck Valve is the default.
          </p>
          <CopyFromUrl
            label="Custom instructions"
            url="/skill/chatgpt-custom-instructions.txt"
            downloadName="chatgpt-custom-instructions.txt"
          />
        </Section>

        <Section title="Any LLM">
          <p className="text-gray-700 leading-relaxed">
            Use this as the system prompt for any model. Same core rules as the live tutor on
            socratic.bot, plus modes and Stuck Valve.
          </p>
          <CopyFromUrl
            label="System prompt"
            url="/skill/system-prompt.txt"
            downloadName="system-prompt.txt"
          />
        </Section>

        <footer className="pt-4 border-t border-gray-200 text-sm text-gray-600 space-y-2">
          <p>
            MIT licensed. Zero conversation storage on the tutor side. Questions about the skill:{' '}
            <a
              href="https://github.com/socraticbot/socratic-bot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline hover:text-gray-700"
            >
              github.com/socraticbot/socratic-bot
            </a>
            .
          </p>
          <p>
            Try the live chat at{' '}
            <a href="/chat" className="text-black underline hover:text-gray-700">
              socratic.bot/chat
            </a>
            .
          </p>
        </footer>
      </div>
    </main>
  );
}
