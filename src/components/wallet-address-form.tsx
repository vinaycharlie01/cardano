'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeWallet } from '@/lib/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const initialState = {
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? 'Analyzing...' : 'Analyze'}
      <ArrowRight className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function WalletAddressForm() {
  const [state, formAction] = useActionState(analyzeWallet, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.errors?.walletAddress) {
      toast({
        title: 'Invalid Input',
        description: state.errors.walletAddress[0],
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="w-full">
      <form action={formAction} className="space-y-4">
        <Input
          name="walletAddress"
          placeholder="Enter Address"
          required
          className="h-12 text-base"
          aria-label="Wallet Address"
        />
        <SubmitButton />
      </form>
      {state?.errors?.walletAddress && (
        <Alert variant="destructive" className="mt-4">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {state.errors.walletAddress[0]}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
