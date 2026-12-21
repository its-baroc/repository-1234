import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Languages, Search, X } from 'lucide-react';
import { hotelInfo, Language, menuData } from './data/menuData';
import { CategoryJumpBar } from './components/CategoryJumpBar';
import { MenuSection } from './components/MenuSection';
import { MenuFooter } from './components/MenuFooter';
import { BackToTopButton } from './components/BackToTopButton';
import { CategoryIllustration } from './components/CategoryIllustration';

interface HighlightCard {
  categoryId: string;
  label: string;
  labelAm: string;
  subtitle: string;
  subtitleAm: string;
  imageSrc: string;
  imageAlt: string;
}

const BASE_URL = import.meta.env.BASE_URL;

const VISUAL_HIGHLIGHTS: HighlightCard[] = [
  {
    categoryId: 'baroc-special-foods',
    label: 'Baroc Specials',
    labelAm: 'የባሮክ ልዩ ምግቦች',
    subtitle: 'Shekla Tibs & Kitfo',
    subtitleAm: 'ሸክላ ጥብስና ክትፎ',
    imageSrc: `${BASE_URL}assets/optimized/thumb-shekla.webp`,
    imageAlt: 'Sizzling Ethiopian Shekla Tibs in a traditional clay pot',
  },
  {
    categoryId: 'fasting-dishes',
    label: 'Fasting Dishes',
    labelAm: 'የጾም ምግቦች',
    subtitle: 'Beyaynet & Shiro',
    subtitleAm: 'በያይነትና ሽሮ',
    imageSrc: `${BASE_URL}assets/optimized/thumb-beyaynetu.webp`,
    imageAlt: 'Traditional Ethiopian Beyaynet fasting combo platter on injera',
  },
  {
    categoryId: 'breakfast',
    label: 'Breakfast',
    labelAm: 'ቁርስ',
    subtitle: 'Fetira & Chechebsa',
    subtitleAm: 'ፈጢራና ጨጨብሳ',
    imageSrc: `${BASE_URL}assets/optimized/thumb-breakfast.webp`,
    imageAlt: 'Golden Ethiopian Fetira flatbread with pure honey',
  },
  {
    categoryId: 'hot-beverages',
    label: 'Jebena Coffee',
    labelAm: 'ጀበና ቡና',
    subtitle: 'Coffee & Tea',
    subtitleAm: 'ቡናና ሻይ',
    imageSrc: `${BASE_URL}assets/optimized/thumb-coffee.webp`,
    imageAlt: 'Traditional Ethiopian clay jebena pouring coffee into finjal cups',
  },
  {
    categoryId: 'burgers',
    label: 'Burgers',
    labelAm: 'በርገር',
    subtitle: 'Grilled & Fries',
    subtitleAm: 'በትኩሱ የተጠበሰ',
    imageSrc: `${BASE_URL}assets/optimized/thumb-burgers.webp`,
    imageAlt: 'Freshly grilled burger with melted cheese and fries',
  },
  {
    categoryId: 'pizza',
    label: 'Pizza',
    labelAm: 'ፒዛ',
    subtitle: 'Oven Baked',
    subtitleAm: 'በትኩሱ የተጋገረ',
    imageSrc: `${BASE_URL}assets/optimized/thumb-pizza.webp`,
    imageAlt: 'Overhead freshly baked sliced pizza with melted mozzarella and vegetables on dark slate',
  },
  {
    categoryId: 'sandwiches',
    label: 'Club Sandwich',
    labelAm: 'ክለብ ሳንድዊች',
    subtitle: 'Toasted & Fries',
    subtitleAm: 'ሳንድዊችና ቺፕስ',
    imageSrc: `${BASE_URL}assets/optimized/thumb-sandwiches.webp`,
    imageAlt: 'Triple-decker toasted club sandwich with french fries',
  },
];

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState(menuData[0].id);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [highlightErrors, setHighlightErrors] = useState<Record<string, boolean>>({});

  const searchInputRef = useRef<HTMLInputElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const isManualScrollRef = useRef(false);
  const manualScrollTimeoutRef = useRef<number | null>(null);

  const isAm = lang === 'am';
  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Search works across both English and Amharic names/categories simultaneously
  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return menuData;

    return menuData
      .map((category) => {
        const categoryMatches =
          category.title.toLowerCase().includes(normalizedQuery) ||
          category.titleAm.toLowerCase().includes(normalizedQuery);
        if (categoryMatches) return category;

        const matchingItems = category.items.filter((item) => {
          const nameEnMatch = item.name.toLowerCase().includes(normalizedQuery);
          const nameAmMatch = item.nameAm
            .toLowerCase()
            .includes(normalizedQuery);
          return nameEnMatch || nameAmMatch;
        });

        return {
          ...category,
          items: matchingItems,
        };
      })
      .filter((category) => category.items.length > 0);
  }, [normalizedQuery]);

  const totalMatchingItems = useMemo(
    () =>
      filteredCategories.reduce(
        (sum, category) => sum + category.items.length,
        0,
      ),
    [filteredCategories],
  );

  // Track scroll position for back-to-top visibility and active category highlight
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 320);

      if (isManualScrollRef.current) return;

      const offset = 110;
      let currentId = filteredCategories[0]?.id ?? menuData[0].id;

      for (const category of filteredCategories) {
        const el = sectionRefs.current[category.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          currentId = category.id;
        } else {
          break;
        }
      }

      setActiveCategoryId((prev) => (prev === currentId ? prev : currentId));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filteredCategories]);

  // Keep active category valid when filtering
  useEffect(() => {
    if (
      filteredCategories.length > 0 &&
      !filteredCategories.some((c) => c.id === activeCategoryId)
    ) {
      setActiveCategoryId(filteredCategories[0].id);
    }
  }, [filteredCategories, activeCategoryId]);

  const scrollToSection = useCallback((categoryId: string) => {
    const el = sectionRefs.current[categoryId];
    if (!el) return;

    isManualScrollRef.current = true;
    if (manualScrollTimeoutRef.current !== null) {
      window.clearTimeout(manualScrollTimeoutRef.current);
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    manualScrollTimeoutRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
    }, 700);
  }, []);

  const handleSelectCategory = useCallback(
    (categoryId: string) => {
      setActiveCategoryId(categoryId);

      // If a search filter hid the tapped category, clear search first so jump never fails
      const isVisibleInFiltered = filteredCategories.some(
        (c) => c.id === categoryId,
      );

      if (!isVisibleInFiltered && normalizedQuery) {
        setSearchQuery('');
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            scrollToSection(categoryId);
          });
        });
      } else {
        scrollToSection(categoryId);
      }
    },
    [filteredCategories, normalizedQuery, scrollToSection],
  );

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  }, []);

  const handleBackToTop = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const handleToggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'am' : 'en'));
  }, []);

  return (
    <div
      lang={lang}
      className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A]"
    >
      {/* Compact Editorial Photo Hero & Language Switcher */}
      <header className="bg-white">
        <div className="mx-auto max-w-4xl px-4 pb-4 pt-3 sm:px-6 sm:pt-4">
          {/* Editorial Hero Card */}
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-[#1B4332]">
            <div className="relative h-44 w-full sm:h-52">
              {!heroImgError ? (
                <img
                  src={`${BASE_URL}assets/optimized/hero.webp`}
                  alt="Traditional Ethiopian dining table with clay jebena, injera platter, and sizzling tibs"
                  fetchPriority="high"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#1B4332] via-[#153628] to-[#0E241A]" />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20"
              />

              {/* Top-right Language Switch Button */}
              <div className="absolute right-3 top-3 sm:right-4 sm:top-4">
                <button
                  type="button"
                  onClick={handleToggleLanguage}
                  aria-label={
                    isAm ? 'Switch menu to English' : 'ምናሌውን ወደ አማርኛ ቀይር'
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-[#1A1A1A] shadow-md transition-colors hover:bg-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Languages className="h-4 w-4 text-[#1B4332]" aria-hidden="true" />
                  <span>{isAm ? 'English' : 'አማርኛ'}</span>
                </button>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {isAm ? hotelInfo.nameAm : hotelInfo.name}
                  </h1>
                  <p className="text-xs font-medium text-white/90 sm:text-sm">
                    {isAm ? hotelInfo.taglineAm : hotelInfo.tagline}
                  </p>
                </div>

                <p className="hidden text-right text-xs font-medium text-white/85 sm:block">
                  {isAm ? hotelInfo.currencyNoteAm : hotelInfo.currencyNote}
                </p>
              </div>
            </div>
          </div>

          {/* Simple Live Search Bar */}
          <div className="mt-3.5">
            <label htmlFor="menu-search" className="sr-only">
              {isAm ? 'ምግብ ወይም መጠጥ ይፈልጉ' : 'Search menu'}
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#525252]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="menu-search"
                type="text"
                inputMode="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAm ? 'ምግብ ወይም መጠጥ ይፈልጉ...' : 'Search menu...'}
                autoComplete="off"
                className="min-h-[44px] w-full rounded-xl border border-neutral-200 bg-[#FAFAFA] py-2.5 pl-10 pr-12 text-base text-[#1A1A1A] placeholder:text-[#525252]/80 focus:border-[#1B4332] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label={isAm ? 'ፍለጋውን አጽዳ' : 'Clear search'}
                  className="absolute right-0.5 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#525252] hover:text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-[#1B4332]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {normalizedQuery && (
              <p className="mt-2 text-xs text-[#525252]" aria-live="polite">
                {totalMatchingItems === 0
                  ? isAm
                    ? `"${searchQuery.trim()}" የሚል ምግብ ወይም መጠጥ አልተገኘም`
                    : `No dishes or drinks found for "${searchQuery.trim()}"`
                  : isAm
                    ? totalMatchingItems === 1
                      ? `ከ"${searchQuery.trim()}" ጋር የሚዛመድ 1 ዓይነት ተገኝቷል`
                      : `ከ"${searchQuery.trim()}" ጋር የሚዛመዱ ${totalMatchingItems} ዓይነቶች ተገኝተዋል`
                    : `Showing ${totalMatchingItems} ${
                        totalMatchingItems === 1 ? 'item' : 'items'
                      } matching "${searchQuery.trim()}"`}
              </p>
            )}
          </div>

          {/* Visual Highlights Strip — tap any dish photo to jump to its section */}
          {!normalizedQuery && (
            <div className="mt-3.5">
              <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6">
                {VISUAL_HIGHLIGHTS.map((item) => {
                  const hasErr = highlightErrors[item.categoryId];
                  return (
                    <button
                      key={item.categoryId}
                      type="button"
                      onClick={() => handleSelectCategory(item.categoryId)}
                      className="group relative min-h-[44px] w-36 shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-[#F4F1EA] text-left transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:w-40"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        {!hasErr ? (
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setHighlightErrors((prev) => ({
                                ...prev,
                                [item.categoryId]: true,
                              }))
                            }
                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#F4F1EA]">
                            <CategoryIllustration
                              categoryId={item.categoryId}
                              className="h-9 w-9"
                            />
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-2.5">
                          <span className="block font-display text-xs font-bold leading-tight text-white">
                            {isAm ? item.labelAm : item.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-white/80">
                            {isAm ? item.subtitleAm : item.subtitle}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Sticky Category Jump Bar */}
      <CategoryJumpBar
        categories={menuData}
        activeCategoryId={activeCategoryId}
        lang={lang}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main Menu Content */}
      <main className="mx-auto max-w-4xl px-4 pb-8 pt-2 sm:px-6">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => (
            <MenuSection
              key={category.id}
              category={category}
              lang={lang}
              isSearching={Boolean(normalizedQuery)}
              sectionRef={(el) => {
                sectionRefs.current[category.id] = el;
              }}
            />
          ))
        ) : (
          <div className="my-12 rounded-2xl border border-neutral-200 bg-white px-6 py-10 text-center">
            <p className="font-display text-lg font-semibold text-[#1A1A1A]">
              {isAm ? 'ተዛማጅ ምግብ ወይም መጠጥ አልተገኘም' : 'No matching menu items'}
            </p>
            <p className="mt-1.5 text-sm text-[#525252]">
              {isAm
                ? 'ሌላ የምግብ ወይም የመጠጥ ስም ይፈልጉ፣ ወይም ሙሉውን ዝርዝር ለማየት ፍለጋውን ያጽዱ።'
                : 'Try searching for another dish or drink, or clear the search to view the full menu.'}
            </p>
            <button
              type="button"
              onClick={handleClearSearch}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              {isAm ? 'ፍለጋውን አጽዳ' : 'Clear search'}
            </button>
          </div>
        )}
      </main>

      <MenuFooter info={hotelInfo} lang={lang} />

      <BackToTopButton
        visible={showBackToTop}
        lang={lang}
        onClick={handleBackToTop}
      />
    </div>
  );
}
