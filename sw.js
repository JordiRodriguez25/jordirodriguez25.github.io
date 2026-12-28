// Caché de la web. finish-build.mjs rellena VERSION y FILES en cada compilación.
const VERSION = '458cffcd3848', FILES = ["/_astro/ClientRouter.astro_astro_type_script_index_0_lang.CbuQaAXe.js","/_astro/client.pm4CTloq.js","/_astro/client.ChiJXsfH.js","/_astro/prefetch.CSHB72C5.js","/_astro/page.lKT_POKG.js","/_astro/Base.astro_astro_type_script_index_0_lang.CjboG8HO.js","/_astro/hubot-sans.DBmh9XWH.woff2","/_astro/Base.EA7URgiX.css","/_astro/textos.C1hM4puB.css"];
const ASSETS = 'archivos', PAGES = 'paginas-' + VERSION;

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(ASSETS), held = new Set((await cache.keys()).map(request => new URL(request.url).pathname));
  await cache.addAll(FILES.filter(file => !held.has(file)));
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('paginas-') && name !== PAGES) await caches.delete(name);
  // Se borra lo de versiones anteriores; lo que lleva el nombre de esta se queda.
  const cache = await caches.open(ASSETS), current = new Set(["/_astro/00.BqLo-gKf.avif","/_astro/01.DzpsA7Cs.avif","/_astro/02.BxeQuK_y.avif","/_astro/03.D7gjhvk8.avif","/_astro/04.L0zqA0_u.avif","/_astro/05.smk1-KGu.avif","/_astro/06.VWkxAcYY.avif","/_astro/07.1JzyQRAt.avif","/_astro/08.C7AhpTV3.avif","/_astro/09.CKrSoKFo.avif","/_astro/10.mtLGqqLo.avif","/_astro/11.Ct3S2rLW.avif","/_astro/12.BndjpeEz.avif","/_astro/13.JCCh8anf.avif","/_astro/ancho-equipo.DXyXnXpm_fvB38.avif","/_astro/ancho-equipo.DXyXnXpm_Z1cfiqP.avif","/_astro/ancho-equipo.DXyXnXpm_Z2fGesN.webp","/_astro/ancho-equipo.DXyXnXpm_Z2oEsmH.webp","/_astro/ancho-equipo.DXyXnXpm_Z2v8O1A.webp","/_astro/ancho-equipo.DXyXnXpm_ZiTwAc.avif","/_astro/ancho-fcb.CyzAxchc_1Nv8It.avif","/_astro/ancho-fcb.CyzAxchc_1tkg9M.avif","/_astro/ancho-fcb.CyzAxchc_2k5jof.webp","/_astro/ancho-fcb.CyzAxchc_5gzVj.avif","/_astro/ancho-fcb.CyzAxchc_Z1NQG1L.webp","/_astro/ancho-fcb.CyzAxchc_ZrO5yh.webp","/_astro/ancho-fiverr.BcJ1Jjfc_1oS1dU.avif","/_astro/ancho-fiverr.BcJ1Jjfc_2idM4y.avif","/_astro/ancho-fiverr.BcJ1Jjfc_5YuDa.webp","/_astro/ancho-fiverr.BcJ1Jjfc_CzIhr.webp","/_astro/ancho-fiverr.BcJ1Jjfc_lr5bW.webp","/_astro/ancho-fiverr.BcJ1Jjfc_Z1Mql6E.avif","/_astro/ancho-formula.E35IV2nY_i17mr.avif","/_astro/ancho-formula.E35IV2nY_Z1mgNDb.avif","/_astro/ancho-formula.E35IV2nY_Z1NDQoB.webp","/_astro/ancho-formula.E35IV2nY_Z2jvW2Y.webp","/_astro/ancho-formula.E35IV2nY_Z2pHJF9.webp","/_astro/ancho-formula.E35IV2nY_Z51OWB.avif","/_astro/ancho-reparacion.LM0TpUl__1g7pot.webp","/_astro/ancho-reparacion.LM0TpUl__1nu3rg.webp","/_astro/ancho-reparacion.LM0TpUl__cy19P.webp","/_astro/ancho-reparacion.LM0TpUl__Z1ECd52.avif","/_astro/ancho-reparacion.LM0TpUl__Zvcso5.avif","/_astro/ancho-reparacion.LM0TpUl__Zvknvs.avif","/_astro/Base.astro_astro_type_script_index_0_lang.CjboG8HO.js","/_astro/Base.EA7URgiX.css","/_astro/cerca-ancho.Bwa_lZUE_171hCe.webp","/_astro/cerca-ancho.Bwa_lZUE_1dWCtt.webp","/_astro/cerca-ancho.Bwa_lZUE_20nnxm.avif","/_astro/cerca-ancho.Bwa_lZUE_2bmG9Y.avif","/_astro/cerca-ancho.Bwa_lZUE_C524u.webp","/_astro/cerca-ancho.Bwa_lZUE_Z1c3qTC.avif","/_astro/client.ChiJXsfH.js","/_astro/client.pm4CTloq.js","/_astro/ClientRouter.astro_astro_type_script_index_0_lang.CbuQaAXe.js","/_astro/hubot-sans.DBmh9XWH.woff2","/_astro/maqueta-notify-ca.CYON7HtV_1xzwos.webp","/_astro/maqueta-notify-ca.CYON7HtV_9QrL8.webp","/_astro/maqueta-notify-ca.CYON7HtV_gzTdm.avif","/_astro/maqueta-notify-ca.CYON7HtV_Z1i6dq1.avif","/_astro/maqueta-notify-ca.CYON7HtV_Z1PtxX9.avif","/_astro/maqueta-notify-ca.CYON7HtV_Z1R3Vn.avif","/_astro/maqueta-notify-ca.CYON7HtV_Z1Wd0pn.webp","/_astro/maqueta-notify-ca.CYON7HtV_Z8AvnB.webp","/_astro/maqueta-notify-en.v_2MI22O_23qnlA.webp","/_astro/maqueta-notify-en.v_2MI22O_2a9OMO.avif","/_astro/maqueta-notify-en.v_2MI22O_Y8nMx.avif","/_astro/maqueta-notify-en.v_2MI22O_Z16pNYl.avif","/_astro/maqueta-notify-en.v_2MI22O_Z1d9gqz.webp","/_astro/maqueta-notify-en.v_2MI22O_Z1fn0bU.webp","/_astro/maqueta-notify-en.v_2MI22O_ZMWPOB.avif","/_astro/maqueta-notify-en.v_2MI22O_ZTGigP.webp","/_astro/maqueta-notify-es.BDKfiiA__Alv53.avif","/_astro/maqueta-notify-es.BDKfiiA__Z1D9RTp.webp","/_astro/maqueta-notify-es.BDKfiiA__Z2gLxnC.avif","/_astro/maqueta-notify-es.BDKfiiA__Z2nuYOQ.webp","/_astro/maqueta-notify-es.BDKfiiA__Z9H5c7.avif","/_astro/maqueta-notify-es.BDKfiiA__ZgqwDl.webp","/_astro/maqueta-notify-es.BDKfiiA__Zsa3lQ.avif","/_astro/maqueta-notify-es.BDKfiiA__ZySuN5.webp","/_astro/maqueta-props.86xWQCto_1iw9Cf.webp","/_astro/maqueta-props.86xWQCto_2kclLJ.avif","/_astro/maqueta-props.86xWQCto_2mQDhw.webp","/_astro/maqueta-props.86xWQCto_gfFS.avif","/_astro/maqueta-props.86xWQCto_W2mWR.avif","/_astro/maqueta-props.86xWQCto_W9QAO.webp","/_astro/maqueta-props.86xWQCto_Z1Kynfq.webp","/_astro/maqueta-props.86xWQCto_Z1pqvYO.avif","/_astro/page.lKT_POKG.js","/_astro/pieza-1.R-EPt2I6_1A1ilh.avif","/_astro/pieza-1.R-EPt2I6_2l1awY.webp","/_astro/pieza-1.R-EPt2I6_5n4GO.avif","/_astro/pieza-1.R-EPt2I6_Z1KkUks.avif","/_astro/pieza-1.R-EPt2I6_Z23RbSM.webp","/_astro/pieza-1.R-EPt2I6_Zd9bQv.webp","/_astro/pieza-2.Jm2UJTIC_1bJ3pv.webp","/_astro/pieza-2.Jm2UJTIC_1ugjXP.avif","/_astro/pieza-2.Jm2UJTIC_dMCO5.webp","/_astro/pieza-2.Jm2UJTIC_ZDXVBL.webp","/_astro/pieza-2.Jm2UJTIC_ZlrF3r.avif","/_astro/pieza-2.Jm2UJTIC_ZwcemC.avif","/_astro/pieza-3.CvO_Ci43_25HzHA.webp","/_astro/pieza-3.CvO_Ci43_2oeQgU.avif","/_astro/pieza-3.CvO_Ci43_Z18Ky44.webp","/_astro/pieza-3.CvO_Ci43_Z1JXfVk.avif","/_astro/pieza-3.CvO_Ci43_ZPehuJ.avif","/_astro/pieza-3.CvO_Ci43_ZYXnJC.webp","/_astro/pieza-4.DFr_fOYk_2aVb7b.webp","/_astro/pieza-4.DFr_fOYk_2tsrFv.avif","/_astro/pieza-4.DFr_fOYk_CJrDe.avif","/_astro/pieza-4.DFr_fOYk_iKFAj.webp","/_astro/pieza-4.DFr_fOYk_kdb4T.webp","/_astro/pieza-4.DFr_fOYk_ZrebAo.avif","/_astro/pieza-5.DDOsbSlK_2qXqIV.webp","/_astro/pieza-5.DDOsbSlK_Z17j6Sw.avif","/_astro/pieza-5.DDOsbSlK_Z2kGqvF.avif","/_astro/pieza-5.DDOsbSlK_ZmjeGO.webp","/_astro/pieza-5.DDOsbSlK_ZMuH2I.webp","/_astro/pieza-5.DDOsbSlK_ZtXqto.avif","/_astro/pieza-6.C8SSVWmP_1dUaDC.avif","/_astro/pieza-6.C8SSVWmP_1Tdp2t.webp","/_astro/pieza-6.C8SSVWmP_1XU2Pk.webp","/_astro/pieza-6.C8SSVWmP_2cJFAN.avif","/_astro/pieza-6.C8SSVWmP_3up0c.webp","/_astro/pieza-6.C8SSVWmP_m1Fyw.avif","/_astro/prefetch.CSHB72C5.js","/_astro/rack-ancho.CHFvhU6X_228GPD.webp","/_astro/rack-ancho.CHFvhU6X_7oMPU.webp","/_astro/rack-ancho.CHFvhU6X_Z18OuQg.webp","/_astro/rack-ancho.CHFvhU6X_Z1tKLRN.avif","/_astro/rack-ancho.CHFvhU6X_ZAIOlF.avif","/_astro/rack-ancho.CHFvhU6X_ZERbpa.avif","/_astro/rack-cerca.DcVsbso0_1AqfIu.webp","/_astro/rack-cerca.DcVsbso0_1cvvWp.webp","/_astro/rack-cerca.DcVsbso0_1gmxTa.avif","/_astro/rack-cerca.DcVsbso0_1mUEE3.webp","/_astro/rack-cerca.DcVsbso0_ZAKGdU.avif","/_astro/rack-cerca.DcVsbso0_ZcPWrP.avif","/_astro/rack-espera.DQ4i12tn_1Tp788.avif","/_astro/rack-espera.DQ4i12tn_20nTXj.webp","/_astro/rack-espera.DQ4i12tn_25YtQp.webp","/_astro/rack-espera.DQ4i12tn_8VfAK.avif","/_astro/rack-espera.DQ4i12tn_rtBbs.webp","/_astro/rack-espera.DQ4i12tn_Z1wh90Q.avif","/_astro/rack.C4FVhq-U_2snreO.avif","/_astro/rack.C4FVhq-U_2uHgR6.avif","/_astro/rack.C4FVhq-U_Z1F484c.avif","/_astro/rack.C4FVhq-U_Z1Nr5Ke.webp","/_astro/rack.C4FVhq-U_Z2pJWu2.webp","/_astro/rack.C4FVhq-U_Z2s4M7j.webp","/_astro/Scene.ByK9VxuK.js","/_astro/switch.SOwxCXS3_hgdbG.webp","/_astro/switch.SOwxCXS3_kGxcz.webp","/_astro/switch.SOwxCXS3_Z13OIvT.avif","/_astro/switch.SOwxCXS3_Z17g3wM.avif","/_astro/textos.C1hM4puB.css","/_astro/trabajo-equipo.B2MxHiJc_1VMKm4.avif","/_astro/trabajo-equipo.B2MxHiJc_1z5SIL.webp","/_astro/trabajo-equipo.B2MxHiJc_EHGac.avif","/_astro/trabajo-equipo.B2MxHiJc_Z1nGlBT.avif","/_astro/trabajo-equipo.B2MxHiJc_Z2LYLR.webp","/_astro/trabajo-equipo.B2MxHiJc_Z641xy.webp","/_astro/trabajo-fcb.CIKZpzKF_1CAhrg.avif","/_astro/trabajo-fcb.CIKZpzKF_1ohWr3.webp","/_astro/trabajo-fcb.CIKZpzKF_1q7Mul.webp","/_astro/trabajo-fcb.CIKZpzKF_PypTs.webp","/_astro/trabajo-fcb.CIKZpzKF_Z14cmWN.avif","/_astro/trabajo-fcb.CIKZpzKF_Z23vGBN.avif","/_astro/trabajo-fiverr.86PYBqdU_10qEjF.avif","/_astro/trabajo-fiverr.86PYBqdU_1fSL8Q.webp","/_astro/trabajo-fiverr.86PYBqdU_21FtQB.avif","/_astro/trabajo-fiverr.86PYBqdU_CIMGn.webp","/_astro/trabajo-fiverr.86PYBqdU_Z2k3rEi.avif","/_astro/trabajo-fiverr.86PYBqdU_ZY95Og.webp","/_astro/trabajo-formula.D8PygXA7_10jyUo.webp","/_astro/trabajo-formula.D8PygXA7_1aQ5UJ.webp","/_astro/trabajo-formula.D8PygXA7_1VCNDu.avif","/_astro/trabajo-formula.D8PygXA7_Z1Nyqd4.avif","/_astro/trabajo-formula.D8PygXA7_Z1sCdV3.webp","/_astro/trabajo-formula.D8PygXA7_ZDpUUT.avif","/_astro/trabajo-reparacion.CHEWy3Ti_2rspHe.avif","/_astro/trabajo-reparacion.CHEWy3Ti_Z16q7EO.webp","/_astro/trabajo-reparacion.CHEWy3Ti_Z1b42n9.avif","/_astro/trabajo-reparacion.CHEWy3Ti_ZBh0U7.webp","/_astro/trabajo-reparacion.CHEWy3Ti_ZcQ9S4.avif","/_astro/trabajo-reparacion.CHEWy3Ti_ZcUpju.webp"]);
  for (const request of await cache.keys()) if (!current.has(new URL(request.url).pathname)) await cache.delete(request);
  await self.registration.navigationPreload?.enable();
  await self.clients.claim();
})()));

