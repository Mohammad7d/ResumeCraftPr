import { useTranslation } from 'react-i18next';
import { FileText, Heart } from 'lucide-react';
import { Link } from 'wouter';

export function Footer() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <footer 
      className="bg-card border-t border-border py-8"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/">
            <div className="flex items-center gap-2 hover-elevate rounded-md px-2 py-1 cursor-pointer">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold">{t('nav.logo')}</span>
            </div>
          </Link>

          <p className="text-sm text-muted-foreground text-center">
            {t('footer.tagline')}
          </p>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>{t('footer.copyright')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
