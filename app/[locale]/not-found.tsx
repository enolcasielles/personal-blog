import { useTranslations } from 'next-intl';
import PageHeader from 'app/components/page-header';
import { Link } from 'i18n/navigation';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="container-page">
      <PageHeader title={t('title')} lead={t('text')} />
      <Link href="/" className="button-primary">
        {t('link')}
      </Link>
    </div>
  );
}
