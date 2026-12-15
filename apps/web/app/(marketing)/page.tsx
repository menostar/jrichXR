import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import styles from './marketing.module.css';

export const metadata: Metadata = {
  title: { absolute: 'TagXR' },
  description:
    'Tag your artwork. Visitors scan it with their phone and see your notes float on the piece. No app to install.',
};

function utmQuery(
  params: Record<string, string | string[] | undefined>
): string {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;
  const out = new URLSearchParams();
  for (const key of keys) {
    const value = params[key];
    const raw = Array.isArray(value) ? value[0] : value;
    if (raw) out.set(key, raw);
  }
  const qs = out.toString();
  return qs ? `?${qs}` : '';
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  if (query.stage === '1') {
    redirect('/try?stage=1');
  }

  const testHref = `/test${utmQuery(query)}`;

  return (
    <main>
      <section className={styles.hero} aria-labelledby="home-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.heroImage}
          src="/brand/home-hero.jpg"
          width={1344}
          height={796}
          alt="A hand holds a phone in front of a black obsidian sculpture. On the phone screen, three notes labeled Form, Material and Concept float beside the piece."
        />
        <div className={styles.heroIn}>
          <div className={styles.heroCopy}>
            <h1 id="home-title" className={styles.heroTitle}>
              <span className={styles.heroLine}>Don&apos;t just display your art.</span>{' '}
              <span className={styles.heroLine}>Let visitors experience it.</span>
            </h1>
            <p className={styles.heroLead}>
              Tag a piece with TagXR. Visitors scan it with their phone, and
              your notes, audio and links appear on the work itself.
            </p>
            <Link href={testHref} className={styles.heroCta}>
              Join the test
            </Link>
            <p className={styles.heroNote}>No app install required.</p>
            <Link href="/try" className={styles.heroQuiet}>
              Already joined? Open the experience
            </Link>
          </div>
        </div>
      </section>
      <section className={styles.stepsBand} aria-labelledby="steps-title">
        <h2 id="steps-title" className={styles.stepsHeading}>
          How to tag a piece
        </h2>
        <ol className={styles.steps}>
          <li>
            <span className={styles.stepNum}>1</span>
            <span>
              <strong>Tag your piece.</strong> Add notes, audio and links to
              the work in the Studio.
            </span>
          </li>
          <li>
            <span className={styles.stepNum}>2</span>
            <span>
              <strong>Place the marker.</strong> Print it and set it beside
              the sculpture.
            </span>
          </li>
          <li>
            <span className={styles.stepNum}>3</span>
            <span>
              <strong>Visitors scan.</strong> Pins appear on the piece, right
              in their browser.
            </span>
          </li>
        </ol>
      </section>
    </main>
  );
}
