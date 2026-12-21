import { useState } from 'react';
import { Phone, UserRound } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { localize } from '../../lib/localize';
import { useUiStore } from '../../stores/uiStore';
import { Section } from '../../components/common/Section';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Skeleton } from '../../components/common/Skeleton';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';
import { useOfficials } from './useOfficials';

function OfficialAvatar({ photo, name }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="mb-3 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-primary)]">
      {photo && !failed ? (
        <img
          src={photo}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <UserRound className="h-10 w-10" aria-hidden="true" />
      )}
    </div>
  );
}

export function OfficialsSection({ showViewAll = false, asHeading = 'h2' }) {
  const { t } = useTranslation(['officials', 'home', 'common', 'errors']);
  const language = useUiStore((s) => s.language);
  const { data, isLoading, isError } = useOfficials();
  const officials = data?.officials || [];

  return (
    <Section id="officials">
      <SectionTitle
        title={t('home:officialsTitle')}
        as={asHeading}
        to={showViewAll ? '/gp/officials' : undefined}
        illustration={{ src: '/images/sections/gp-meeting.png', alt: '' }}
      />

      {isError ? (
        <p className="text-[var(--color-danger)]">{t('errors:queryError')}</p>
      ) : isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {officials.map((person) => (
            <Card key={person.id} className="border-t-4 border-t-[var(--color-gold)]">
              <CardContent className="flex flex-col items-center text-center">
                <OfficialAvatar photo={person.photo} name={localize(person.name, language)} />

                <p className="text-sm font-bold text-[var(--color-gold)]">
                  {localize(person.role, language)}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[var(--color-primary)]">
                  {localize(person.name, language)}
                </h3>

                {person.needsVerification ? (
                  <div className="mt-2">
                    <Badge variant="danger">{t('common:verifyBadge')}</Badge>
                  </div>
                ) : null}

                <p className="mt-3 flex items-center gap-1.5 text-sm text-[var(--color-text-muted)]">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t('officials:contactLabel')}: {t('officials:phonePlaceholder')}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
}
