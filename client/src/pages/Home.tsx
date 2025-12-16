import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, FileText, Globe2, Download, Eye, Sparkles, CheckCircle2 } from 'lucide-react';
import { Footer } from '@/components/Footer';

export default function Home() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const features = [
    {
      icon: FileText,
      title: t('home.features.templates.title'),
      description: t('home.features.templates.description'),
    },
    {
      icon: Globe2,
      title: t('home.features.bilingual.title'),
      description: t('home.features.bilingual.description'),
    },
    {
      icon: Download,
      title: t('home.features.pdf.title'),
      description: t('home.features.pdf.description'),
    },
    {
      icon: Eye,
      title: t('home.features.preview.title'),
      description: t('home.features.preview.description'),
    },
  ];

  const templates = [
    {
      id: 'modern',
      name: t('templates.modern.name'),
      description: t('templates.modern.description'),
      color: 'from-blue-500 to-indigo-600',
    },
    {
      id: 'minimal',
      name: t('templates.minimal.name'),
      description: t('templates.minimal.description'),
      color: 'from-slate-500 to-slate-700',
    },
    {
      id: 'creative',
      name: t('templates.creative.name'),
      description: t('templates.creative.description'),
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <div className="min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 text-center lg:text-start">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>Professional Resume Builder</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
                {t('home.hero.title')}
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
                {t('home.hero.subtitle')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/builder">
                  <Button size="lg" className="w-full sm:w-auto gap-2 px-8" data-testid="button-start-building">
                    {t('home.hero.cta')}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/templates">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full sm:w-auto px-8"
                    data-testid="button-view-templates"
                  >
                    {t('home.hero.secondary')}
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4">
                {['Free to use', '3 Templates', 'PDF Export'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Template Preview */}
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-[3/4] max-w-md mx-auto">
                {/* Stacked Templates Preview */}
                <div className="absolute inset-0 transform rotate-6 translate-x-4">
                  <Card className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 shadow-2xl">
                    <CardContent className="p-6 space-y-4">
                      <div className="h-8 w-32 bg-slate-300 dark:bg-slate-700 rounded" />
                      <div className="h-4 w-48 bg-slate-200 dark:bg-slate-600 rounded" />
                      <div className="space-y-2 pt-4">
                        <div className="h-3 w-full bg-slate-200 dark:bg-slate-600 rounded" />
                        <div className="h-3 w-3/4 bg-slate-200 dark:bg-slate-600 rounded" />
                        <div className="h-3 w-5/6 bg-slate-200 dark:bg-slate-600 rounded" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="absolute inset-0 transform -rotate-3 -translate-x-2">
                  <Card className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 shadow-2xl">
                    <CardContent className="p-6 space-y-4">
                      <div className="h-8 w-32 bg-blue-200 dark:bg-blue-800 rounded" />
                      <div className="h-4 w-48 bg-blue-100 dark:bg-blue-900 rounded" />
                      <div className="space-y-2 pt-4">
                        <div className="h-3 w-full bg-blue-100 dark:bg-blue-900 rounded" />
                        <div className="h-3 w-3/4 bg-blue-100 dark:bg-blue-900 rounded" />
                        <div className="h-3 w-5/6 bg-blue-100 dark:bg-blue-900 rounded" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="absolute inset-0">
                  <Card className="w-full h-full bg-background shadow-2xl border-2 border-primary/20">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-primary/20 rounded-full" />
                        <div className="space-y-2">
                          <div className="h-5 w-32 bg-primary/30 rounded" />
                          <div className="h-3 w-24 bg-muted rounded" />
                        </div>
                      </div>
                      <div className="space-y-3 pt-4">
                        <div className="h-4 w-20 bg-primary/20 rounded" />
                        <div className="h-3 w-full bg-muted rounded" />
                        <div className="h-3 w-3/4 bg-muted rounded" />
                        <div className="h-3 w-5/6 bg-muted rounded" />
                      </div>
                      <div className="space-y-3 pt-4">
                        <div className="h-4 w-24 bg-primary/20 rounded" />
                        <div className="flex gap-2 flex-wrap">
                          <div className="h-6 w-16 bg-primary/10 rounded-full" />
                          <div className="h-6 w-20 bg-primary/10 rounded-full" />
                          <div className="h-6 w-14 bg-primary/10 rounded-full" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t('home.features.title')}</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover-elevate transition-all duration-300 border-border/50"
                data-testid={`card-feature-${index}`}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Template Showcase */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t('home.templateShowcase.title')}</h2>
            <p className="text-muted-foreground text-lg">{t('home.templateShowcase.subtitle')}</p>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full mt-4" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {templates.map((template) => (
              <Link key={template.id} href="/templates">
                <Card 
                  className="group cursor-pointer hover-elevate transition-all duration-300 overflow-visible"
                  data-testid={`card-template-preview-${template.id}`}
                >
                  <div className={`h-48 bg-gradient-to-br ${template.color} rounded-t-lg relative overflow-hidden`}>
                    <div className="absolute inset-4 bg-white/90 dark:bg-black/30 rounded-lg shadow-lg p-4 space-y-2">
                      <div className="h-4 w-20 bg-gray-300 dark:bg-gray-600 rounded" />
                      <div className="h-2 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
                      <div className="space-y-1 pt-2">
                        <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-2 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6 space-y-2">
                    <h3 className="font-semibold text-lg">{template.name}</h3>
                    <p className="text-sm text-muted-foreground">{template.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/builder">
              <Button size="lg" className="gap-2 px-8" data-testid="button-start-building-bottom">
                {t('home.hero.cta')}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
