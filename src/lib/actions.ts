'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';

const schema = z.object({
  walletAddress: z.string().min(1, { message: 'Wallet address is required.' }),
});

export async function analyzeWallet(
  prevState: { errors: { walletAddress?: string[] } } | undefined,
  formData: FormData
) {
  const validatedFields = schema.safeParse({
    walletAddress: formData.get('walletAddress'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  redirect(`/analysis?walletAddress=${validatedFields.data.walletAddress}`);
}
