'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { templates } from '@/data/mock-data';
import { Download, Printer } from 'lucide-react';
import { useSearchParams, notFound } from 'next/navigation';

export default function DocumentPreviewPage() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get('template') as string;
  const title = searchParams.get('title') as string;
  const documentText = searchParams.get('documentText') as string;

  const template = templates.find((t) => t.id === templateId);
  if (!template) {
    notFound();
  }
  
  if (!documentText) {
     return <Card><CardContent><p>No document text found to preview.</p></CardContent></Card>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">{title}</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-8">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
            {documentText}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
