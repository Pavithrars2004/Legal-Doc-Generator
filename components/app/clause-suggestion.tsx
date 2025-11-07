'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, Loader2, Copy } from 'lucide-react';
import { suggestClause } from '@/app/(app)/documents/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

type ClauseSuggestionProps = {
  onClauseSelect: (clause: string) => void;
};

export default function ClauseSuggestion({ onClauseSelect }: ClauseSuggestionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ suggestion: string | null; error: string | null } | null>(null);
  const { toast } = useToast();

  const handleSuggest = async () => {
    setIsLoading(true);
    setResult(null);
    const response = await suggestClause(prompt);
    setResult(response);
    setIsLoading(false);
  };

  const handleAddClause = () => {
    if (result?.suggestion) {
      onClauseSelect(result.suggestion);
      setIsOpen(false);
      setPrompt('');
      setResult(null);
      toast({
        title: "Clause Added",
        description: "The suggested clause has been added to your document.",
      });
    }
  };

  const handleCopyToClipboard = () => {
     if (result?.suggestion) {
        navigator.clipboard.writeText(result.suggestion);
        toast({
            title: "Copied to Clipboard",
        });
     }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Wand2 className="mr-2 h-4 w-4" />
          AI Clause Suggestion
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>AI Clause Suggestion</DialogTitle>
          <DialogDescription>
            Describe the clause you need, and our AI will suggest the wording. For example, "a clause about pets" or "a non-compete clause".
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Textarea
            placeholder="Enter a topic for your clause..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <Button onClick={handleSuggest} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Suggest Clause
          </Button>

          {result && (
            <div className="mt-4">
              {result.error ? (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{result.error}</AlertDescription>
                </Alert>
              ) : (
                <Alert>
                  <AlertTitle className="flex justify-between items-center">
                    <span>Suggested Clause</span>
                    <Button variant="ghost" size="icon" onClick={handleCopyToClipboard}>
                        <Copy className="h-4 w-4"/>
                    </Button>
                  </AlertTitle>
                  <AlertDescription className="mt-2 whitespace-pre-wrap font-mono text-xs">
                    {result.suggestion}
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleAddClause} disabled={!result?.suggestion}>
            Add to Document
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
