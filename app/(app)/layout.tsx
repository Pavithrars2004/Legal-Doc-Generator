import Header from '@/components/app/header';
import { TranslationProvider } from '@/components/app/translation-provider';
import { Suspense } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <TranslationProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Suspense>{children}</Suspense>
        </main>
      </div>
    </TranslationProvider>
  );
}
