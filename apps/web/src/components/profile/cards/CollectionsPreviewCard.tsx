'use client';

import React from 'react';
import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import { useCollections } from '@/lib/collections/hooks/useCollections';

export function CollectionsPreviewCard() {
  const { data: collections, isLoading } = useCollections();
  const items = (collections || []).slice(0, 4);

  return (
    <div className="bg-card border border-border/60 rounded-3xl p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-rose-500/10 rounded-xl">
            <Icon name="FolderHeart" size={24} className="text-rose-500" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Saved Collections</h2>
            <p className="text-xs text-muted-foreground">Curated places &amp; wishlists</p>
          </div>
        </div>
        <Link href="/collections" className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
          View All →
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col gap-2 animate-pulse">
              <div className="aspect-[4/3] rounded-xl bg-muted border border-border/50" />
              <div className="h-4 bg-muted rounded w-3/4 mx-1 mt-1" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-8 px-4 rounded-2xl bg-muted/30 border border-dashed border-border">
          <Icon name="FolderHeart" size={32} className="text-muted-foreground mb-2" />
          <p className="text-sm font-medium text-foreground mb-1">No collections yet</p>
          <p className="text-xs text-muted-foreground mb-4">Save destinations from Explore into custom collections.</p>
          <Link
            href="/explore"
            className="px-4 py-2 rounded-xl bg-rose-500 text-white text-xs font-semibold hover:bg-rose-600 transition-colors"
          >
            Explore Destinations
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((col: any) => {
            const count = Array.isArray(col.items) ? col.items.length : col.itemCount || 0;
            return (
              <Link
                key={col.id}
                href={`/collections`}
                className="group flex flex-col gap-2 rounded-2xl p-2 hover:bg-muted/40 transition-colors"
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-rose-500/15 via-amber-500/15 to-orange-500/15 border border-border/60 flex items-center justify-center relative">
                  {col.coverImage ? (
                    <img
                      src={col.coverImage}
                      alt={col.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <Icon name="FolderHeart" size={28} className="text-rose-500/80" />
                  )}
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/60 text-white backdrop-blur-sm">
                    {count} {count === 1 ? 'place' : 'places'}
                  </span>
                </div>
                <p className="font-semibold text-sm text-foreground truncate px-1 group-hover:text-primary transition-colors">
                  {col.name}
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
