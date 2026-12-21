import { useEffect, useRef } from 'react';
import { Language, MenuCategory } from '../data/menuData';

interface CategoryJumpBarProps {
  categories: MenuCategory[];
  activeCategoryId: string;
  lang: Language;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryJumpBar({
  categories,
  activeCategoryId,
  lang,
  onSelectCategory,
}: CategoryJumpBarProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const container = scrollContainerRef.current;
    const activeButton = buttonRefs.current[activeCategoryId];
    if (!container || !activeButton) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();

    const offsetLeft =
      buttonRect.left -
      containerRect.left -
      containerRect.width / 2 +
      buttonRect.width / 2;

    container.scrollBy({
      left: offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  }, [activeCategoryId]);

  return (
    <nav
      aria-label={lang === 'am' ? 'የምናሌ ክፍሎች' : 'Menu categories'}
      className="sticky top-0 z-30 border-b border-neutral-200 bg-[#FAFAFA]/95 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-4xl">
        <div
          ref={scrollContainerRef}
          className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6"
        >
          {categories.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  buttonRefs.current[category.id] = el;
                }}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                  isActive
                    ? 'bg-[#1B4332] text-white'
                    : 'border border-neutral-200 bg-white text-[#1A1A1A] hover:border-neutral-300 hover:bg-neutral-50 active:bg-neutral-100'
                }`}
              >
                {lang === 'am' ? category.titleAm : category.title}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
