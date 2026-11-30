'use client';

import React, { useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { useSearch } from '@/components/search/SearchProvider';
import { useUpdateProfile } from '@/lib/profile/hooks/useProfile';
import type { UserProfile } from '@/lib/profile/types/profile.types';

export function ProfileHero({ profile }: { profile: UserProfile }) {
  const { setIsOpen } = useSearch();
  const updateProfile = useUpdateProfile();
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    displayName: profile.displayName,
    username: profile.username,
    location: profile.location || '',
    bio: profile.bio || '',
  });

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile.mutateAsync(form);
    setIsEditing(false);
  };

  return (
    <div className="relative">
      {/* Cover Banner */}
      <div className="h-48 md:h-64 lg:h-72 w-full relative bg-slate-900 overflow-hidden">
        {profile.coverBannerUrl && (
          <img
            src={profile.coverBannerUrl}
            alt="Cover Banner"
            className="w-full h-full object-cover opacity-75"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-black/20" />

        {/* Top Actions */}
        <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 lg:p-8 flex items-center justify-end gap-3 z-10">
          <button
            onClick={() => setIsOpen(true)}
            className="p-2.5 rounded-xl bg-black/40 hover:bg-black/60 backdrop-blur border border-white/20 text-white transition-colors"
            aria-label="Search"
          >
            <Icon name="Search" size={20} />
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/40 hover:bg-black/60 backdrop-blur border border-white/20 text-white font-medium transition-colors text-sm"
          >
            <Icon name={copied ? 'Check' : 'Share'} size={16} />
            {copied ? 'Copied!' : 'Share Profile'}
          </button>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-20 md:-mt-24">
        <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-8 mb-8">
          {/* Avatar */}
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-gradient-to-br from-sky-500 via-cyan-500 to-indigo-600 border-4 border-background overflow-hidden relative shadow-2xl">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.displayName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl font-bold text-white drop-shadow-sm">
                    {profile.displayName.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            {profile.isVerified && (
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-background rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center shadow-lg">
                  <Icon name="Check" size={18} className="text-white font-bold" />
                </div>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 pb-2">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2 flex items-center gap-3">
              {profile.displayName}
            </h1>
            <p className="text-lg text-muted-foreground font-medium flex items-center gap-2 mb-3">
              @{profile.username}
              <span>·</span>
              <span className="text-sky-600 dark:text-sky-400 font-bold">{profile.travelLevel}</span>
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Icon name="MapPin" size={16} /> {profile.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="Calendar" size={16} /> Member since {new Date(profile.memberSince).getFullYear()}
              </span>
            </div>
          </div>

          {/* Edit Button */}
          <div className="pb-2">
            <button
              onClick={() => {
                setForm({
                  displayName: profile.displayName,
                  username: profile.username,
                  location: profile.location || '',
                  bio: profile.bio || '',
                });
                setIsEditing(true);
              }}
              className="w-full md:w-auto px-6 py-3 rounded-xl bg-card hover:bg-muted border border-border text-foreground font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Icon name="Edit2" size={18} />
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-card border border-border rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Edit Profile</h2>
              <button
                onClick={() => setIsEditing(false)}
                className="p-2 rounded-xl hover:bg-muted text-muted-foreground"
              >
                <Icon name="X" size={20} />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  value={form.displayName}
                  onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  About Me
                </label>
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateProfile.isPending}
                  className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-50"
                >
                  {updateProfile.isPending ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
