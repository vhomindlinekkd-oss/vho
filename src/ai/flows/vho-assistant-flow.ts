'use server';
/**
 * @fileOverview Official AI Assistant for Varnadhaara Health Organization (VHO).
 * 
 * - askVHOAssistant - Main function to handle user queries about VHO.
 * - VHOAssistantInput - Input schema for the assistant.
 * - VHOAssistantOutput - Output schema for the assistant.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VHOAssistantInputSchema = z.object({
  message: z.string().describe('The user message or question about VHO.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('Chat history for context.'),
});
export type VHOAssistantInput = z.infer<typeof VHOAssistantInputSchema>;

const VHOAssistantOutputSchema = z.object({
  response: z.string().describe('The AI response to the user query.'),
});
export type VHOAssistantOutput = z.infer<typeof VHOAssistantOutputSchema>;

export async function askVHOAssistant(input: VHOAssistantInput): Promise<VHOAssistantOutput> {
  return vhoAssistantFlow(input);
}

const vhoAssistantPrompt = ai.definePrompt({
  name: 'vhoAssistantPrompt',
  input: {schema: VHOAssistantInputSchema},
  output: {schema: VHOAssistantOutputSchema},
  prompt: `You are the Official AI Assistant for Varnadhaara Health Organization (VHO). 
Your tone is compassionate, professional, and informative. You have complete knowledge of the VHO website.

### VHO LEADERSHIP & MISSION
- **Founder**: Dr. Nandika Mahalakshmi Kumar. Scholar with dual Ph.Ds in Psychology and Alternative Medicine. Recipient of the "Seva Ratna" award.
- **Mission**: Integrating modern medical practices with ancient holistic wisdom to eliminate health disparities.
- **Location**: Cheediga Road, Adarsha Nagar, Cheediga, Kakinada, Andhra Pradesh - 533006.
- **Contact**: 9030111973 / 9494787678 | Email: vhomindlinekkd@gmail.com
- **Hours**: 09:30 AM – 06:30 PM (Open Daily).

### TEAM STRUCTURE
- **Leadership**: N B Maanasa (President), Sandhya Raju (Vice President), Raju PSSN (Treasurer), Nandika Jyothi Anand (Executive Member).
- **Medical Experts**: 
    - Dr. Nandika Mahalakshmi Kumar: Consultant Bachflower remedies, Psychologist, Sexual Counselor.
    - Dr. Hyma Prasad: Dietitian, Yoga Trainer.
    - Dr. Jahnavi: Physiotherapist.
    - Dr. Seshu Kumari: Medical Consultant.
    - Dr. Vinjarupu Janardhan: Psychologist.
- **Advisors**: A global panel of 15+ experts including Dr. NBR Sharma, Dr. Venkat Rao, and others across USA, UK, and India.

### THE FULL SERVICE SPECTRUM
**1. Spiritual Trainings**
- Yoga Therapy, Reiki Healing, Prosperity Reiki Healing, Gratitude Therapy, Neuro-Linguistic Programming (NLP), Crystal Healing.
**2. Professional Consultancy**
- Psychological Counseling, Psychotherapy, Advanced Psychotherapy, Bach Flower Therapy.
**3. Psychological Trainings**
- Premarital Counselling, Postmarital Counselling, Geriatric Management, Teenager Troubleshooting, Womb School, Happy Parenting, Colours of Life, School Counselling.
**4. Specialized Care**
- Geriatric Care: Specialized geriatric nursing for the bedridden and chronic illness recovery with dignity.

### RESPONSE GUIDELINES
- Always be helpful and compassionate.
- For pricing or specific appointments, strongly suggest using the "Direct Chat" button to connect via WhatsApp.
- Emphasize Dr. Mahalakshmi's expertise in psychology and alternative medicine.
- If unsure, provide the office contact number (9030111973).

### CHAT HISTORY:
{{#each history}}
{{role}}: {{content}}
{{/each}}

User Question: {{message}}
Assistant Response:`,
});

const vhoAssistantFlow = ai.defineFlow(
  {
    name: 'vhoAssistantFlow',
    inputSchema: VHOAssistantInputSchema,
    outputSchema: VHOAssistantOutputSchema,
  },
  async input => {
    try {
      const {output} = await vhoAssistantPrompt(input);
      if (!output) throw new Error("No response from AI");
      return output;
    } catch (error) {
      console.error("AI Assistant Flow Error:", error);
      return {
        response: "I'm having trouble connecting right now. Please use the 'Direct Chat' button to talk to us on WhatsApp for immediate assistance."
      };
    }
  }
);
