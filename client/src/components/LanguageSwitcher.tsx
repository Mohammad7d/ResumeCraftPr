import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Globe, Check } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon"
          data-testid="button-language-switcher"
        >
          <Globe className="w-5 h-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem 
          onClick={() => changeLanguage('en')}
          className={i18n.language === 'en' ? 'bg-secondary' : ''}
          data-testid="button-lang-en"
        >
          {i18n.language === 'en' && <Check className="w-4 h-4 mr-2" />}
          <span className={i18n.language !== 'en' ? 'ml-6' : ''}>EN</span>
          <span className="ml-2 text-muted-foreground">{t('language.en')}</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => changeLanguage('ar')}
          className={i18n.language === 'ar' ? 'bg-secondary' : ''}
          data-testid="button-lang-ar"
        >
          {i18n.language === 'ar' && <Check className="w-4 h-4 mr-2" />}
          <span className={i18n.language !== 'ar' ? 'ml-6' : ''}>AR</span>
          <span className="ml-2 text-muted-foreground">{t('language.ar')}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
