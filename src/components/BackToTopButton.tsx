import { ArrowUp } from 'lucide-react';
import { Language } from '../data/menuData';

interface BackToTopButtonProps {
  visible: boolean;
  lang: Language;
  onClick: () => void;
}

export function BackToTopButton({
  visible,
  lang,
  onClick,
}: BackToTopButtonProps) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={lang === 'am' ? 'ወደ ላይ ተመለስ' : 'Back to top'}
      className="fixed bottom-5 right-4 z-40 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:bg-[#143326] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:right-6"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
      <span>{lang === 'am' ? 'ወደ ላይ' : 'Top'}</span>
    </button>
  );
}
