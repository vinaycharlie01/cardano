import { config } from 'dotenv';
config();

import '@/ai/flows/provide-ai-recommendations.ts';
import '@/ai/flows/detect-suspicious-patterns.ts';
import '@/ai/flows/generate-wallet-risk-score.ts';