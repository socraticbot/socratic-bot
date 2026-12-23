import type { ReactNode } from 'react';
import { hostedSlackConfigured } from '@/lib/server/slack-install';

const SLACK_BOT_DOCS =
  'https://github.com/socraticbot/socratic-bot/blob/main/docs/slack-bot.md';
const SLACK_MANIFEST =
  'https://github.com/socraticbot/socratic-bot/blob/main/docs/slack-app-manifest.json';
const TUTOR_API_DOCS =
  'https://github.com/socraticbot/socratic-bot/blob/main/docs/tutor-api.md';

export const metadata = {
  title: 'Slack | Socratic.bot',
  description:
    'Use Socratic Bot in Slack: mention it in a channel or DM it. Each workspace uses its own Grok API key.',
};

function DocLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-black underline hover:text-gray-700"
    >
      {children}
    </a>
  );
}

export default async function SlackPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const hosted = hostedSlackConfigured();
  const { error } = await searchParams;

  return (
    <main className="min-h-screen bg-[#FDFBF9] px-4 py-10">
      <div className="max-w-xl mx-auto space-y-8">
        <header className="space-y-4">
          <h1 className="text-3xl font-serif text-black">Socratic Bot for Slack</h1>
          <p className="text-gray-700 leading-relaxed">
            Mention <code className="text-sm">@Socratic Bot</code> in a channel, or message it
            directly, and it asks one focused Socratic question at a time — not a lecture.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Each Slack workspace brings its own Grok API key. The public chat on{' '}
            <a href="https://www.socratic.bot/chat" className="text-black underline hover:text-gray-700">
              socratic.bot
            </a>{' '}
            stays free on open models and does not use that key.
          </p>
        </header>

        {error && (
          <p className="text-sm text-red-700">
            Slack install did not finish. Try <strong>Add to Slack</strong> again.
          </p>
        )}

        {hosted ? (
          <section className="space-y-4">
            <a
              href="/api/slack/install"
              className="inline-block px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              Add to Slack
            </a>
            <p className="text-sm text-gray-600 leading-relaxed">
              After Slack asks for approval, you will paste that workspace&apos;s own Grok API key.
              Then invite the bot to a channel and mention it.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Setup details:{' '}
              <DocLink href={SLACK_BOT_DOCS}>Slack bot guide</DocLink>
              {' · '}
              <DocLink href={TUTOR_API_DOCS}>Tutor API</DocLink>
              {' · '}
              <DocLink href={SLACK_MANIFEST}>Slack app manifest</DocLink>
            </p>
          </section>
        ) : (
          <section className="space-y-8">
            <div className="space-y-3">
              <h2 className="text-xl font-serif text-black">Option 1: Run it for your workspace</h2>
              <p className="text-gray-700 leading-relaxed">
                Create a Slack app from our ready-to-import{' '}
                <DocLink href={SLACK_MANIFEST}>Slack app manifest</DocLink>, install it to your
                workspace, and set <code className="text-sm">SLACK_BOT_TOKEN</code>,{' '}
                <code className="text-sm">SLACK_SIGNING_SECRET</code>, and{' '}
                <code className="text-sm">XAI_API_KEY</code> on your deployment.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Full steps, including Event Subscriptions gotchas:{' '}
                <DocLink href={SLACK_BOT_DOCS}>Slack bot setup guide</DocLink>.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-serif text-black">
                Option 2: Use the Tutor API (<code className="text-base">POST /api/tutor</code>)
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Call <code className="text-sm">POST /api/tutor</code> from your own Slack app or
                script and send your Grok API key as{' '}
                <code className="text-sm">Authorization: Bearer …</code>. The site does not store
                that key.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Examples and request shape:{' '}
                <DocLink href={TUTOR_API_DOCS}>Tutor API guide</DocLink>.
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
