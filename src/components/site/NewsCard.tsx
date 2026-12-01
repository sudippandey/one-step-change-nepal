import type { NewsArticle } from "@/content/types";
import { formatDate } from "@/lib/content";

export function NewsCard({ article }: { article: NewsArticle }) {
  const date = formatDate(article.publishedAt);

  return (
    <article className="overflow-hidden rounded-lg border border-border bg-surface shadow-card">
      {article.coverImageUrl && (
        <img
          src={article.coverImageUrl}
          alt=""
          loading="lazy"
          className="aspect-[16/9] w-full object-cover"
        />
      )}
      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-widest text-primary/65">
          {article.category && <span>{article.category}</span>}
          {date && <time dateTime={article.publishedAt}>{date}</time>}
        </div>
        <h2 className="mt-3 text-xl font-semibold text-primary">{article.title}</h2>
        {(article.summary || article.body) && (
          <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
            {article.summary ?? article.body}
          </p>
        )}
      </div>
    </article>
  );
}
