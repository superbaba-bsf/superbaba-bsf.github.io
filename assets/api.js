// Super Baba ordering API (Supabase). Same backend as before, unchanged.
window.SB_API = (() => {
  const BASE = 'https://oyrebngeqxfkiczsltru.supabase.co';
  const KEY = 'sb_publishable_v3P9xTwwPuwTeAWlkPAsAA_9q-b1mR4';
  async function call(path, method, body, token) {
    const res = await fetch(BASE + path, {
      method,
      headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + (token || KEY),
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) throw new Error('HTTP_' + res.status + ':' + text.slice(0, 200));
    return text ? JSON.parse(text) : null;
  }
  return {
    placeOrder(o) {
      const body = {
        p_name: o.name.trim(), p_phone: o.phone.replace(/\s+/g, ''),
        p_phone2: (o.phone2 || '').trim() || null,
        p_address: o.address.trim(), p_note: o.note.trim() || null, p_items: o.items,
      };
      // Optional map pin. Only sent when the customer set one, so the request is unchanged otherwise.
      if (o.loc && isFinite(o.loc.lat) && isFinite(o.loc.lng)) { body.p_lat = +o.loc.lat; body.p_lng = +o.loc.lng; }
      // The total the customer saw and agreed to. The server recomputes under a lock and refuses to
      // create the order at a different total, so nothing is stored at a price they did not confirm.
      if (o.expected_total != null && isFinite(o.expected_total)) body.p_expected_total = Math.round(+o.expected_total);
      return call('/rest/v1/rpc/create_order', 'POST', body);
    },
    // First-order-of-the-day discount preview. The server decides the real discount at order time; this is display only.
    discount(subtotal) {
      return call('/rest/v1/rpc/order_discount', 'POST', { p_subtotal: subtotal });
    },
    // Full customer-facing tracking payload: status, steps timeline, items, courier.
    track(token) {
