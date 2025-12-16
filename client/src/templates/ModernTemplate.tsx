import { useTranslation } from 'react-i18next';
import type { CVData } from '@shared/schema';
import { Mail, Phone, MapPin, Globe, Linkedin, Calendar } from 'lucide-react';

interface ModernTemplateProps {
  data: CVData;
  forPrint?: boolean;
}

export function ModernTemplate({ data, forPrint = false }: ModernTemplateProps) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const { personalInfo, experience, education, skills } = data;

  const containerClass = forPrint 
    ? 'w-[210mm] min-h-[297mm] bg-white text-black' 
    : 'w-full bg-white text-black dark:bg-gray-900 dark:text-white';

  return (
    <div 
      className={`${containerClass} flex shadow-lg rounded-lg overflow-hidden`}
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Left Sidebar */}
      <div 
        className="w-[35%] p-6 space-y-6"
        style={{ 
          backgroundColor: forPrint ? '#1e293b' : undefined,
          color: forPrint ? 'white' : undefined 
        }}
      >
        <div className={forPrint ? '' : 'bg-slate-800 text-white -m-6 p-6 space-y-6'}>
          {/* Profile Section */}
          <div className="text-center space-y-3">
            <div 
              className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-3xl font-bold"
              style={{ backgroundColor: forPrint ? '#3b82f6' : undefined }}
            >
              <div className={forPrint ? '' : 'w-24 h-24 bg-primary rounded-full flex items-center justify-center text-3xl font-bold text-primary-foreground'}>
                {personalInfo.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'CV'}
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold">{personalInfo.fullName || 'Your Name'}</h1>
              <p className="text-sm opacity-80">{personalInfo.jobTitle || 'Your Title'}</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider border-b border-white/20 pb-2">
              Contact
            </h2>
            <div className="space-y-2 text-sm">
              {personalInfo.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 opacity-70 flex-shrink-0" />
                  <span className="break-all">{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 opacity-70 flex-shrink-0" />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 opacity-70 flex-shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
              )}
              {personalInfo.website && (
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 opacity-70 flex-shrink-0" />
                  <span className="break-all">{personalInfo.website}</span>
                </div>
              )}
              {personalInfo.linkedin && (
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 opacity-70 flex-shrink-0" />
                  <span className="break-all">{personalInfo.linkedin}</span>
                </div>
              )}
            </div>
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider border-b border-white/20 pb-2">
                {t('builder.sections.skills')}
              </h2>
              <div className="space-y-2">
                {skills.map((skill) => (
                  <div key={skill.id} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{skill.name}</span>
                      {skill.level && (
                        <span className="text-xs opacity-70 capitalize">{t(`builder.levels.${skill.level}`)}</span>
                      )}
                    </div>
                    {skill.level && (
                      <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full"
                          style={{ 
                            width: skill.level === 'expert' ? '100%' : 
                                   skill.level === 'advanced' ? '75%' : 
                                   skill.level === 'intermediate' ? '50%' : '25%',
                            backgroundColor: forPrint ? '#3b82f6' : 'hsl(var(--primary))'
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education in Sidebar */}
          {education.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider border-b border-white/20 pb-2">
                {t('builder.sections.education')}
              </h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="space-y-1 text-sm">
                    <p className="font-medium">{edu.degree}</p>
                    <p className="opacity-80">{edu.field}</p>
                    <p className="text-xs opacity-70">{edu.institution}</p>
                    <p className="text-xs opacity-60">
                      {edu.startDate} - {edu.endDate || t('common.present')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 p-6 space-y-6">
        {/* Summary */}
        {personalInfo.summary && (
          <div className="space-y-3">
            <h2 
              className="text-lg font-semibold uppercase tracking-wider border-b-2 pb-2"
              style={{ borderColor: forPrint ? '#3b82f6' : 'hsl(var(--primary))' }}
            >
              {t('builder.sections.summary')}
            </h2>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300" style={{ color: forPrint ? '#4b5563' : undefined }}>
              {personalInfo.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="space-y-4">
            <h2 
              className="text-lg font-semibold uppercase tracking-wider border-b-2 pb-2"
              style={{ borderColor: forPrint ? '#3b82f6' : 'hsl(var(--primary))' }}
            >
              {t('builder.sections.experience')}
            </h2>
            <div className="space-y-5">
              {experience.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <h3 className="font-semibold">{exp.position}</h3>
                      <p className="text-sm" style={{ color: forPrint ? '#3b82f6' : 'hsl(var(--primary))' }}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500" style={{ color: forPrint ? '#6b7280' : undefined }}>
                      <Calendar className="w-3 h-3" />
                      <span>
                        {exp.startDate} - {exp.current ? t('common.present') : exp.endDate}
                      </span>
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed" style={{ color: forPrint ? '#4b5563' : undefined }}>
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!personalInfo.summary && experience.length === 0 && education.length === 0 && skills.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-center py-12">
            <div className="space-y-2 text-gray-400">
              <p className="text-lg font-medium">Start building your resume</p>
              <p className="text-sm">Fill in your details on the left panel</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
