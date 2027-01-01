import { ImageResponse } from "next/og";
import { allArticles, findArticle } from "@/data/more-articles";
import { site } from "@/lib/site";

export const alt = `An article from ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => allArticles.map(({ slug }) => ({ slug }));

export default async function ArticleImage({ params }: { params: Promise<{ slug: string }> }) {
  const article = findArticle((await params).slug);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", color: "#fff", backgroundColor: "#01071a", backgroundImage: "linear-gradient(205deg, #0755b8 0%, #082b78 34%, #01071a 72%)" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, letterSpacing: "-0.02em" }}>
          <svg width="80" height="61" viewBox="12 16 238 180" style={{ marginRight: 20 }}>
            <path fill="#fff" d="M44 19l71 124-28 49L15 68zM130 19l72 124-29 49-72-124zM217 22l30 51-28 50-31-51z" />
          </svg>
          {site.name}
        </div>
        <div style={{ display: "flex", maxWidth: 1020, fontSize: 80, lineHeight: 1.06, letterSpacing: "-0.045em" }}>{article?.title ?? "Read this before you spend any money."}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#cfe4ff" }}>{article ? `${article.tag}, ${article.mins} minute read` : "Insights"}</div>
      </div>
    ),
    size,
  );
}
