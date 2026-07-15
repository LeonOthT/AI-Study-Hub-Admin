'use client';

import { Suspense } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen">
      <Sidebar />
      <Suspense fallback={null}>
        <Navbar />
      </Suspense>
      <main className="lg:ml-64 pt-20 lg:pt-20 pb-8 px-4 lg:px-8">
        {children}
      </main>
    </div>
  );
}
