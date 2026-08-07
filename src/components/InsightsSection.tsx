import React, { useState } from 'react';
import { INSIGHTS_ARTICLES } from '../data/siteData';
import { Article } from '../types';
import { ArticleModal } from './ArticleModal';
import { Newspaper, Calendar, Clock, ArrowRight } from 'lucide-react';

export const InsightsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);

  const categories = ['ALL', 'AI BUSINESS', 'MARKETING', 'ONE-PERSON BUSINESS', 'BUILD LOG'];

  const filteredArticles =
    selectedCategory === 'ALL'
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <section id="insights" className="py-24 bg-[#0D0E12] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="font-mono text-xs text-[#66F2C2] tracking-widest uppercase flex items-center gap-2">
              <Newspaper className="w-4 h-4" /> 09 // INSIGHTS & LOGS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
              INSIGHTS & BUILD LOG
            </h2>
          </div>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl font-light leading-relaxed">
            AI 비즈니스 기획, 1인 홈페이지 구축, 마케팅 실험 과정에서 얻은 인사이트 기록입니다.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-mono text-xs transition-all ${
                selectedCategory === cat
                  ? 'bg-[#66F2C2] text-[#08080A] font-bold shadow-md shadow-[#66F2C2]/15'
                  : 'bg-[#13151B] text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => setReadingArticle(article)}
              className="glass-card p-6 sm:p-8 rounded-3xl glass-card-hover cursor-pointer flex flex-col justify-between space-y-6 border border-white/10 hover:border-[#66F2C2]/40 transition-all group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#66F2C2]/10 border border-[#66F2C2]/30 text-[#66F2C2]">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs font-mono text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gray-500" />
                      {article.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gray-500" />
                      {article.readTime}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold font-heading text-white group-hover:text-[#66F2C2] transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="text-sm text-gray-300 font-sans line-clamp-2 leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs">
                <div className="flex gap-1.5">
                  {article.tags.map((t, idx) => (
                    <span key={idx} className="text-gray-500">
                      #{t}
                    </span>
                  ))}
                </div>
                <span className="text-[#66F2C2] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  READ ARTICLE
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Detail Modal */}
      <ArticleModal article={readingArticle} onClose={() => setReadingArticle(null)} />
    </section>
  );
};
