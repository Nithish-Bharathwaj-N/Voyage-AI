'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import { useSettings } from '@/lib/settings/hooks/useSettings';
import { SettingsSidebar, type SettingsSectionId } from '@/components/settings/sidebar/SettingsSidebar';
import { SettingsSkeleton } from '@/components/settings/shared/SettingsSkeleton';
import { AccountCard } from '@/components/settings/cards/AccountCard';
import { TravelPreferencesCard } from '@/components/settings/cards/TravelPreferencesCard';
import { AppearanceCard } from '@/components/settings/cards/AppearanceCard';
import { NotificationsCard } from '@/components/settings/cards/NotificationsCard';
import { PrivacyCard } from '@/components/settings/cards/PrivacyCard';
import { SecurityCard } from '@/components/settings/cards/SecurityCard';
import { ConnectedAccountsCard } from '@/components/settings/cards/ConnectedAccountsCard';
import { PageBanner } from '@/components/layout/PageBanner';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { Settings as SettingsIcon } from 'lucide-react';

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSectionId>('account');
  const { data: settings, isLoading } = useSettings();

  const handleSave = () => {
    toast.success('Settings saved!', {
      description: 'Your ROAMIQ preferences have been updated.',
    });
  };

  if (isLoading) {
    return <SettingsSkeleton />;
  }

  if (!settings) {
    return (
      <div className="min-h-screen bg-[#F6F8FC] flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl font-bold text-rose-500 mb-2">Error loading settings</h2>
        <p className="text-slate-500">Please try again later.</p>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'account': return <AccountCard settings={settings.account} />;
      case 'preferences': return <TravelPreferencesCard settings={settings.preferences} />;
      case 'appearance': return <AppearanceCard settings={settings.appearance} />;
      case 'notifications': return <NotificationsCard settings={settings.notifications} />;
      case 'privacy': return <PrivacyCard settings={settings.privacy} />;
      case 'security': return <SecurityCard />;
      case 'connected': return <ConnectedAccountsCard />;
      default: return null;
    }
  };

  return (
    <PageTransition className="min-h-screen bg-[#F6F8FC] pt-6 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <PageBanner
          eyebrow="Account & Workspace"
          eyebrowIcon={<SettingsIcon className="w-3.5 h-3.5 text-cyan-400" />}
          title="Settings"
          subtitle="Manage your ROAMIQ account, privacy, appearance, and India travel preferences."
          theme="settings"
          action={
            <button
              onClick={handleSave}
              className="hidden md:flex px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-[#050B16] font-bold text-sm rounded-2xl transition-colors shadow-md cursor-pointer"
            >
              Save Changes
            </button>
          }
        />

        {/* Layout */}
        <div className="flex flex-col md:flex-row gap-8 relative">
          <div className="w-full md:w-64 shrink-0">
            <SettingsSidebar activeSection={activeSection} onChange={setActiveSection} />
          </div>

          <div className="flex-1 max-w-3xl">
            {renderContent()}
          </div>
        </div>

        {/* Mobile Sticky Save */}
        <div className="md:hidden fixed bottom-16 left-0 right-0 p-4 bg-white/90 backdrop-blur-xl border-t border-slate-200 z-30">
          <button
            onClick={handleSave}
            className="w-full px-6 py-3 bg-[#0A1428] hover:bg-[#11213E] text-white font-bold rounded-2xl transition-colors shadow-md"
          >
            Save Changes
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
