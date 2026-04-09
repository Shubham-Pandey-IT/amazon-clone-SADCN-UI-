import { ArticleCard } from "@/components/ArticleCard";
import { NewsletterCard } from "@/components/NewsletterCard";
import { meetUsArticles } from "@/data/articles";

export function MeetUs() {
  return (
    <div className="space-y-6">
      <div className="flex gap-6">
        <div className="w-1/2 grid grid-cols-2 gap-6">
          {meetUsArticles.slice(0, 2).map((article) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </div>

        <div className="w-1/2">
          <NewsletterCard />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {meetUsArticles.slice(2).map((article) => (
          <ArticleCard key={article.id} {...article} />
        ))}
      </div>
    </div>
  );
}
