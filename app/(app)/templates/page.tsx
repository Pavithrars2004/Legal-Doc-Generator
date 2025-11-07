import Link from 'next/link';
import Image from 'next/image';
import { templates } from '@/data/mock-data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function TemplatesPage() {
  const getImageForTemplate = (templateId: string) => {
    return (
      PlaceHolderImages.find((img) => img.id === templateId) ||
      PlaceHolderImages[0]
    );
  };
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Document Templates</h1>
        <p className="text-muted-foreground">
          Choose a template to start creating your legal document.
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search templates..." className="pl-10 max-w-sm" />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {templates.map((template) => {
          const imageData = getImageForTemplate(template.id);
          return (
          <Card
            key={template.id}
            className="group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1"
          >
            <Link href={`/documents/create/${template.id}`} className="block">
              <CardHeader className="p-0">
                <div className="relative h-40 w-full">
                  <Image
                    src={imageData.imageUrl}
                    alt={imageData.description}
                    fill
                    className="object-cover"
                    data-ai-hint={imageData.imageHint}
                  />
                </div>
                <div className="p-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <template.icon className="h-5 w-5 text-accent" />
                    {template.name}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{template.description}</CardDescription>
              </CardContent>
            </Link>
          </Card>
        )})}
      </div>
    </div>
  );
}
