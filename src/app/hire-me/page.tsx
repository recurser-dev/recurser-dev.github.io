
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function HireMePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Let's Build Something Amazing
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            I'm currently available for freelance projects and full-time
            opportunities. If you have an exciting idea or a project you need
            help with, feel free to reach out. I'd love to learn more about
            it!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <a href="mailto:email@example.com">Email Me</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/">
                <ArrowLeft />
                Back to Home
              </a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
