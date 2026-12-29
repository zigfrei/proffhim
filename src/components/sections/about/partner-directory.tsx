import { SectionBlockSmall } from '@/components/ui/section';
import { partnerGroups } from '@/lib/partner-groups';
import styles from './partner-directory.module.css';

export default function PartnerDirectory() {
  return (
    <SectionBlockSmall id="partners" aria-labelledby="partners-title" className="scroll-mt-24">
      <div className="w-full">
        <h2 id="partners-title" className="typo-h2">Наши партнёры</h2>
        <p className="typo-b2 mt-4 border-l-8 border-primary pl-4">
          Крупнейшие предприятия, с которыми мы работали и продолжаем работать.
        </p>
        <fieldset className={`${styles.directory} base-frame mt-6 min-w-0 bg-base-white lg:mt-10`}>
          <legend className="sr-only">Выберите отрасль</legend>
          {partnerGroups.map(({ id, name, items }, index) => (
            <div key={id} className="contents">
              <div className={styles.tab}>
                <input
                  className="pointer-events-none absolute inset-0 size-full opacity-0"
                  type="radio"
                  name="partner-industry"
                  id={`industry-${id}`}
                  defaultChecked={index === 0}
                />
                <label htmlFor={`industry-${id}`} className={styles.label}>
                  {id === 'industry' ? 'Другие отрасли' : name}
                  <span className="tabular-nums">{items.length}</span>
                </label>
              </div>
              <div className={styles.panel} style={{ gridRow: `1 / span ${partnerGroups.length}` }}>
                <div className={styles.content}>
                  <h3 className="typo-h4 mb-4">{name}</h3>
                  <ul className="gap-8 md:columns-2">
                    {items.map(partner => (
                      <li key={partner.id} className="break-inside-avoid border-t border-black/20 py-2 text-sm leading-snug lg:text-base">
                        {partner.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </fieldset>
      </div>
    </SectionBlockSmall>
  );
}
