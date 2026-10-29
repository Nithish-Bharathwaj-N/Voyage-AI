'use client';

import React from 'react';
import { TopNavbar } from '../navigation/TopNavbar';
import { Sidebar } from '../navigation/Sidebar';

interface AppLayoutProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  navbar?: React.ReactNode;
  noPadding?: boolean;
}

export function AppLayout({ children, sidebar, navbar, noPadding = false }: AppLayoutProps) {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background">
      {/* Sidebar */}
      {sidebar !== undefined ? sidebar : <Sidebar />}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative overflow-hidden bg-card md:rounded-l-[2rem] md:border-y md:border-l md:border-border md:shadow-2xl md:my-2 z-10">
        {navbar !== undefined ? navbar : <TopNavbar />}

        <main className={`flex flex-col flex-1 ${noPadding ? 'overflow-hidden' : 'overflow-y-auto overflow-x-hidden p-4 md:p-8'}`}>
          <div className={`mx-auto flex flex-col flex-1 ${noPadding ? 'w-full max-w-none' : 'max-w-7xl w-full'}`}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
