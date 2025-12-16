import { useTranslation } from 'react-i18next';
import type { CVData } from '@shared/schema';
import { Mail, Phone, MapPin, Globe, Linkedin, Briefcase, GraduationCap } from 'lucide-react';

interface CreativeTemplateProps {
  data: CVData;
  forPrint?: boolean;
}

export function CreativeTemplate({ data, forPrint = false }: CreativeTemplateProps) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const { personalInfo, experience, education, skills } = data;

  const containerClass = forPrint 
    ? 'w-[210mm] min-h-[297mm] bg-white text-black' 
    : 'w-full bg-white text-black dark:bg-gray-900 dark:text-white';

  const primaryColor = forPrint ? '#8b5cf6' : 'hsl(var(--primary))';
  const secondaryBg = forPrint ? '#f5f3ff' : 'hsl(var(--primary) / 0.1)';

  return (
    <div 
      className={`${containerClass} flex shadow-lg rounded-lg overflow-hidden`}
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Left Column */}
      <div className="w-[40%] p-6 space-y-6 border-r" style={{ borderColor: forPrint ? '#e5e7eb' : undefined }}>
        {/* Profile */}
        <div className="text-center space-y-4">
          <div 
            className="w-28 h-28 mx-auto rounded-full flex items-center justify-center text-3xl font-bold text-white"
            style={{ 
              background: forPrint 
                ? 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)' 
                : 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(340 82% 52%) 100%)'
            }}
          >
            {personalInfo.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'CV'}
          </div>
          <div>
            <h1 className="text-xl font-bold">{personalInfo.fullName || 'Your Name'}</h1>
            <p 
              className="text-sm font-medium"
              style={{ color: primaryColor }}
            >
              {personalInfo.jobTitle || 'Your Title'}
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <h2 
            className="text-xs font-bold uppercase tracking-wider pb-2"
            style={{ color: primaryColor }}
          >
            Contact
          </h2>
          <div className="space-y-2.5 text-sm">
            {personalInfo.email && (
              <div className="flex items-center gap-2">
                <div 
                  className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: secondaryBg }}
                >
                  <Mail className="w-3.5 h-3.5" style={{ color: primaryColor }} />
                </div>
                <span className="break-all text-gray-600 dark:text-gray-400" style={{ color: forPrint ? '#4b5563' : undefined }}>
                  {personalInfo.email}
                </span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2">
                <div 
                  className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: secondaryBg }}
                >
                  <Phone className="w-3.5 h-3.5" style={{ color: primaryColor }} />
                </div>
                <span className="text-gray-600 dark:text-gray-400" style={{ color: forPrint ? '#4b5563' : undefined }}>
                  {personalInfo.phone}
                </span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <div 
                  className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: secondaryBg }}
                >
                  <MapPin className="w-3.5 h-3.5" style={{ color: primaryColor }} />
                </div>
                <span className="text-gray-600 dark:text-gray-400" style={{ color: forPrint ? '#4b5563' : undefined }}>
                  {personalInfo.location}
                </span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-2">
                <div 
                  className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: secondaryBg }}
                >
                  <Globe className="w-3.5 h-3.5" style={{ color: primaryColor }} />
                </div>
                <span className="break-all text-gray-600 dark:text-gray-400" style={{ color: forPrint ? '#4b5563' : undefined }}>
                  {personalInfo.website}
                </span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-2">
                <div 
                  className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: secondaryBg }}
                >
                  <Linkedin className="w-3.5 h-3.5" style={{ color: primaryColor }} />
                </div>
                <span className="break-all text-gray-600 dark:text-gray-400" style={{ color: forPrint ? '#4b5563' : undefined }}>
                  {personalInfo.linkedin}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Skills as Badges */}
        {skills.length > 0 && (
          <div className="space-y-3">
            <h2 
              className="text-xs font-bold uppercase tracking-wider pb-2"
              style={{ color: primaryColor }}
            >
              {t('builder.sections.skills')}
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span 
                  key={skill.id}
                  className="px-2.5 py-1 text-xs rounded-full font-medium"
                  style={{ 
                    backgroundColor: secondaryBg,
                    color: primaryColor
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="space-y-3">
            <h2 
              className="text-xs font-bold uppercase tracking-wider pb-2"
              style={{ color: primaryColor }}
            >
              {t('builder.sections.education')}
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="flex gap-3">
                  <div 
                    className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: secondaryBg }}
                  >
                    <GraduationCap className="w-3.5 h-3.5" style={{ color: primaryColor }} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-semibold text-sm">{edu.degree}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400" style={{ color: forPrint ? '#4b5563' : undefined }}>
                      {edu.field}
                    </p>
                    <p className="text-xs text-gray-500" style={{ color: forPrint ? '#6b7280' : undefined }}>
                      {edu.institution}
                    </p>
                    <p className="text-xs text-gray-400" style={{ color: forPrint ? '#9ca3af' : undefined }}>
                      {edu.startDate} - {edu.endDate || t('common.present')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Column */}
      <div className="flex-1 p-6 space-y-6">
        {/* Summary */}
        {personalInfo.summary && (
          <div className="space-y-3">
            <h2 
              className="text-xs font-bold uppercase tracking-wider pb-2"
              style={{ color: primaryColor }}
            >
              {t('builder.sections.summary')}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed" style={{ color: forPrint ? '#4b5563' : undefined }}>
              {personalInfo.summary}
            </p>
          </div>
        )}

        {/* Experience Timeline */}
        {experience.length > 0 && (
          <div className="space-y-4">
            <h2 
              className="text-xs font-bold uppercase tracking-wider pb-2"
              style={{ color: primaryColor }}
            >
              {t('builder.sections.experience')}
            </h2>
            <div className="relative">
              {/* Timeline Line */}
              <div 
                className="absolute left-3 top-4 bottom-4 w-0.5"
                style={{ backgroundColor: secondaryBg }}
              />
              
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={exp.id} className="flex gap-4 relative">
                    {/* Timeline Dot */}
                    <div 
                      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <Briefcase className="w-3.5 h-3.5 text-white" />
                    </div>
                    
                    <div className="flex-1 space-y-2 pb-2">
                      <div>
                        <h3 className="font-semibold">{exp.position}</h3>
                        <p 
                          className="text-sm font-medium"
                          style={{ color: primaryColor }}
                        >
                          {exp.company}
                        </p>
                        <p className="text-xs text-gray-500" style={{ color: forPrint ? '#6b7280' : undefined }}>
                          {exp.startDate} - {exp.current ? t('common.present') : exp.endDate}
                        </p>
                      </div>
                      {exp.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed" style={{ color: forPrint ? '#4b5563' : undefined }}>
                          {exp.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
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
