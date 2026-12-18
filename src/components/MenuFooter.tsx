import { HotelInfo, Language } from '../data/menuData';
import { TiletDivider } from './CategoryIllustration';

interface MenuFooterProps {
  info: HotelInfo;
  lang: Language;
}

export function MenuFooter({ info, lang }: MenuFooterProps) {
  const isAm = lang === 'am';

  return (
    <footer className="mt-12 border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div>
          <p className="font-display text-lg font-bold text-[#1A1A1A]">
            {isAm ? info.nameAm : info.name}
          </p>
          <p className="text-xs text-[#525252]">
            {isAm ? info.taglineAm : info.tagline}
          </p>
        </div>

        <TiletDivider className="my-5 h-3 w-full" />

        <p className="text-sm font-medium text-[#1A1A1A]">
          {isAm ? info.allergyNoteAm : info.allergyNote}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 border-t border-neutral-200/80 pt-5 text-sm text-[#525252] sm:grid-cols-2">
          <div className="space-y-2">
            <div>
              <span className="font-semibold text-[#1A1A1A]">
                {isAm ? 'የሥራ ሰዓት፦ ' : 'Hours: '}
              </span>
              <span>{isAm ? info.openingHoursAm : info.openingHours}</span>
            </div>
            <div>
              <span className="font-semibold text-[#1A1A1A]">
                {isAm ? 'ዋይ-ፋይ፦ ' : 'Wi-Fi: '}
              </span>
              <span>{isAm ? info.wifiNameAm : info.wifiName}</span>
            </div>
            <div>
              <span className="font-semibold text-[#1A1A1A]">
                {isAm ? 'ኢሜይል፦ ' : 'Email: '}
              </span>
              <a
                href={`mailto:${info.email}`}
                className="inline-flex min-h-[44px] items-center text-[#1B4332] underline decoration-[#1B4332]/40 underline-offset-4 hover:decoration-[#1B4332]"
              >
                {info.email}
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <span className="block font-semibold text-[#1A1A1A]">
                {isAm ? 'ስልክና ቦታ ማስያዝ' : 'Phone & Reservations'}
              </span>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {info.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="inline-flex min-h-[44px] items-center font-medium text-[#1B4332] tabular-nums underline decoration-[#1B4332]/40 underline-offset-4 hover:decoration-[#1B4332]"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs text-[#525252]">
              {info.socials.map((social, idx) => (
                <span key={social.label}>
                  {idx > 0 && (
                    <span className="mr-2" aria-hidden="true">
                      ·
                    </span>
                  )}
                  {social.label}: {social.value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
