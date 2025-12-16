import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCV } from '@/context/CVContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronDown, 
  Plus, 
  Trash2, 
  Download, 
  User, 
  Briefcase, 
  GraduationCap, 
  Sparkles,
  FileText,
  Eye,
  Edit
} from 'lucide-react';
import { ModernTemplate } from '@/templates/ModernTemplate';
import { MinimalTemplate } from '@/templates/MinimalTemplate';
import { CreativeTemplate } from '@/templates/CreativeTemplate';
import { generatePDF } from '@/utils/pdfGenerator';
import { useToast } from '@/hooks/use-toast';
import type { Experience, Education, Skill } from '@shared/schema';

export default function Builder() {
  const { t, i18n } = useTranslation();
  const { cvData, updatePersonalInfo, addExperience, updateExperience, removeExperience, addEducation, updateEducation, removeEducation, addSkill, updateSkill, removeSkill, setSelectedTemplate } = useCV();
  const { toast } = useToast();
  const isRTL = i18n.language === 'ar';
  
  const [openSections, setOpenSections] = useState<string[]>(['personal', 'summary']);
  const [isExporting, setIsExporting] = useState(false);
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section) 
        ? prev.filter((s) => s !== section) 
        : [...prev, section]
    );
  };

  const handleAddExperience = () => {
    const newExp: Experience = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      current: false,
    };
    addExperience(newExp);
  };

  const handleAddEducation = () => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
    };
    addEducation(newEdu);
  };

  const handleAddSkill = () => {
    const newSkill: Skill = {
      id: crypto.randomUUID(),
      name: '',
      level: 'intermediate',
    };
    addSkill(newSkill);
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      const filename = cvData.personalInfo.fullName 
        ? `${cvData.personalInfo.fullName.replace(/\s+/g, '_')}_CV.pdf`
        : 'resume.pdf';
      await generatePDF('cv-preview', filename);
      toast({
        title: 'PDF Generated',
        description: 'Your CV has been downloaded successfully.',
      });
    } catch (error) {
      toast({
        title: 'Export Failed',
        description: 'There was an error generating your PDF.',
        variant: 'destructive',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const renderTemplate = (forPrint = false) => {
    const props = { data: cvData, forPrint };
    switch (cvData.selectedTemplate) {
      case 'minimal':
        return <MinimalTemplate {...props} />;
      case 'creative':
        return <CreativeTemplate {...props} />;
      default:
        return <ModernTemplate {...props} />;
    }
  };

  const SectionHeader = ({ 
    icon: Icon, 
    title, 
    section, 
    count 
  }: { 
    icon: typeof User; 
    title: string; 
    section: string;
    count?: number;
  }) => (
    <CollapsibleTrigger className="flex items-center justify-between w-full p-4 hover-elevate rounded-lg">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <span className="font-medium">{title}</span>
        {count !== undefined && count > 0 && (
          <Badge variant="secondary" className="text-xs">{count}</Badge>
        )}
      </div>
      <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${openSections.includes(section) ? 'rotate-180' : ''}`} />
    </CollapsibleTrigger>
  );

  return (
    <div className="min-h-screen pt-16" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Mobile View Toggle */}
      <div className="lg:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-background border border-border rounded-full p-1 shadow-lg flex gap-1">
          <Button
            variant={mobileView === 'edit' ? 'default' : 'ghost'}
            size="sm"
            className="rounded-full gap-2"
            onClick={() => setMobileView('edit')}
            data-testid="button-mobile-edit"
          >
            <Edit className="w-4 h-4" />
            {t('builder.actions.edit')}
          </Button>
          <Button
            variant={mobileView === 'preview' ? 'default' : 'ghost'}
            size="sm"
            className="rounded-full gap-2"
            onClick={() => setMobileView('preview')}
            data-testid="button-mobile-preview"
          >
            <Eye className="w-4 h-4" />
            {t('builder.actions.preview')}
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)]">
        {/* Left Panel - Form */}
        <div className={`w-full lg:w-[45%] xl:w-[40%] border-r border-border ${mobileView === 'preview' ? 'hidden lg:block' : ''}`}>
          <div className="h-full flex flex-col">
            {/* Form Header */}
            <div className="p-4 border-b border-border bg-card/50">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="text-xl font-bold">{t('builder.title')}</h1>
                  <p className="text-sm text-muted-foreground">Fill in your details below</p>
                </div>
                <div className="flex items-center gap-2">
                  <Select 
                    value={cvData.selectedTemplate} 
                    onValueChange={(v) => setSelectedTemplate(v as typeof cvData.selectedTemplate)}
                  >
                    <SelectTrigger className="w-[140px]" data-testid="select-template">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="modern">{t('templates.modern.name')}</SelectItem>
                      <SelectItem value="minimal">{t('templates.minimal.name')}</SelectItem>
                      <SelectItem value="creative">{t('templates.creative.name')}</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button 
                    onClick={handleExportPDF} 
                    disabled={isExporting}
                    className="gap-2"
                    data-testid="button-download-pdf"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">{t('builder.actions.download')}</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Form Content */}
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-4 pb-24 lg:pb-4">
                {/* Personal Information */}
                <Card>
                  <Collapsible open={openSections.includes('personal')} onOpenChange={() => toggleSection('personal')}>
                    <SectionHeader icon={User} title={t('builder.sections.personal')} section="personal" />
                    <CollapsibleContent>
                      <CardContent className="pt-0 space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="fullName">{t('builder.fields.fullName')}</Label>
                            <Input
                              id="fullName"
                              value={cvData.personalInfo.fullName}
                              onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                              placeholder={t('builder.placeholders.fullName')}
                              data-testid="input-fullName"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="jobTitle">{t('builder.fields.jobTitle')}</Label>
                            <Input
                              id="jobTitle"
                              value={cvData.personalInfo.jobTitle}
                              onChange={(e) => updatePersonalInfo({ jobTitle: e.target.value })}
                              placeholder={t('builder.placeholders.jobTitle')}
                              data-testid="input-jobTitle"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">{t('builder.fields.email')}</Label>
                            <Input
                              id="email"
                              type="email"
                              value={cvData.personalInfo.email}
                              onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                              placeholder={t('builder.placeholders.email')}
                              data-testid="input-email"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">{t('builder.fields.phone')}</Label>
                            <Input
                              id="phone"
                              value={cvData.personalInfo.phone}
                              onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                              placeholder={t('builder.placeholders.phone')}
                              data-testid="input-phone"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="location">{t('builder.fields.location')}</Label>
                            <Input
                              id="location"
                              value={cvData.personalInfo.location}
                              onChange={(e) => updatePersonalInfo({ location: e.target.value })}
                              placeholder={t('builder.placeholders.location')}
                              data-testid="input-location"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="website">{t('builder.fields.website')}</Label>
                            <Input
                              id="website"
                              value={cvData.personalInfo.website || ''}
                              onChange={(e) => updatePersonalInfo({ website: e.target.value })}
                              placeholder={t('builder.placeholders.website')}
                              data-testid="input-website"
                            />
                          </div>
                          <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="linkedin">{t('builder.fields.linkedin')}</Label>
                            <Input
                              id="linkedin"
                              value={cvData.personalInfo.linkedin || ''}
                              onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
                              placeholder={t('builder.placeholders.linkedin')}
                              data-testid="input-linkedin"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>

                {/* Summary */}
                <Card>
                  <Collapsible open={openSections.includes('summary')} onOpenChange={() => toggleSection('summary')}>
                    <SectionHeader icon={Sparkles} title={t('builder.sections.summary')} section="summary" />
                    <CollapsibleContent>
                      <CardContent className="pt-0">
                        <Textarea
                          value={cvData.personalInfo.summary}
                          onChange={(e) => updatePersonalInfo({ summary: e.target.value })}
                          placeholder={t('builder.fields.summary')}
                          rows={4}
                          className="resize-none"
                          data-testid="input-summary"
                        />
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>

                {/* Experience */}
                <Card>
                  <Collapsible open={openSections.includes('experience')} onOpenChange={() => toggleSection('experience')}>
                    <SectionHeader 
                      icon={Briefcase} 
                      title={t('builder.sections.experience')} 
                      section="experience"
                      count={cvData.experience.length}
                    />
                    <CollapsibleContent>
                      <CardContent className="pt-0 space-y-4">
                        {cvData.experience.map((exp, index) => (
                          <Card key={exp.id} className="bg-muted/30">
                            <CardContent className="p-4 space-y-4">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-muted-foreground">
                                  {exp.position || `Experience ${index + 1}`}
                                </span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeExperience(exp.id)}
                                  className="text-destructive hover:text-destructive"
                                  data-testid={`button-remove-experience-${index}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>{t('builder.fields.company')}</Label>
                                  <Input
                                    value={exp.company}
                                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                                    placeholder={t('builder.placeholders.company')}
                                    data-testid={`input-company-${index}`}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label>{t('builder.fields.position')}</Label>
                                  <Input
                                    value={exp.position}
                                    onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                                    placeholder={t('builder.placeholders.position')}
                                    data-testid={`input-position-${index}`}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label>{t('builder.fields.startDate')}</Label>
                                  <Input
                                    value={exp.startDate}
                                    onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                                    placeholder="2020"
                                    data-testid={`input-startDate-${index}`}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label>{t('builder.fields.endDate')}</Label>
                                  <Input
                                    value={exp.endDate}
                                    onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                                    placeholder="2023"
                                    disabled={exp.current}
                                    data-testid={`input-endDate-${index}`}
                                  />
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Checkbox
                                  id={`current-${exp.id}`}
                                  checked={exp.current}
                                  onCheckedChange={(checked) => updateExperience(exp.id, { current: !!checked, endDate: checked ? '' : exp.endDate })}
                                  data-testid={`checkbox-current-${index}`}
                                />
                                <Label htmlFor={`current-${exp.id}`} className="text-sm">
                                  {t('builder.fields.current')}
                                </Label>
                              </div>
                              <div className="space-y-2">
                                <Label>{t('builder.fields.description')}</Label>
                                <Textarea
                                  value={exp.description}
                                  onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                                  placeholder="Describe your responsibilities and achievements..."
                                  rows={3}
                                  className="resize-none"
                                  data-testid={`input-description-${index}`}
                                />
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                        <Button
                          variant="outline"
                          className="w-full gap-2"
                          onClick={handleAddExperience}
                          data-testid="button-add-experience"
                        >
                          <Plus className="w-4 h-4" />
                          {t('builder.actions.add')} {t('builder.sections.experience')}
                        </Button>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>

                {/* Education */}
                <Card>
                  <Collapsible open={openSections.includes('education')} onOpenChange={() => toggleSection('education')}>
                    <SectionHeader 
                      icon={GraduationCap} 
                      title={t('builder.sections.education')} 
                      section="education"
                      count={cvData.education.length}
                    />
                    <CollapsibleContent>
                      <CardContent className="pt-0 space-y-4">
                        {cvData.education.map((edu, index) => (
                          <Card key={edu.id} className="bg-muted/30">
                            <CardContent className="p-4 space-y-4">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-muted-foreground">
                                  {edu.degree || `Education ${index + 1}`}
                                </span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeEducation(edu.id)}
                                  className="text-destructive hover:text-destructive"
                                  data-testid={`button-remove-education-${index}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>{t('builder.fields.institution')}</Label>
                                  <Input
                                    value={edu.institution}
                                    onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                                    placeholder={t('builder.placeholders.institution')}
                                    data-testid={`input-institution-${index}`}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label>{t('builder.fields.degree')}</Label>
                                  <Input
                                    value={edu.degree}
                                    onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                                    placeholder={t('builder.placeholders.degree')}
                                    data-testid={`input-degree-${index}`}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label>{t('builder.fields.field')}</Label>
                                  <Input
                                    value={edu.field}
                                    onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                                    placeholder={t('builder.placeholders.field')}
                                    data-testid={`input-field-${index}`}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label>{t('builder.fields.startDate')}</Label>
                                  <Input
                                    value={edu.startDate}
                                    onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                                    placeholder="2016"
                                    data-testid={`input-eduStartDate-${index}`}
                                  />
                                </div>
                                <div className="space-y-2 sm:col-span-2">
                                  <Label>{t('builder.fields.endDate')}</Label>
                                  <Input
                                    value={edu.endDate}
                                    onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                                    placeholder="2020"
                                    data-testid={`input-eduEndDate-${index}`}
                                  />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                        <Button
                          variant="outline"
                          className="w-full gap-2"
                          onClick={handleAddEducation}
                          data-testid="button-add-education"
                        >
                          <Plus className="w-4 h-4" />
                          {t('builder.actions.add')} {t('builder.sections.education')}
                        </Button>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>

                {/* Skills */}
                <Card>
                  <Collapsible open={openSections.includes('skills')} onOpenChange={() => toggleSection('skills')}>
                    <SectionHeader 
                      icon={FileText} 
                      title={t('builder.sections.skills')} 
                      section="skills"
                      count={cvData.skills.length}
                    />
                    <CollapsibleContent>
                      <CardContent className="pt-0 space-y-4">
                        {cvData.skills.map((skill, index) => (
                          <div key={skill.id} className="flex items-center gap-2">
                            <Input
                              value={skill.name}
                              onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                              placeholder={t('builder.placeholders.skill')}
                              className="flex-1"
                              data-testid={`input-skill-${index}`}
                            />
                            <Select
                              value={skill.level || 'intermediate'}
                              onValueChange={(v) => updateSkill(skill.id, { level: v as Skill['level'] })}
                            >
                              <SelectTrigger className="w-[130px]" data-testid={`select-skill-level-${index}`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="beginner">{t('builder.levels.beginner')}</SelectItem>
                                <SelectItem value="intermediate">{t('builder.levels.intermediate')}</SelectItem>
                                <SelectItem value="advanced">{t('builder.levels.advanced')}</SelectItem>
                                <SelectItem value="expert">{t('builder.levels.expert')}</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeSkill(skill.id)}
                              className="text-destructive hover:text-destructive flex-shrink-0"
                              data-testid={`button-remove-skill-${index}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          className="w-full gap-2"
                          onClick={handleAddSkill}
                          data-testid="button-add-skill"
                        >
                          <Plus className="w-4 h-4" />
                          {t('builder.actions.add')} {t('builder.fields.skill')}
                        </Button>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className={`flex-1 bg-muted/30 ${mobileView === 'edit' ? 'hidden lg:block' : ''}`}>
          <div className="h-full flex flex-col">
            {/* Preview Header */}
            <div className="p-4 border-b border-border bg-background flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">Live Preview</span>
              </div>
              <Badge variant="secondary" className="capitalize">
                {cvData.selectedTemplate}
              </Badge>
            </div>

            {/* Preview Content */}
            <ScrollArea className="flex-1">
              <div className="p-4 sm:p-8 flex justify-center pb-24 lg:pb-8">
                <div className="w-full max-w-3xl">
                  <div id="cv-preview" className="shadow-2xl rounded-lg overflow-hidden">
                    {renderTemplate(false)}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>

      {/* Hidden PDF Export Element */}
      <div className="fixed -left-[9999px] -top-[9999px]" aria-hidden="true">
        <div id="cv-preview-print">
          {renderTemplate(true)}
        </div>
      </div>
    </div>
  );
}
