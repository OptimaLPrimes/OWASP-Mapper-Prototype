'use client';

import { useState } from 'react';
import { BrainCircuit, Wand2 } from 'lucide-react';
import { getActionItems } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const criticalPath = "Initial Design -> API Development -> Prototype Build -> Core Module Refactor -> Documentation";
const delayedIssues = "API Development: Authentication service outage, causing a 5-day slip.";

export default function CriticalPathAnalysis() {
  const [loading, setLoading] = useState(false);
  const [actionItems, setActionItems] = useState('');
  const { toast } = useToast();

  const handleAnalysis = async () => {
    setLoading(true);
    setActionItems('');
    const result = await getActionItems({ criticalPath, delayedIssues });
    setLoading(false);

    if (result.success && result.data?.actionItems) {
      setActionItems(result.data.actionItems);
    } else {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: result.error || 'Could not retrieve AI-powered action items.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border bg-card-foreground/5 p-4">
        <h4 className="font-semibold">Current Critical Path</h4>
        <p className="text-sm text-muted-foreground">{criticalPath}</p>
        <h4 className="mt-2 font-semibold">Known Delays</h4>
        <p className="text-sm text-muted-foreground">{delayedIssues}</p>
      </div>

      <Button onClick={handleAnalysis} disabled={loading} size="lg">
        <Wand2 className="mr-2 h-4 w-4" />
        {loading ? 'Analyzing...' : 'Generate Action Items'}
      </Button>

      {loading && (
        <div className="space-y-2 rounded-lg border p-4 animate-fade-in-up">
           <Skeleton className="h-4 w-1/4" />
           <Skeleton className="h-4 w-full" />
           <Skeleton className="h-4 w-3/4" />
           <Skeleton className="h-4 w-full" />
           <Skeleton className="h-4 w-1/2" />
        </div>
      )}

      {actionItems && (
        <Alert className="animate-fade-in-up">
          <BrainCircuit className="h-4 w-4" />
          <AlertTitle>AI-Generated Action Items</AlertTitle>
          <AlertDescription>
            <ul className="list-disc space-y-2 pl-5">
              {actionItems.split('\n').map((item, index) =>
                item.trim() ? (
                  <li key={index}>{item.replace(/^- /, '')}</li>
                ) : null
              )}
            </ul>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
