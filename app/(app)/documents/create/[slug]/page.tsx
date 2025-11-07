'use client';

import { templates } from '@/data/mock-data';
import { useParams, notFound } from 'next/navigation';
import React, { useState, useTransition, useRef, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Loader2, User, Bot } from 'lucide-react';
import { generateDocumentChat } from '@/app/(app)/documents/actions';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useForm, FormProvider } from 'react-hook-form';
import { useFormStatus } from 'react-dom';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import ClauseSuggestion from '@/components/app/clause-suggestion';


type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const FormSchema = z.object({
  prompt: z.string().min(1),
});

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending} className="absolute right-1 top-1 h-8 w-8">
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Send className="h-4 w-4" />
      )}
      <span className="sr-only">Send</span>
    </Button>
  );
}

export default function CreateDocumentPage() {
  const params = useParams();
  const slug = params.slug as string;
  const template = templates.find((t) => t.id === slug);
  const [messages, setMessages] = useState<Message[]>([]);
  const [documentText, setDocumentText] = useState('');
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: { prompt: '' },
  });

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  if (!template) {
    notFound();
  }
  
  const handleClauseSelect = (clause: string) => {
    const clauseMessage: Message = { role: 'user', content: `Please add the following clause to the document: ${clause}` };
    setMessages((prev) => [...prev, clauseMessage]);

    startTransition(async () => {
      const result = await generateDocumentChat({
        documentType: template.name,
        history: [...messages, clauseMessage],
        prompt: `Please add the following clause to the document: ${clause}`,
      });

      if (result.document) {
        setDocumentText(result.document);
      }
      if (result.reply) {
        setMessages((prev) => [...prev, { role: 'assistant', content: result.reply }]);
      }
    });
  }

  const handleSubmit = async (data: z.infer<typeof FormSchema>) => {
    const userMessage: Message = { role: 'user', content: data.prompt };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    startTransition(async () => {
      const result = await generateDocumentChat({
        documentType: template.name,
        history: [...messages, userMessage],
        prompt: data.prompt,
      });

      if (result.document) {
        setDocumentText(result.document);
      }
      if (result.reply) {
        setMessages((prev) => [...prev, { role: 'assistant', content: result.reply }]);
      }
    });
  };
  
  const getInitialBotMessage = () => {
    switch (template.id) {
        case 'lease-agreement':
            return `Hello! I can help you create a **${template.name}**. To start, please provide the landlord's name, the tenant's name, and the property address.`;
        case 'job-agreement':
            return `Hello! Let's create a **${template.name}**. Who is the employer and who is the employee? What is the job title and start date?`;
        case 'nda':
            return `Hello! To begin drafting the **${template.name}**, please tell me the names of the Disclosing Party and the Receiving Party.`;
        case 'freelance-contract':
             return `Hello! Let's get your **${template.name}** started. Who is the client and who is the freelancer? Please also describe the services to be provided.`;
        default:
            return `Hello! I can help you create a **${template.name}**. What are the initial details? For example: who are the parties involved and what are the key dates?`;
    }
  }


  return (
    <div className="flex-1 flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <template.icon className="h-8 w-8 text-primary" />
          <div>
              <h1 className="text-3xl font-bold">{template.name}</h1>
              <p className="mt-1 text-muted-foreground">{template.description}</p>
          </div>
        </div>
        <ClauseSuggestion onClauseSelect={handleClauseSelect} />
      </div>

      <div className="grid flex-1 grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Chat Column */}
        <div className="flex h-[70vh] flex-col">
          <Card className="flex-1 flex flex-col">
            <CardHeader>
              <CardTitle>Document Chat</CardTitle>
              <CardDescription>
                Describe what you want in your document.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 h-0">
              <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                     <Avatar className="border">
                        <AvatarFallback><Bot size={20}/></AvatarFallback>
                    </Avatar>
                    <div className="rounded-lg bg-muted p-3 text-sm">
                      <p dangerouslySetInnerHTML={{ __html: getInitialBotMessage()}} />
                    </div>
                  </div>

                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={cn(
                        'flex items-start gap-3',
                        msg.role === 'user' ? 'justify-end' : ''
                      )}
                    >
                      {msg.role === 'assistant' && (
                         <Avatar className="border">
                            <AvatarFallback><Bot size={20}/></AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          'max-w-sm rounded-lg p-3 text-sm',
                          msg.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        )}
                      >
                        <p>{msg.content}</p>
                      </div>
                      {msg.role === 'user' && (
                        <Avatar className="border">
                            <AvatarFallback><User size={20}/></AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                  {isPending && messages[messages.length-1]?.role === 'user' && (
                     <div className="flex items-start gap-3">
                         <Avatar className="border">
                            <AvatarFallback><Bot size={20}/></AvatarFallback>
                        </Avatar>
                        <div className="rounded-lg bg-muted p-3 text-sm">
                            <Loader2 className="h-5 w-5 animate-spin"/>
                        </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
            <div className="border-t p-4">
              <FormProvider {...form}>
                <form
                  onSubmit={form.handleSubmit(handleSubmit)}
                  className="relative"
                >
                  <FormField
                    control={form.control}
                    name="prompt"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="e.g., The landlord is John Smith..."
                            className="pr-12"
                            autoComplete="off"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <SubmitButton />
                </form>
              </FormProvider>
            </div>
          </Card>
        </div>

        {/* Document Preview Column */}
        <div className="h-[70vh]">
          <Card className="h-full flex flex-col">
            <CardHeader>
              <CardTitle>Document Preview</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 h-0">
              <ScrollArea className="h-full rounded-md border p-4">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {documentText || 'The generated document will appear here...'}
                </pre>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
