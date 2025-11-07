import Link from 'next/link';
import { FileText, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AppIcon from '@/app/icon';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center">
        <div className="flex items-center gap-2">
          <AppIcon className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold text-foreground">LegalEase Docs</h1>
        </div>
      </header>
      <main className="flex-grow flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
                Create Professional Legal Documents in Minutes
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Say goodbye to complex legal jargon and expensive lawyers. Our intuitive platform helps you generate, customize, and manage legal agreements with ease.
              </p>
              <div className="mt-8">
                <Button asChild size="lg">
                  <Link href="/dashboard">
                    Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="lg:w-1/2 flex items-center justify-center p-8 bg-primary/10 rounded-3xl">
              <FileText className="w-48 h-48 sm:w-64 sm:h-64 text-primary opacity-50" />
            </div>
          </div>
        </div>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} LegalEase Docs. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
