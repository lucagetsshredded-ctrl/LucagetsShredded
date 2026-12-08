// Liefert nur Stadt, Region und Land des Besuchers - niemals die IP-Adresse.
// Cloudflare kennt diese Angaben ohnehin zu jedem Aufruf; wir geben sie weiter,
// speichern aber nichts, was auf eine einzelne Person zurueckfuehrt.
export function onRequestGet({ request }) {
  const cf = request.cf || {};
  const body = JSON.stringify({
    city:    String(cf.city || '').slice(0, 60),
    region:  String(cf.region || '').slice(0, 60),
    country: String(cf.country || '').slice(0, 2)
  });
  return new Response(body, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}
