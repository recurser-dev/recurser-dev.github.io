// src/ai/flows/suggest-portfolio-theme.ts
'use server';

/**
 * @fileOverview An AI-powered theme suggestion flow.
 *
 * - suggestPortfolioTheme - A function that suggests portfolio themes based on user input.
 * - ThemeInput - The input type for the suggestPortfolioTheme function.
 * - ThemeOutput - The return type for the suggestPortfolioTheme function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ThemeInputSchema = z.object({
  technicalBackground: z
    .string()
    .describe('Description of the users technical background.'),
  jobType: z.string().describe('The type of job the user is seeking.'),
});
export type ThemeInput = z.infer<typeof ThemeInputSchema>;

const ThemeOutputSchema = z.object({
  themeName: z.string().describe('The suggested name for the theme.'),
  themeDescription: z.string().describe('A description of the theme.'),
  primaryColor: z.string().describe('The suggested primary color in hex format.'),
  secondaryColor: z.string().describe('The suggested secondary color in hex format.'),
  accentColor: z.string().describe('The suggested accent color in hex format.'),
  font: z.string().describe('The suggested font to use.'),
});
export type ThemeOutput = z.infer<typeof ThemeOutputSchema>;

export async function suggestPortfolioTheme(input: ThemeInput): Promise<ThemeOutput> {
  return suggestPortfolioThemeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPortfolioThemePrompt',
  input: {schema: ThemeInputSchema},
  output: {schema: ThemeOutputSchema},
  prompt: `You are an expert in web design and branding. A developer with the following technical background: "{{{technicalBackground}}}" is looking for a job of type: "{{{jobType}}}". Suggest a portfolio theme with the following attributes:

- themeName: A creative and descriptive name for the theme.
- themeDescription: A brief description of the theme's overall aesthetic and focus.
- primaryColor: The primary color to be used in the theme (in hex format).
- secondaryColor: The secondary color to be used in the theme (in hex format).
- accentColor: An accent color to be used sparingly for highlights and interactive elements (in hex format).
- font: A suitable font to use in the theme. Only suggest Google Fonts.

Ensure that the suggested theme aligns with the developer's background and the type of job they are seeking. The output must be a valid JSON object.

Here is the portfolio theme:
`,
});

const suggestPortfolioThemeFlow = ai.defineFlow(
  {
    name: 'suggestPortfolioThemeFlow',
    inputSchema: ThemeInputSchema,
    outputSchema: ThemeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
