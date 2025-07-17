
'use client';
import { useState } from 'react';
import { suggestPortfolioTheme, ThemeOutput } from '@/ai/flows/suggest-portfolio-theme';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { hexToHsl } from '@/lib/utils';
import { Loader2, Palette } from 'lucide-react';

export function ThemeGenerator() {
  const [technicalBackground, setTechnicalBackground] = useState('');
  const [jobType, setJobType] = useState('');
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState<ThemeOutput | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!technicalBackground || !jobType) {
      toast({
        title: 'Missing Information',
        description: 'Please fill out both fields to generate a theme.',
        variant: 'destructive',
      });
      return;
    }
    setLoading(true);
    setTheme(null);
    try {
      const result = await suggestPortfolioTheme({ technicalBackground, jobType });
      setTheme(result);
    } catch (error) {
      console.error('Error generating theme:', error);
      toast({
        title: 'Generation Failed',
        description: 'Could not generate a theme. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const applyTheme = () => {
    if (!theme) return;
    const root = document.documentElement;
    const primaryHsl = hexToHsl(theme.primaryColor);
    const backgroundHsl = hexToHsl(theme.secondaryColor);
    const accentHsl = hexToHsl(theme.accentColor);

    if (primaryHsl) root.style.setProperty('--primary', primaryHsl);
    if (backgroundHsl) root.style.setProperty('--background', backgroundHsl);
    if (accentHsl) root.style.setProperty('--accent', accentHsl);

    // Naive font application, assumes Google Fonts.
    const fontLink = document.createElement('link');
    fontLink.href = `https://fonts.googleapis.com/css2?family=${theme.font.replace(/\s/g, '+')}:wght@300;400;500;600;700&display=swap`;
    fontLink.rel = 'stylesheet';
    document.head.appendChild(fontLink);
    root.style.setProperty('--font-body', `'${theme.font}', sans-serif`);
    root.style.setProperty('--font-headline', `'${theme.font}', sans-serif`);
    document.body.style.fontFamily = `var(--font-body)`;

    toast({
      title: 'Theme Applied!',
      description: `The "${theme.themeName}" theme has been applied.`,
    });
  };

  return (
    <section id="theme-generator" className="py-20 sm:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="glassmorphic">
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/20 p-3 rounded-full w-fit mb-2">
                <Palette className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-3xl">AI Theme Customization</CardTitle>
              <CardDescription>
                Describe your background and desired role, and let AI suggest a
                personalized theme for your portfolio.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="tech-background">Technical Background</Label>
                  <Textarea
                    id="tech-background"
                    value={technicalBackground}
                    onChange={(e) => setTechnicalBackground(e.target.value)}
                    placeholder="e.g., Full-stack developer with experience in React, Node.js, and cloud services..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="job-type">Job Type You're Seeking</Label>
                  <Input
                    id="job-type"
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                    placeholder="e.g., Senior Frontend Engineer at a startup"
                    className="mt-1"
                  />
                </div>
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    'Generate Theme'
                  )}
                </Button>
              </form>
            </CardContent>
            {theme && (
              <CardFooter className="flex flex-col gap-4 items-start">
                <div className="w-full p-4 border rounded-lg bg-background">
                  <h4 className="font-bold text-lg text-primary">{theme.themeName}</h4>
                  <p className="text-sm text-muted-foreground mt-1 mb-4">{theme.themeDescription}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="h-5 w-5 rounded-full border" style={{ backgroundColor: theme.primaryColor }}/>
                      <span className='text-sm'>Primary</span>
                    </div>
                     <div className="flex items-center gap-2">
                      <div className="h-5 w-5 rounded-full border" style={{ backgroundColor: theme.secondaryColor }}/>
                      <span className='text-sm'>Background</span>
                    </div>
                     <div className="flex items-center gap-2">
                      <div className="h-5 w-5 rounded-full border" style={{ backgroundColor: theme.accentColor }}/>
                      <span className='text-sm'>Accent</span>
                    </div>
                    <div className='text-sm font-medium'>Font: {theme.font}</div>
                  </div>
                </div>
                <Button onClick={applyTheme} className="w-full">Apply Theme</Button>
              </CardFooter>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
