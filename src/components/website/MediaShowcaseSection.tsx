'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Play, ArrowRight, HardHat, Video, Sparkles } from 'lucide-react';
import { STANDARD_VIDEOS_DATA } from '@/lib/website-data';
import { CONSTRUCTION_SERIES_DATA } from '@/lib/construction-series-data';
import { ShortsSlider } from './ShortsSlider';
import { SectionHeading } from './SectionHeading';

type MediaTab = 'SITE_UPDATES' | 'CONSTRUCTION_SERIES' | 'SHORTS';

export const MediaShowcaseSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MediaTab>('SITE_UPDATES');
  const previewEpisodes = CONSTRUCTION_SERIES_DATA.slice(0, 6);

  return (
    <section className="py-20 bg-[#F4F4F4] border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Ground Reality & Transparency"
            title="Site Progress & Media Hub"
            subtitle="Verified on-ground walkthroughs, active construction updates, and quick market briefings from Wah Cantt and Islamabad."
            className="mb-0 max-w-2xl"
          />

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {[
              { id: 'SITE_UPDATES' as const, label: 'Site Updates', icon: Video },
              { id: 'CONSTRUCTION_SERIES' as const, label: 'Construction Series', icon: HardHat },
              { id: 'SHORTS' as const, label: 'Quick Shorts', icon: Sparkles },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 uppercase font-bold text-[11px] border inline-flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-[#000000] text-[#FEFEFE] border-[#000000]'
                      : 'bg-[#FEFEFE] text-[#444444] border-[#CCCCCC] hover:border-[#000000] hover:text-[#000000]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: Site Updates */}
        {activeTab === 'SITE_UPDATES' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {STANDARD_VIDEOS_DATA.map((vid) => (
                <div
                  key={vid.id}
                  className="border border-[#E5E5E5] bg-[#FEFEFE] p-4 group flex flex-col justify-between hover:border-[#000000] transition-colors"
                >
                  <div>
                    <Link
                      href="/videos"
                      className="block relative aspect-video bg-[#000000] overflow-hidden mb-4"
                    >
                      <img
                        src={vid.thumbnail}
                        alt={vid.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-10">
                        <div className="w-12 h-12 bg-[#FEFEFE] text-[#000000] flex items-center justify-center border border-[#000000] group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-[#000000] ml-0.5" />
                        </div>
                      </div>
                      <span className="absolute bottom-2 right-2 bg-[#000000] text-[#FEFEFE] text-[9px] font-mono px-2 py-0.5 z-10">
                        {vid.duration}
                      </span>
                    </Link>

                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#666666] block mb-1">
                      {vid.society} • {vid.category.replace('_', ' ')}
                    </span>
                    <h3 className="text-sm font-bold text-[#000000] uppercase tracking-tight line-clamp-2">
                      <Link href="/videos" className="hover:underline">
                        {vid.title}
                      </Link>
                    </h3>
                  </div>

                  <p className="mt-3 text-xs text-[#666666] line-clamp-2 font-sans">
                    {vid.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/videos"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#000000] text-[#FEFEFE] hover:bg-[#d09a40] hover:text-[#000000] font-mono font-bold text-xs uppercase tracking-widest transition-colors"
              >
                <span>View All Videos &amp; Tours</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        )}

        {/* TAB 2: Construction Series Preview */}
        {activeTab === 'CONSTRUCTION_SERIES' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {previewEpisodes.map((ep) => (
                <Link
                  key={ep.id}
                  href="/construction#plot-say-ghar-tak"
                  className="border border-[#E5E5E5] bg-[#FEFEFE] p-4 group flex flex-col justify-between hover:border-[#000000] transition-colors"
                >
                  <div>
                    <div className="relative aspect-video bg-[#000000] overflow-hidden mb-3">
                      <img
                        src={ep.thumbnail}
                        alt={ep.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="w-11 h-11 bg-[#d09a40] text-[#000000] flex items-center justify-center border border-[#000000] group-hover:scale-110 transition-transform">
                          <Play className="w-4 h-4 fill-[#000000] ml-0.5" />
                        </div>
                      </div>
                      <span className="absolute top-2 left-2 bg-[#000000]/90 text-amber-400 text-[9px] font-mono font-bold px-2 py-0.5 uppercase">
                        EP {ep.episodeNumber.toString().padStart(2, '0')} • {ep.dayText}
                      </span>
                      <span className="absolute bottom-2 right-2 bg-[#000000]/90 text-[#FEFEFE] text-[9px] font-mono px-2 py-0.5">
                        {ep.duration}
                      </span>
                    </div>

                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#666666] block mb-1">
                      {ep.phase} • {ep.society}
                    </span>
                    <h3 className="text-sm font-bold text-[#000000] uppercase tracking-tight line-clamp-2 group-hover:text-[#9B6E24] transition-colors">
                      {ep.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs text-[#666666] line-clamp-2 font-sans">{ep.summary}</p>
                </Link>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/construction#plot-say-ghar-tak"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#000000] text-[#FEFEFE] hover:bg-[#d09a40] hover:text-[#000000] font-mono font-bold text-xs uppercase tracking-widest transition-colors"
              >
                <span>Watch Full 20-Episode Masterclass</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        )}

        {/* TAB 3: Quick Shorts */}
        {activeTab === 'SHORTS' && (
          <div className="-mx-4 sm:-mx-6 lg:-mx-8 border-y border-[#222222]">
            <ShortsSlider />
          </div>
        )}
      </div>
    </section>
  );
};
