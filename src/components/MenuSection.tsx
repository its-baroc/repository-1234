import { Language, MenuCategory } from '../data/menuData';
import { CategoryIllustration, TiletDivider } from './CategoryIllustration';
import { DishPhotoBanner } from './DishPhotoBanner';

interface CategoryMedia {
  src: string;
  alt: string;
  caption: string;
  captionAm: string;
}

const CATEGORY_MEDIA: Record<string, CategoryMedia> = {
  breakfast: {
    src: '/assets/aistudio/breakfast_5027ad04.jpg',
    alt: 'Golden Ethiopian Fetira flatbread served with pure honey',
    caption: 'Breakfast & Classics · Fetira, Chechebsa & Fresh Eggs',
    captionAm: 'ቁርስና ክላሲክ ምግቦች · ፈጢራ፣ ጨጨብሳና እንቁላል',
  },
  burgers: {
    src: '/assets/aistudio/Gemini_Generated_Image_859ac477655153ca_71d5c190.jpeg',
    alt: 'Freshly grilled burger cut in halves with golden fries',
    caption: 'Burgers · Freshly grilled with fries',
    captionAm: 'በርገር · በትኩሱ የተጠበሰ',
  },
  juices: {
    src: '/src/assets/images/drinks_fresh_juices_1797592759278.jpg',
    alt: 'Freshly squeezed mango, papaya, and layered avocado juices',
    caption: 'Fresh Juices · Mango, Papaya & Avocado',
    captionAm: 'ትኩስ ጁስ · ማንጎ፣ ፓፓያና አቮካዶ',
  },
  sandwiches: {
    src: '/src/assets/images/dish_club_sandwich_1797592757854.jpg',
    alt: 'Toasted triple-decker club sandwich served with french fries',
    caption: 'Club Sandwich & Sandwiches',
    captionAm: 'ክለብ ሳንድዊችና ቺፕስ',
  },
  pizza: {
    src: '/assets/aistudio/pizza_0161f842.jpg',
    alt: 'Freshly baked sliced pizza with vegetables and cheese',
    caption: 'House Pizza · Baked fresh to order',
    captionAm: 'ፒዛ · በትኩሱ የተጋገረ',
  },
  'baroc-special-foods': {
    src: '/src/assets/images/dish_shekla_kitfo_1797590359361.jpg',
    alt: 'Sizzling Shekla Tibs in a clay pot next to Kitfo with ayib cheese and gomen on injera',
    caption: 'Baroc Special Foods · Traditional Shekla Tibs & Kitfo',
    captionAm: 'የባሮክ ልዩ ምግቦች · ሸክላ ጥብስና ክትፎ',
  },
  'fasting-dishes': {
    src: '/src/assets/images/dish_beyaynetu_fasting_1797590358388.jpg',
    alt: 'Traditional Ethiopian Beyaynet fasting combo platter on fresh injera',
    caption: 'Fasting Dishes · Beyaynet (Fasting Combo) & Stews',
    captionAm: 'የጾም ምግቦች · በያይነትና የጾም ወጦች',
  },
  'hot-beverages': {
    src: '/src/assets/images/drinks_ethiopian_coffee_1797592758654.jpg',
    alt: 'Traditional Ethiopian clay jebena pouring coffee into finjal cups',
    caption: 'Traditional Jebena Buna & Hot Drinks',
    captionAm: 'የጀበና ቡናና ትኩስ መጠጦች',
  },
  beer: {
    src: '/src/assets/images/drinks_ethiopian_beer_1797592759868.jpg',
    alt: 'Chilled beer bottles and cold foaming glass on wooden bar table',
    caption: 'Chilled Beer Selection',
    captionAm: 'ቀዝቃዛ ቢራዎች',
  },
  wine: {
    src: '/assets/aistudio/wine_b82bcf3d.jpg',
    alt: 'Red wine bottle with wine glass, dark grapes, and corkscrew',
    caption: 'Wine Selection',
    captionAm: 'የወይን ምርጫዎች',
  },
  whisky: {
    src: '/assets/aistudio/whiskyyyyy_b3356ced.jpg',
    alt: 'Amber whisky pouring into a glass on rustic wood',
    caption: 'Whisky & Lounge Spirits',
    captionAm: 'ውስኪና ሌሎች መጠጦች',
  },
};

interface MenuSectionProps {
  category: MenuCategory;
  lang: Language;
  isSearching?: boolean;
  sectionRef: (el: HTMLElement | null) => void;
}

export function MenuSection({
  category,
  lang,
  isSearching = false,
  sectionRef,
}: MenuSectionProps) {
  const media = !isSearching ? CATEGORY_MEDIA[category.id] : undefined;
  const title = lang === 'am' ? category.titleAm : category.title;
  const currencyLabel = lang === 'am' ? 'ብር' : 'Birr';
  const countLabel =
    lang === 'am'
      ? `${category.items.length} ዓይነቶች`
      : `${category.items.length} ${
          category.items.length === 1 ? 'item' : 'items'
        }`;

  return (
    <section
      id={category.id}
      ref={sectionRef}
      aria-labelledby={`heading-${category.id}`}
      className="scroll-mt-[74px] pt-8 first:pt-4"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DEC9] bg-[#F4F1EA]">
            <CategoryIllustration categoryId={category.id} className="h-8 w-8" />
          </div>
          <div>
            <h2
              id={`heading-${category.id}`}
              className="font-display text-xl font-bold tracking-tight text-[#1A1A1A] sm:text-2xl"
            >
              {title}
            </h2>
          </div>
        </div>
        <span className="shrink-0 text-sm text-[#525252] tabular-nums">
          {countLabel}
        </span>
      </div>

      <TiletDivider className="mb-4 h-3 w-full" />

      {media && (
        <DishPhotoBanner
          src={media.src}
          alt={media.alt}
          caption={lang === 'am' ? media.captionAm : media.caption}
          categoryId={category.id}
        />
      )}

      <ul className="grid grid-cols-1 rounded-2xl border border-neutral-200/80 bg-white px-4 md:grid-cols-2 md:gap-x-10 md:px-6">
        {category.items.map((item) => (
          <li
            key={item.id}
            className="border-b border-neutral-200/75 py-4 last:border-b-0 md:last:border-b"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold leading-snug text-[#1A1A1A]">
                  {lang === 'am' ? item.nameAm : item.name}
                </h3>
                {item.tags && item.tags.length > 0 && (
                  <p className="mt-1 text-xs font-medium tracking-wide text-[#1B4332]">
                    {item.tags
                      .map((tag) => (lang === 'am' ? tag.am : tag.en))
                      .join(' · ')}
                  </p>
                )}
              </div>

              <div className="shrink-0 text-right">
                <span className="font-display text-base font-bold text-[#1A1A1A] tabular-nums">
                  {item.price}
                </span>
                <span className="ml-1 text-xs font-medium text-[#525252]">
                  {currencyLabel}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
