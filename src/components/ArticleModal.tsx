import React from 'react';
import { Article } from '../types';
import { X, Calendar, Clock, Tag, Share2 } from 'lucide-react';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#0D0E12] border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#13151B] sticky top-0 z-10">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#66F2C2]/10 border border-[#66F2C2]/30 text-[#66F2C2]">
            {article.category}
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 custom-scrollbar">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white leading-snug">
              {article.title}
            </h2>

            <div className="flex items-center gap-4 text-xs font-mono text-gray-400 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#66F2C2]" />
                {article.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#66F2C2]" />
                {article.readTime}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#13151B] border-l-2 border-[#66F2C2] text-sm text-gray-300 font-sans italic leading-relaxed">
            "{article.summary}"
          </div>

          <div className="prose prose-invert max-w-none text-gray-200 font-sans leading-relaxed whitespace-pre-line text-base">
            {article.content}
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded bg-white/5 text-xs font-mono text-gray-400"
                >
                  #{t}
                </span>
              ))}
            </div>
            <span className="text-xs font-mono text-gray-500">HEEJUN KWON BUILD LOG</span>
          </div>
        </div>
      </div>
    </div>
  );
};
