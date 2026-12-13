import {getTranslations, setRequestLocale} from 'next-intl/server';
import Image from 'next/image';

export default async function Venue({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('venue');
  const places = [
    {
      name: 'kiaa', day: '14 December', university: 'pku', map: 'kiaa',
      url: 'https://kiaa.pku.edu.cn/index.htm', pdf: '/Map%20of%20KIAA.pdf'
    },
    {
      name: 'facultyCenter', day: '15 December', university: 'thu', map: 'doa',
      url: 'https://astro.tsinghua.edu.cn/en/', pdf: '/Map%20of%20DoA.pdf'
    }
  ];
  return (
    <div className="container section">
      <header className="page-heading">
        <h1>{t('title')}</h1>
        <p>{t('intro')}</p>
      </header>
      <div className="two-col">
        {places.map(place => (
          <article className="card" key={place.name}>
            <p className="eyebrow">{place.day} · {t(place.university)}</p>
            <h2>{t(place.name)}</h2>
            <a className="text-link" href={place.url} target="_blank" rel="noreferrer">
              {t(place.university === 'thu' ? 'departmentLink' : 'website')} ↗
            </a>
            {place.university === 'thu' && <p className="notice">{t('campusNote')}</p>}
            <div className="map-wrap">
              <Image src={`/map-${place.map}.png`} alt={`${t(place.university)} — ${t('map')}`}
                width={900} height={650} className="campus-map"/>
            </div>
            <a className="button secondary" href={place.pdf} download>{t('download')}</a>
          </article>
        ))}
      </div>
    </div>
  );
}
