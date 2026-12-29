'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import Image from 'next/image';
import { Button } from '@/components/ui/buttons';
import SectionBlock from '@/components/ui/section';
import { partnerFilters as filters } from '@/lib/partner-groups';

const desktop = '(min-width: 64rem)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(desktop);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

export default function Partners() {
  const [active, setActive] = useState(filters[0]);
  const [pages, setPages] = useState(1);
  const section = useRef<HTMLDivElement>(null);
  const pageSize = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktop).matches ? 8 : 6,
    () => 6,
  );
  const visible = active.items.slice(0, pages * pageSize);
  const remaining = active.items.length - visible.length;
  const Arrow = remaining ? ArrowDownIcon : ArrowUpIcon;

  function toggleMore() {
    if (remaining) {
      setPages(current => current + 1);
    } else {
      setPages(1);
      section.current?.scrollIntoView({ block: 'start' });
      section.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
    }
  }

  return (
    <SectionBlock id="partners" aria-labelledby="partners-title">
      <div ref={section} className="flex w-full scroll-mt-24 flex-col gap-6 lg:gap-9">
        <div>
          <h2 id="partners-title" className="typo-h2">Наши партнёры</h2>
          <p className="mt-4 border-l-6 border-primary pl-3 text-lg leading-snug lg:border-l-10 lg:pl-5 lg:text-2xl">
            Крупнейшие предприятия, с которыми мы работали и продолжаем работать.
          </p>
        </div>

        <div role="group" aria-label="Фильтр по отраслям" className="flex flex-wrap gap-2">
          {filters.map(filter => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active === filter}
              onClick={() => {
                setActive(filter);
                setPages(1);
              }}
              className="min-h-11 cursor-pointer border-3 border-base-black px-2 text-sm font-black uppercase hover:bg-primary aria-pressed:bg-base-black aria-pressed:text-primary aria-pressed:hover:bg-base-black lg:px-3 lg:text-base"
            >
              {filter.id === 'industry' ? 'Другие отрасли' : filter.name} {filter.items.length}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-2 gap-3 pr-1 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {visible.map(partner => (
            <li
              key={partner.id}
              className={clsx(
                'flex aspect-[1.4] items-center justify-center border-3 shadow-[3px_3px_0_black] lg:base-frame lg:aspect-[1.7]',
                partner.darkBackground ? 'bg-[#202933]' : 'bg-base-white',
              )}
            >
              <div className={partner.compact ? 'relative h-[64%] w-[74%]' : 'relative h-[80%] w-[84%]'}>
                {partner.yellowLogo ? (
                  <span
                    role="img"
                    aria-label={partner.name}
                    className="block size-full bg-primary mask-contain mask-center mask-no-repeat"
                    style={{ maskImage: `url(/partners/${partner.logo})` }}
                  />
                ) : (
                  <Image
                    src={`/partners/${partner.logo}`}
                    alt={partner.name}
                    fill
                    sizes="(min-width: 1440px) 270px, (min-width: 1024px) 20vw, (min-width: 768px) 28vw, 42vw"
                    className="object-contain"
                  />
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-3">
          {active.items.length > pageSize && (
            <Button type="button" onClick={toggleMore} className="w-full justify-center gap-3 sm:w-auto">
              {remaining ? `Показать ещё ${Math.min(pageSize, remaining)}` : 'Свернуть'}
              <Arrow aria-hidden="true" className="size-6 shrink-0" strokeWidth={3} />
            </Button>
          )}
          <p role="status" className="text-sm">
            Показано {visible.length} из {active.items.length}
          </p>
        </div>
      </div>
    </SectionBlock>
  );
}
