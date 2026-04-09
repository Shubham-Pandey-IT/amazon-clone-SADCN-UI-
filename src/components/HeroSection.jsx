import React from 'react';
import { newsFeed } from '@/data/navData';
import { topStories } from '@/data/navData';


export function HeroSection() {
  return (
    <section className="max-w-350 mx-auto px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-gray-100 rounded-sm overflow-hidden bg-white">
        
        {/* LEFT SIDEBAR - NEWSFEED */}
        <div className="lg:col-span-3 bg-[#fdfdfd] border-r border-gray-100 hidden md:block">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Newsfeed</h2>
          </div>
          <div className="divide-y-4 divide-gray-100">
            {newsFeed.map((item, index) => (
              <div key={index} className="p-6 hover:bg-white transition-colors cursor-pointer group">
                <h3 className="text-[14px] font-bold leading-snug group-hover:text-blue-700">
                  {item.title}
                </h3>
                <p className="text-[11px] text-gray-400 mt-3 italic">{item.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CENTER - FEATURE ARTICLE */}
        <div className="lg:col-span-6 flex flex-col border-r border-gray-100">
          <div className="relative overflow-hidden aspect-16/10">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" 
              alt="Feature"
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
          <div className="p-8 md:p-12 flex flex-col flex-1 justify-center bg-white">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a] leading-[1.1] mb-6">
              Beyond payments: How Amazon Pay became India's financial companion
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-8 line-clamp-3">
              From UPI payments to fixed deposits and vehicle insurance, Amazon Pay is now a complete financial platform for millions of Indians.
            </p>
            <a href="#" className="font-bold text-black border-b-2 border-orange-400 w-fit pb-1 hover:text-orange-600 transition-all">
              Read more
            </a>
          </div>
        </div>

        {/* RIGHT SIDEBAR - TOP STORIES */}
        <div className="lg:col-span-3 bg-[#fdfdfd]">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Top Stories</h2>
          </div>
          <div className="divide-y-4 divide-gray-100">
            {topStories.map((story, index) => (
              <div key={index} className="p-6 flex gap-4 items-start hover:bg-white transition-colors cursor-pointer group">
                <div className="shrink-0 w-20 h-20 rounded-md overflow-hidden bg-gray-100 border border-gray-100">
                  <img src={story.img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-[14px] font-bold leading-tight group-hover:text-blue-700">
                  {story.title}
                </h3>
              </div>
            ))}
            <div className="p-6 border-t border-gray-100">
               <a href="#" className="text-sm font-bold border-b-2 border-orange-400 pb-1">Read more</a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}