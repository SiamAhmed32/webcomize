import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCover";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/ui";
import { allArticles } from "@/data/more-articles";
import { site } from "@/lib/site";
import "./reading.css";

export const metadata: Metadata = {
  title: "Advice on websites, online shops and custom software",
  description: "Plain advice for business owners on websites, online selling, custom software cost, spreadsheets and WhatsApp orders. Short reads before you spend any money.",
  alternates: { canonical: "/insights" },
};

const url = `${site.url}/insights`;

export default function Insights() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": url,
              url,
              name: "Insights",
              description: metadata.description,
              inLanguage: "en",
              mainEntity: {
                "@type": "ItemList",
                itemListElement: allArticles.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.title, url: `${url}/${a.slug}` })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Insights", item: url },
              ],
            },
          ],
        }}
      />
      <section className="page-hero">
        <div className="wrap">
          <h1 data-hero>Read this before you spend any money.</h1>
          <p>Short, practical articles about websites, selling online and software, written for the person who has to pay for it.</p>
        </div>
      </section>
      <section className="rd-white" aria-label="Articles">
        <div className="wrap">
          <ul className="rd-list">
            {allArticles.map((a) => <ArticleCard key={a.id} article={a} />)}
          </ul>
        </div>
      </section>
      <Cta title="Still not sure what you need?" text="Tell us what happens on a normal day. The first call is free, and “you do not need software” is a possible answer." />
    </>
  );
}
