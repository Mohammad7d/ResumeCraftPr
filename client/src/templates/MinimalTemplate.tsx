import { useTranslation } from 'react-i18next';
import type { CVData } from '@shared/schema';
import { Mail, Phone, MapPin, Globe, Linkedin } from 'lucide-react';

interface MinimalTemplateProps {
  data: CVData;
  forPrint?: boolean;
}

export function MinimalTemplate({ data, forPrint = false }: MinimalTemplateProps) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const { personalInfo, experience, education, skills } = data;

  const containerClass = forPrint 
    ? 'w-[210mm] min-h-[297mm] bg-white text-black' 
    : 'w-full bg-white text-black dark:bg-gray-900 dark:text-white';

  return (
    <div 
      className={`${containerClass} p-8 shadow-lg rounded-lg`}
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 pb-6 border-b" style={{ borderColor: forPrint ? '#e5e7eb' : undefined }}>
          <h1 className="text-3xl font-bold tracking-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400" style={{ color: forPrint ? '#4b5563' : undefined }}>
            {personalInfo.jobTitle || 'Your Professional Title'}
          </p>
          
          {/* Contact Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500" style={{ color: forPrint ? '#6b7280' : undefined }}>
            {personalInfo.email && (
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="w-4 h-4" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                <span>{personalInfo.website}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-1.5">
                <Linkedin className="w-4 h-4" />
                <span>{personalInfo.linkedin}</span>
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        {personalInfo.summary && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500" style={{ color: forPrint ? '#6b7280' : undefined }}>
              {t('builder.sections.summary')}
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed" style={{ color: forPrint ? '#374151' : undefined }}>
              {personalInfo.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 border-b pb-2" style={{ color: forPrint ? '#6b7280' : undefined, borderColor: forPrint ? '#e5e7eb' : undefined }}>
              {t('builder.sections.experience')}
            </h2>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <div>
                      <h3 className="font-semibold text-lg">{exp.position}</h3>
                      <p className="text-gray-600 dark:text-gray-400" style={{ color: forPrint ? '#4b5563' : undefined }}>
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-sm text-gray-500" style={{ color: forPrint ? '#6b7280' : undefined }}>
                      {exp.startDate} — {exp.current ? t('common.present') : exp.endDate}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed" style={{ color: forPrint ? '#4b5563' : undefined }}>
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 border-b pb-2" style={{ color: forPrint ? '#6b7280' : undefined, borderColor: forPrint ? '#e5e7eb' : undefined }}>
              {t('builder.sections.education')}
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="flex flex-wrap justify-between items-baseline gap-2">
                  <div>
                    <h3 className="font-semibold">{edu.degree} in {edu.field}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm" style={{ color: forPrint ? '#4b5563' : undefined }}>
                      {edu.institution}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500" style={{ color: forPrint ? '#6b7280' : undefined }}>
                    {edu.startDate} — {edu.endDate || t('common.present')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 border-b pb-2" style={{ color: forPrint ? '#6b7280' : undefined, borderColor: forPrint ? '#e5e7eb' : undefined }}>
              {t('builder.sections.skills')}
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span 
                  key={skill.id}
                  className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded"
                  style={{ backgroundColor: forPrint ? '#f3f4f6' : undefined, color: forPrint ? '#374151' : undefined }}
                >
                  {skill.name}
                  {skill.level && (
                    <span className="text-gray-400 ml-1" style={{ color: forPrint ? '#9ca3af' : undefined }}>
                      • {t(`builder.levels.${skill.level}`)}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!personalInfo.summary && experience.length === 0 && education.length === 0 && skills.length === 0 && (
          <div className="flex items-center justify-center text-center py-16">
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
