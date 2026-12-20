import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Play (beta) | Socratic.bot',
  description:
    'A swipe-to-zoom feed of short lessons on thinking clearly: biases, methods of rationality and the scout mindset.',
};

// The feed is a self-contained page in public/play/feed.html. It runs its own
// scroll-snap and zoom, so it lives in an iframe that fills the space under the navbar.
export default function PlayPage() {
  return (
    <main className="h-[calc(100dvh-49px)] sm:h-[calc(100dvh-65px)] bg-[#0d0d0d]">
      <iframe
        src="/play/feed.html"
        title="Play: how to think clearly"
        className="block w-full h-full border-0"
      />
    </main>
  );
}
