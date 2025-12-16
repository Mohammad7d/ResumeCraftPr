import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowRight } from 'lucide-react';
import { useCV } from '@/context/CVContext';
import { Footer } from '@/components/Footer';
import type { CVData } from '@shared/schema';

export default function Templates() {
  const { t, i18n } = useTranslation();
  const { cvData, setSelectedTemplate } = useCV();
  const isRTL = i18n.language === 'ar';

  const templates: { 
    id: CVData['selectedTemplate']; 
    name: string; 
    description: string; 
    color: string;
    features: string[];
  }[] = [
    {
      id: 'modern',
      name: t('templates.modern.name'),
      description: t('templates.modern.description'),
      color: 'from-blue-500 to-indigo-600',
      features: ['Sidebar Layout', 'Icon Integration', 'Bold Typography'],
    },
    {
      id: 'minimal',
      name: t('templates.minimal.name'),
      description: t('templates.minimal.description'),
      color: 'from-slate-500 to-slate-700',
      features: ['Centered Layout', 'Clean Lines', 'Whitespace Focus'],
    },
    {
      id: 'creative',
      name: t('templates.creative.name'),
      description: t('templates.creative.description'),
      color: 'from-purple-500 to-pink-500',
      features: ['Skill Badges', 'Timeline Design', 'Two-Column'],
    },
  ];

  const handleSelectTemplate = (templateId: CVData['selectedTemplate']) => {
    setSelectedTemplate(templateId);
  };

  return (
    <div className="min-h-screen pt-16" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{t('templates.title')}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('templates.subtitle')}
          </p>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mt-6" />
        </div>
      </section>

      {/* Templates Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template) => {
              const isSelected = cvData.selectedTemplate === template.id;
              
              return (
                <Card 
                  key={template.id}
                  className={`group hover-elevate transition-all duration-300 overflow-visible ${
                    isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
                  }`}
                  data-testid={`card-template-${template.id}`}
                >
                  {/* Template Preview */}
                  <div className={`h-64 bg-gradient-to-br ${template.color} relative overflow-hidden rounded-t-lg`}>
                    {isSelected && (
                      <div className="absolute top-4 right-4 z-10">
                        <Badge className="bg-white text-primary gap-1">
                          <Check className="w-3 h-3" />
                          {t('templates.selected')}
                        </Badge>
                      </div>
                    )}
                    
                    {/* Mini Template Preview */}
                    <div className="absolute inset-6 bg-white dark:bg-gray-900 rounded-lg shadow-2xl overflow-hidden">
                      {template.id === 'modern' && (
                        <div className="h-full flex">
                          <div className="w-1/3 bg-slate-800 p-3 space-y-2">
                            <div className="w-8 h-8 bg-slate-600 rounded-full mx-auto" />
                            <div className="h-2 w-full bg-slate-600 rounded" />
                            <div className="h-1.5 w-3/4 bg-slate-700 rounded mx-auto" />
                            <div className="space-y-1 pt-2">
                              <div className="h-1 w-full bg-slate-700 rounded" />
                              <div className="h-1 w-full bg-slate-700 rounded" />
                            </div>
                          </div>
                          <div className="flex-1 p-3 space-y-2">
                            <div className="h-3 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
                            <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded" />
                            <div className="h-1.5 w-3/4 bg-gray-100 dark:bg-gray-800 rounded" />
                            <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded mt-3" />
                            <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded" />
                          </div>
                        </div>
                      )}
                      
                      {template.id === 'minimal' && (
                        <div className="h-full p-4 space-y-3">
                          <div className="text-center space-y-1">
                            <div className="h-3 w-24 bg-gray-300 dark:bg-gray-600 rounded mx-auto" />
                            <div className="h-1.5 w-32 bg-gray-200 dark:bg-gray-700 rounded mx-auto" />
                          </div>
                          <div className="border-t border-gray-200 dark:border-gray-700 pt-2 space-y-1.5">
                            <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded" />
                            <div className="h-1.5 w-5/6 bg-gray-100 dark:bg-gray-800 rounded" />
                            <div className="h-1.5 w-3/4 bg-gray-100 dark:bg-gray-800 rounded" />
                          </div>
                          <div className="border-t border-gray-200 dark:border-gray-700 pt-2 space-y-1.5">
                            <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
                            <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded" />
                          </div>
                        </div>
                      )}
                      
                      {template.id === 'creative' && (
                        <div className="h-full flex">
                          <div className="w-2/5 p-3 space-y-2 border-r border-gray-100 dark:border-gray-800">
                            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full mx-auto" />
                            <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded mx-auto" />
                            <div className="flex flex-wrap gap-1 justify-center pt-2">
                              <div className="h-3 w-8 bg-purple-100 dark:bg-purple-900 rounded-full" />
                              <div className="h-3 w-10 bg-purple-100 dark:bg-purple-900 rounded-full" />
                              <div className="h-3 w-7 bg-purple-100 dark:bg-purple-900 rounded-full" />
                            </div>
                          </div>
                          <div className="flex-1 p-3 space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-purple-400 rounded-full" />
                              <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
                            </div>
                            <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded ml-4" />
                            <div className="flex items-center gap-2 pt-2">
                              <div className="w-2 h-2 bg-purple-400 rounded-full" />
                              <div className="h-2 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
                            </div>
                            <div className="h-1.5 w-5/6 bg-gray-100 dark:bg-gray-800 rounded ml-4" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="font-semibold text-xl mb-2">{template.name}</h3>
                      <p className="text-sm text-muted-foreground">{template.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {template.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        variant={isSelected ? 'secondary' : 'default'}
                        className="flex-1 gap-2"
                        onClick={() => handleSelectTemplate(template.id)}
                        data-testid={`button-select-template-${template.id}`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-4 h-4" />
                            {t('templates.selected')}
                          </>
                        ) : (
                          t('templates.useTemplate')
                        )}
                      </Button>
                      {isSelected && (
                        <Link href="/builder">
                          <Button variant="outline" size="icon" data-testid="button-go-to-builder">
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-card/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to build your resume?</h2>
          <p className="text-muted-foreground mb-8">
            Select a template and start creating your professional CV in minutes.
          </p>
          <Link href="/builder">
            <Button size="lg" className="gap-2 px-8" data-testid="button-start-building-templates">
              Start Building
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
