import { useState } from "react"
import { TrendingNow } from "@/components/TrendingNow"
import { MeetUs } from "@/components/MeetUs"
const tabs = [
  { key: "trending", label: "Trending Now" },
  { key: "meetus", label: "Meet Us" },
]

export function ArticleTabs() {
  const [activeTab, setActiveTab] = useState("trending")

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">

      <div className="flex gap-8 border-b border-gray-200 mb-8">
        {tabs.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`pb-3 text-sm font-semibold transition-colors ${
              activeTab === key
                ? "border-b-2 border-orange-500 text-gray-900"
                : "text-gray-400 hover:text-gray-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === "trending"
        ? <TrendingNow />
        : <MeetUs />
      }

    </section>
  )
}