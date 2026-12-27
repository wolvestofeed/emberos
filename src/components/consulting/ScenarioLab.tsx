import Image from 'next/image';
import { PrimaryButton } from '@/components/consulting/Buttons';

export interface ScenarioLabContent {
  /** URL fragment on /services. getcomptable.com links to it, so it does not change. */
  slug: string;
  logo: { src: string; alt: string; width: number; height: number };
  line: string;
  /** By quote. No figure appears on the site. */
  price: string;
  included: { heading: string; items: string[] };
  audience: { heading: string; items: { label: string; text: string }[] };
  outcome: { heading: string; text: string };
  where: { heading: string; text: string };
  button: { label: string; href: string };
}

const HEADING = 'eyebrow text-copper-ink';
const LIST = 'mt-4 divide-y divide-cream-deep border-y border-cream-deep';
const ITEM = 'py-3 text-[15px] leading-relaxed text-ink';

/**
 * Scenario Lab on /services (2026-12-27): its own offer, unnumbered, after the five. Laid out as the
 * offers are, with its logo as the heading.
 */
export function ScenarioLab({ content }: { content: ScenarioLabContent }) {
  const { slug, logo, line, price, included, audience, outcome, where, button } = content;
  return (
    <section id={slug} aria-labelledby={`${slug}-heading`} className="flex scroll-mt-8 flex-wrap gap-x-14 gap-y-8 border-t border-cream-line pt-12 sm:pt-14">
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3">
        <h2 id={`${slug}-heading`}>
          <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} unoptimized className="h-auto w-full max-w-[340px]" />
        </h2>
        <p className="mt-2 max-w-[36em] text-[17px] leading-relaxed text-ink-soft">{line}</p>
        <p className="figures mt-2 text-[13px] font-semibold text-ink">{price}</p>
        <div className="mt-3">
          <PrimaryButton href={button.href}>{button.label}</PrimaryButton>
        </div>
      </div>
      <div className="min-w-0 flex-[1_1_380px]">
        <h3 className={HEADING}>{included.heading}</h3>
        <ul className={LIST}>
          {included.items.map((item) => (
            <li key={item} className={ITEM}>
              {item}
            </li>
          ))}
        </ul>
        <h3 className={`${HEADING} mt-8`}>{audience.heading}</h3>
        <ul className={LIST}>
          {audience.items.map((item) => (
            <li key={item.label} className={ITEM}>
              <strong className="font-semibold">{item.label}</strong> {item.text}
            </li>
          ))}
        </ul>
        <h3 className={`${HEADING} mt-8`}>{outcome.heading}</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{outcome.text}</p>
        <h3 className={`${HEADING} mt-8`}>{where.heading}</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{where.text}</p>
      </div>
    </section>
  );
}
