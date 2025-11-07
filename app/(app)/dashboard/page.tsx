import Link from 'next/link';
import Image from 'next/image';
import { templates, userDocuments } from '@/data/mock-data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, MoreHorizontal } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DashboardPage() {
  const getImageForTemplate = (templateId: string) => {
    return (
      PlaceHolderImages.find((img) => img.id === templateId) ||
      PlaceHolderImages[0]
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome Back!</h1>
        <p className="text-muted-foreground">
          Ready to create your next legal document?
        </p>
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Get Started</h2>
          <Button variant="ghost" asChild>
            <Link href="/templates">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {templates.slice(0, 4).map((template) => {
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
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Recent Documents</h2>
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userDocuments.map((doc) => {
                const template = templates.find((t) => t.id === doc.templateId);
                return (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.name}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {template?.name || 'Unknown'}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          doc.status === 'Completed' ? 'default' : 'secondary'
                        }
                        className={
                          doc.status === 'Completed'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
                            : ''
                        }
                      >
                        {doc.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(parseISO(doc.createdAt), 'MMM d, yyyy')}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      </section>
    </div>
  );
}
