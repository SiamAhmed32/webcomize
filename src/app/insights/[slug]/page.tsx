import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard, ArticleCover } from "@/components/ArticleCover";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/ui";
import { allArticles, findArticle, relatedArticles } from "@/data/more-articles";
import { site } from "@/lib/site";
import "../reading.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => allArticles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) return {};
  const path = `/insights/${article.slug}`;
  return {
    title: article.search,
    description: article.description,
    alternates: { canonical: path },
    openGraph: { type: "article", siteName: site.name, locale: "en_GB", url: path, title: article.title, description: article.description },
  };
}

const anchor = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function Reading({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) notFound();

  const url = `${site.url}/insights/${article.slug}`;
  const company = { "@type": "Organization", "@id": `${site.url}/#company`, name: site.name, url: site.url };
  const long = article.body.length > 5;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              mainEntityOfPage: url,
              headline: article.title,
              description: article.description,
              abstract: article.answer,
              articleSection: article.tag,
              image: `${url}/opengraph-image`,
              inLanguage: "en",
              author: company,
              publisher: company,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Insights", item: `${site.url}/insights` },
                { "@type": "ListItem", position: 3, name: article.title, item: url },
              ],
            },
          ],
        }}
      />
      <article>
        <section className="page-hero">
          <div className="wrap rd-top">
            <div>
              <nav aria-label="Breadcrumb">
                <ol className="rd-crumbs">
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/insights">Insights</Link></li>
                </ol>
              </nav>
              <h1 className="rd-h1">{article.title}</h1>
              <p className="rd-lead">{article.lead}</p>
              <p className="rd-tag">{article.tag}, {article.mins} minute read</p>
            </div>
            <ArticleCover id={article.id} />
          </div>
        </section>
        <div className="rd-white">
          <div className="wrap rd-grid">
            <div className="rd-answer">
              <h2>The short answer</h2>
              <p>{article.answer}</p>
            </div>
            {long && (
              <nav className="rd-toc" aria-labelledby="contents">
                <h2 id="contents">In this article</h2>
                <ol>
                  {article.body.map(([heading]) => <li key={heading}><a href={`#${anchor(heading)}`}>{heading}</a></li>)}
                </ol>
              </nav>
            )}
            <div className="rd-body">
              {article.body.map(([heading, text]) => (
                <section key={heading} aria-labelledby={anchor(heading)}>
                  <h2 id={anchor(heading)}>{heading}</h2>
                  {text.split("\n\n").map((p) => <p key={p}>{p}</p>)}
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>
      <section className="rd-ice" aria-labelledby="related">
        <div className="wrap">
          <h2 className="rd-h2" id="related">Read next</h2>
          <ul className="rd-list rd-more">
            {relatedArticles(article).map((a) => <ArticleCard key={a.id} article={a} level="h3" />)}
          </ul>
        </div>
      </section>
      <Cta title="Does this sound like your week?" text="Tell us what is going on in your own words. The first call is free, and you do not need a technical brief." />
    </>
  );
}
