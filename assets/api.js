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
        p_zone: o.zone || null,
      };
      // Optional map pin. Only sent when the customer set one, so the request is unchanged otherwise.
      if (o.loc && isFinite(o.loc.lat) && isFinite(o.loc.lng)) { body.p_lat = +o.loc.lat; body.p_lng = +o.loc.lng; }
      // The total the customer saw and agreed to. The server recomputes under a lock and refuses to
      // create the order at a different total, so nothing is stored at a price they did not confirm.
      if (o.expected_total != null && isFinite(o.expected_total)) body.p_expected_total = Math.round(+o.expected_total);
      return call('/rest/v1/rpc/create_order', 'POST', body);
    },
    // Delivery zones and whether fees are live (server-side switch).
    deliveryConfig() {
      return call('/rest/v1/rpc/delivery_config', 'POST', {});
    },
    // First-order-of-the-day discount preview. The server decides the real discount at order time; this is display only.
    discount(subtotal, phone) {
      if (!phone) return Promise.resolve(null);
      return call('/rest/v1/rpc/order_discount', 'POST', { p_subtotal: subtotal, p_phone: phone });
    },
    // Full customer-facing tracking payload: status, steps timeline, items, courier.
    track(token) {
      return call('/rest/v1/rpc/order_track', 'POST', { p_token: token });
    },
    // Find recent orders by phone (last 24h). Phone alone returns status only; phone + order code also returns the full-view token.
    find(phone, code) {
      return call('/rest/v1/rpc/order_find', 'POST', { p_phone: phone, p_code: code || null });
    },
    async orderStatus(token) {
      const rows = await call('/rest/v1/rpc/order_status', 'POST', { p_token: token });
      return rows && rows.length ? rows[0] : null;
    },
    async login(email, password) {
      const r = await call('/auth/v1/token?grant_type=password', 'POST', { email, password });
      return r.access_token;
    },
    // Full sign-in payload (access + refresh token) so the kitchen page can stay signed in.
    signIn(email, password) {
      return call('/auth/v1/token?grant_type=password', 'POST', { email, password });
    },
    // Renew an expired access token. Returns a fresh access + refresh pair.
    refreshSession(refreshToken) {
      return call('/auth/v1/token?grant_type=refresh_token', 'POST', { refresh_token: refreshToken });
    },
    listOrders(token) {
      return call('/rest/v1/orders?select=*&order=created_at.desc&limit=100', 'GET', undefined, token);
    },
    setStatus(token, id, status) {
      return call('/rest/v1/orders?id=eq.' + encodeURIComponent(id), 'PATCH', { status, updated_at: new Date().toISOString() }, token);
    },
    listCouriers(token) {
      return call('/rest/v1/couriers?select=*&active=eq.true', 'GET', undefined, token);
    },
    assign(token, order, courier) {
      return call('/rest/v1/rpc/staff_assign', 'POST', { p_order: order, p_courier: courier }, token);
    },
    menuStaffList(token) { return call('/rest/v1/menu_items?select=*&order=sort.asc', 'GET', undefined, token); },
    menuCreate(token, row) { return call('/rest/v1/menu_items', 'POST', row, token); },
    menuUpdate(token, id, patch) { return call('/rest/v1/menu_items?id=eq.' + encodeURIComponent(id), 'PATCH', patch, token); },
    async menuUpload(token, path, blob) {
      const res = await fetch(BASE + '/storage/v1/object/menu/' + path, {
        method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + token, 'Content-Type': blob.type || 'image/jpeg' }, body: blob });
      if (!res.ok) throw new Error('HTTP_' + res.status + ':' + (await res.text()).slice(0, 200));
      return BASE + '/storage/v1/object/public/menu/' + path;
    },
    reviewGet(token) { return call('/rest/v1/rpc/review_get', 'POST', { p_token: token }); },
    reviewSubmit(token, restaurant, courier, comment) {
      return call('/rest/v1/rpc/review_submit', 'POST', { p_token: token, p_restaurant: restaurant, p_courier: courier, p_comment: comment || null });
    },
    pushSubscribe(token, endpoint, p256dh, auth) { return call('/rest/v1/rpc/push_subscribe', 'POST', { p_token: token, p_endpoint: endpoint, p_p256dh: p256dh, p_auth: auth }); },
    offerSubscribe(endpoint, p256dh, auth, ua) { return call('/rest/v1/rpc/offer_subscribe', 'POST', { p_endpoint: endpoint, p_p256dh: p256dh, p_auth: auth, p_ua: ua }); },
    kitchenPushSubscribe(token, endpoint, p256dh, auth) { return call('/rest/v1/rpc/kitchen_push_subscribe', 'POST', { p_endpoint: endpoint, p_p256dh: p256dh, p_auth: auth }, token); },
    reviewsPublic() { return call('/rest/v1/rpc/reviews_public', 'POST', {}); },
    reviewsStaff(token) { return call('/rest/v1/rpc/reviews_staff', 'POST', {}, token); },
    reviewHide(token, id, hidden) { return call('/rest/v1/rpc/review_hide', 'POST', { p_id: id, p_hidden: hidden }, token); },
    advance(token, order) {
      return call('/rest/v1/rpc/courier_advance', 'POST', { p_order: order }, token);
    },
  };
})();
window.SB_ERR = e => {
  const m = (e && e.message) ? String(e.message) : '';
  if (m === 'NOT_CONNECTED') return 'النظام مش متوصل لسه.';
  let q = /bad extras\|([^|"]*)\|([^"]*)"/.exec(m);
  if (q) return 'مش ينفع نضيف «' + q[2] + '» على «' + q[1] + '». شيل الإضافة دي وجرّب تاني.';
  q = /choose option\|([^|"]*)"/.exec(m);
  if (q) return 'اختار الصوص أو المشروب لـ «' + q[1] + '» الأول.';
  if (/bad items/.test(m)) return 'الطلب كبير أوي. قسّمه على طلبين.';
  if (/too many orders/.test(m)) return 'عملت طلبات كتير في وقت قصير. كلمنا على واتساب.';
  if (/bad qty/.test(m)) return 'الكمية مش صح. راجع الأصناف.';
  if (/bad phone2/.test(m)) return 'الرقم التاني مش صح. اكتبه 11 رقم يبدأ بـ 01، أو سيب الخانة فاضية.';
  if (/bad phone/.test(m)) return 'رقم التليفون مش صح. اكتبه 11 رقم يبدأ بـ 01.';
  return 'حصلت مشكلة. جرّب تاني.';
};
