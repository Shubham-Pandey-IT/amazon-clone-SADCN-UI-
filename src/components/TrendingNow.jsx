import { ArticleCard } from "@/components/ArticleCard"
import { trendingArticles } from "@/data/articles"

export function TrendingNow() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {trendingArticles.map((article) => (
        <ArticleCard key={article.id} {...article} />
      ))}
    </div>
  )
}