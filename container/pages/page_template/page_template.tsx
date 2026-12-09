import React from 'react';
import Link from 'next/link';
import HomeHero from '@/container/home/home_hero/home_hero';
import HomeTestimonials from '@/container/home/home_testimonials/home_testimonials';
import HomeFaq from '@/container/home/home_faq/home_faq';
import HomeCta from '@/container/home/home_cta/home_cta';
import PageSidebar from '@/share-component/page_sidebar/page_sidebar';
import { ContentBlock, PageData } from '@/container/pages/pages_data';
import styles from './page_template.module.scss';

const buttonHref = (label: string) => (/review/i.test(label) ? '/reviews/' : '/contact/');

const Paragraph = ({ text }: { text: string }) => {
  const m = text.match(/^([A-Z][^:]{2,45}):\s(.+)$/);
  return m ? <p><strong>{m[1]}:</strong> {m[2]}</p> : <p>{text}</p>;
};

const CtaBox = ({ heading, text, buttons }: { heading: string; text: string; buttons: string[] }) => (
  <div className={styles.ctaBox}>
    <h3>{heading}</h3>
    {text && <p>{text}</p>}
    <div className={styles.ctaBtns}>
      {buttons.map((b) => (
        <Link key={b} href={buttonHref(b)} prefetch={false} className={styles.ctaBtn}>{b}</Link>
      ))}
    </div>
  </div>
);

const renderBlock = (b: ContentBlock, i: number) => {
  switch (b.type) {
    case 'h2': return <h2 key={i}>{b.text}</h2>;
    case 'h3': return <h3 key={i}>{b.text}</h3>;
    case 'p': return <Paragraph key={i} text={b.text} />;
    case 'ul': return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
    case 'cta': return <CtaBox key={i} {...b} />;
    default: return null;
  }
};

interface PageTemplateProps {
  data: PageData;
  hero?: { topText?: string; bullets?: string[] };
}

const PageTemplate = ({ data, hero }: PageTemplateProps) => {
  const testimonials = data.blocks.find((b) => b.type === 'testimonials');
  const faqs = data.blocks.find((b) => b.type === 'faqs');
  const faqIndex = data.blocks.indexOf(faqs ?? data.blocks[data.blocks.length - 1]);
  const body = data.blocks.filter((b, i) => b.type !== 'testimonials' && b.type !== 'faqs' && (faqIndex < 0 || i < faqIndex));
  const tail = faqIndex >= 0 ? data.blocks.slice(faqIndex + 1).filter((b) => b.type !== 'testimonials') : [];

  return (
    <>
      <HomeHero topText={hero?.topText ?? ''} heading={data.hero.heading} subText={data.hero.subText} bullets={hero?.bullets ?? []} />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.main}>
            {body.map(renderBlock)}
          </div>
          <PageSidebar activeUrl={data.category === 'home' ? '/' : `/${data.slug}/`} />
        </div>
      </section>

      {testimonials?.type === 'testimonials'
        ? <HomeTestimonials title={testimonials.heading} sub="" items={testimonials.items} />
        : <HomeTestimonials />}

      {faqs?.type === 'faqs' ? <HomeFaq title={faqs.heading} sub="" faqs={faqs.faqs} /> : <HomeFaq />}

      {tail.length > 0 && (
        <section className={styles.tail}>
          <div className={styles.tailInner}>{tail.map(renderBlock)}</div>
        </section>
      )}

      <HomeCta />
    </>
  );
};

export default PageTemplate;
