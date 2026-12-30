import { languagesList, buildAlternates } from '../i18n/ui';
import { topics } from '../data/topics';
import { nearbyPlaces } from '../data/nearbyPlaces';

export function GET() {
  const paths = [
    '', 'transport', 'legal', 'sources', 'guides', 'mae-kachan-travel-map',
    ...topics.map(([slug]) => 'guides/' + slug),
    ...nearbyPlaces.map(({slug}) => 'nearby/' + slug)
  ];
  const entries = paths.flatMap(path => {
    const urls = buildAlternates(path);
    return languagesList.map(lang => '  <url><loc>' + urls[lang] + '</loc></url>');
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>'
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
