import { hostedSlackConfigured } from '@/lib/server/slack-install';

export const metadata = {
  title: 'Slack | Socratic.bot',
  description: 'Add Socratic Bot to a Slack workspace. Each workspace uses its own API key.',
};

export default async function SlackPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const hosted = hostedSlackConfigured();
  const { error } = await searchParams;

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="max-w-xl mx-auto space-y-4">
        <h1 className="text-3xl font-serif text-black">Socratic Bot for Slack</h1>
        <p className="text-gray-700 leading-relaxed">
          Mention the bot in a channel and it asks one question back. Each workspace brings its own API key.
          The public chat on this site does not use that key.
        </p>
        {error && (
          <p className="text-sm text-red-700">Slack install did not finish. Try Add to Slack again.</p>
        )}
        {hosted ? (
          <a
            href="/api/slack/install"
            className="inline-block px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800"
          >
            Add to Slack
          </a>
        ) : (
          <p className="text-sm text-gray-600">
            Hosted install is off on this deployment. You can still run the bot yourself with your own Slack app and API key.
          </p>
        )}
        <p className="text-sm text-gray-600">
          The smallest setup is the tutor API: send your own key to <code>/api/tutor</code>. Steps are in docs/tutor-api.md.
        </p>
      </div>
    </main>
  );
}