const save = async (name, request, response) => { if (response.ok && response.type === 'basic' && !response.redirected) await (await caches.open(name)).put(request, response); };

/** Los archivos llevan una huella en el nombre: si están guardados, son los buenos. */
async function asset(event) {
  const held = await caches.match(event.request, { cacheName: ASSETS, ignoreVary: true });
  if (held) return held;
  const response = await fetch(event.request);
  event.waitUntil(save(ASSETS, event.request, response.clone()));
  return response;
}

/** Las páginas se piden siempre, para que los cambios se vean al momento. Si la red tarda o no hay, se usa la guardada. */
async function page(event) {
  const key = new URL(event.request.url).pathname, held = await caches.match(key, { cacheName: PAGES, ignoreVary: true });
  const fresh = (async () => {
    const response = await event.preloadResponse || await fetch(event.request);
    event.waitUntil(save(PAGES, key, response.clone()));
    return response;
  })();
  if (!held) return fresh;
  return Promise.race([fresh.catch(() => held), new Promise(done => setTimeout(done, 700, held))]);
}

self.addEventListener('fetch', event => {
  const { request } = event, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/_astro/')) event.respondWith(asset(event));
  else if (url.pathname.endsWith('/') && !url.pathname.startsWith('/api/')) event.respondWith(page(event));
});

self.addEventListener('message', event => {
  if (!Array.isArray(event.data?.keep)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(PAGES), assets = await caches.open(ASSETS);
    // Lo que esta página ha usado de verdad: en el móvil no hay 3D que guardar.
    for (const file of (event.data.files ?? []).slice(0, 60)) if (typeof file === 'string' && file.startsWith('/_astro/') && !await assets.match(file)) await assets.add(file).catch(() => {});
    for (const path of event.data.keep.slice(0, 20)) if (typeof path === 'string' && path.startsWith('/') && !await cache.match(path)) await cache.add(path).catch(() => {});
  })());
});
