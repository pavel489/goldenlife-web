/* Ingredient dialogs: Czech Christmas bundle rollout, explicitly scoped to six native product IDs. */
(function () {
  'use strict';
  const nativeId = document.querySelector('#product-detail-form input[name="productId"]')?.value;
  if (!["656","659","668","662","665","697"].includes(nativeId)) return;
  const box = document.querySelector('#special-popis');
  if (!box || box.dataset.glIngredientDialogsBound) return;
  const panel = box.querySelector('[data-gl-reader]') || box.querySelector('#nad-details');
  const host = box.querySelector('[data-gl-reader-content]') || box.querySelector('#nad-details');
  if (!panel || !host || typeof HTMLDialogElement === 'undefined') return;
  function bind() {
  const shadow = host.shadowRoot;
  if (!shadow || box.dataset.glIngredientDialogsBound) return;
  box.dataset.glIngredientDialogsBound = 'true';
  let current = null, serial = 0;
  const css = `.glxmas-ingredient-dialog{position:fixed!important;inset:0!important;margin:auto!important;width:min(760px,calc(100vw - 32px))!important;max-width:calc(100vw - 32px)!important;max-height:calc(100vh - 32px)!important;max-height:calc(100dvh - 32px)!important;height:fit-content!important;min-height:0!important;padding:0!important;border:0!important;border-radius:20px!important;background:#fff!important;color:inherit;overflow:auto!important;overscroll-behavior:contain;box-shadow:0 20px 70px #0005}.glxmas-ingredient-dialog[open]{display:block!important}.glxmas-ingredient-dialog::backdrop{background:rgba(15,18,24,.62)}.glxmas-ingredient-dialog .latky-modal-box{position:relative!important;width:100%!important;max-width:100%!important;max-height:none!important;margin:0!important;overflow:visible!important;box-shadow:none!important}.glxmas-ingredient-dialog .latky-modal-close{z-index:2}.glxmas-ingredient-dialog :focus-visible{outline:3px solid #761232;outline-offset:3px}@media(max-width:600px){.glxmas-ingredient-dialog{width:calc(100vw - 20px)!important;max-width:calc(100vw - 20px)!important;max-height:calc(100dvh - 20px)!important;border-radius:16px!important}}`;
  function restore(dialog, focus) {
    if (!current || current.dialog !== dialog) return;
    const opener = current.opener;
    current = null;
    dialog.remove();
    if (opener.isConnected) {
      opener.setAttribute('aria-expanded', 'false');
      if (focus) opener.focus({preventScroll:true});
    }
  }
  function close(focus = true) {
    if (!current) return;
    const dialog = current.dialog;
    if (dialog.open) dialog.close();
    restore(dialog, focus);
  }
  function ensureControls() {
    if (!shadow.querySelector('style[data-glxmas-ingredient-style]')) {
      const style = document.createElement('style');
      style.dataset.glxmasIngredientStyle = '';
      style.textContent = css;
      shadow.append(style);
    }
    shadow.querySelectorAll('a.latky-plus').forEach(a => {
      const target = shadow.getElementById(anchorId(a));
      if (!target || !target.matches('.latky-modal')) return;
      a.setAttribute('aria-haspopup', 'dialog');
      if (!current || current.opener !== a) a.setAttribute('aria-expanded', 'false');
      a.setAttribute('role', 'button');
    });
    if (current && !current.dialog.isConnected) close(false);
  }
  function open(source, opener) {
    const canonical = source.querySelector('.latky-modal-box');
    if (!canonical) return;
    close(false);
    ensureControls();
    const dialog = document.createElement('dialog');
    dialog.className = 'glxmas-ingredient-dialog';
    dialog.id = 'glxmas-ingredient-dialog-' + (++serial);
    dialog.setAttribute('aria-modal', 'true');
    const card = canonical.cloneNode(true);
    // Reuse the canonical card; execute no imported scripts, handlers or executable URLs, including in the legacy reader.
    card.querySelectorAll('script,form,iframe,object,embed').forEach(n => n.remove());
    [card, ...card.querySelectorAll('*')].forEach(n => {
      [...n.attributes].forEach(a => {
        if (/^on/i.test(a.name) || (['href','src','xlink:href','action','formaction'].includes(a.name.toLowerCase()) && /^(?:javascript|vbscript|data):/i.test(a.value.replace(/[\x00-\x20]/g,'')))) n.removeAttribute(a.name);
      });
    });
    const ids = new Map();
    card.querySelectorAll('[id]').forEach(n => {const old=n.id; n.id=dialog.id+'-'+old; ids.set(old,n.id);});
    card.querySelectorAll('[aria-labelledby],[aria-describedby],[for],a[href^="#"]').forEach(n => {
      for (const attr of ['aria-labelledby','aria-describedby','for']) if(n.hasAttribute(attr)) n.setAttribute(attr,n.getAttribute(attr).split(/\s+/).map(id=>ids.get(id)||id).join(' '));
      const href=n.getAttribute('href');if(href&&ids.has(href.slice(1))) n.setAttribute('href','#'+ids.get(href.slice(1)));
    });
    const heading = card.querySelector('h1,h2,h3,h4,h5,h6');
    if (heading) {heading.id=dialog.id+'-title';dialog.setAttribute('aria-labelledby',heading.id);}
    else dialog.setAttribute('aria-label',opener.getAttribute('aria-label')||'Podrobnosti aktivní látky');
    card.querySelectorAll('.latky-modal-close').forEach(a=>{a.setAttribute('role','button');a.setAttribute('aria-label','Zavřít detail aktivní látky');});
    dialog.append(card);
    dialog.addEventListener('click', e => {
      if (e.target === dialog || e.target.closest('.latky-modal-close,.latky-modal-backdrop')) {e.preventDefault();e.stopPropagation();close(true);}
    });
    dialog.addEventListener('cancel',e=>{e.preventDefault();e.stopPropagation();close(true);});
    dialog.addEventListener('close',()=>restore(dialog,true));
    (source.closest('#special-popis,.ufirst-detail,#nad-popis') || shadow).append(dialog);
    current={dialog,opener};opener.setAttribute('aria-expanded','true');
    dialog.showModal();
    const first=dialog.querySelector('.latky-modal-close,button,[href],[tabindex="0"]');
    if(first) first.focus({preventScroll:true});
  }
  function anchorId(a) {
    if (a.dataset.glAnchor) return a.dataset.glAnchor;
    const href = a.getAttribute('href') || '';
    return href.startsWith('#') ? href.slice(1) : '';
  }
  function targetFor(a) {
    if (!a || !a.matches('a.latky-plus')) return null;
    const source=shadow.getElementById(anchorId(a));
    return source && source.matches('.latky-modal') ? source : null;
  }
  // Capture before the original reader's fragment-scroll listener: :target cannot open a ShadowRoot modal.
  shadow.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a.latky-plus');
    const source=targetFor(a);
    if(!source)return;
    e.preventDefault();e.stopImmediatePropagation();open(source,a);
  },true);
  shadow.addEventListener('keydown',e=>{
    if(current && e.key==='Tab'){
      const d=current.dialog,focusable=[...d.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(n=>n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden');
      const first=focusable[0],last=focusable[focusable.length-1],active=shadow.activeElement;
      if(!first){e.preventDefault();e.stopImmediatePropagation();d.focus();return;}
      if((e.shiftKey&&(active===first||!d.contains(active)))||(!e.shiftKey&&(active===last||!d.contains(active)))){e.preventDefault();e.stopImmediatePropagation();(e.shiftKey?last:first).focus({preventScroll:true});return;}
    }
    if(current && e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close(true);return;}
    if(current && (e.key===' '||e.key==='Spacebar') && e.target.closest('.latky-modal-close')){e.preventDefault();e.stopImmediatePropagation();close(true);return;}
    if(e.key==='Enter'||e.key===' '||e.key==='Spacebar'){
      const a=e.target.closest&&e.target.closest('a.latky-plus'),source=targetFor(a);
      if(source){e.preventDefault();e.stopImmediatePropagation();open(source,a);}
    }
  },true);
  new MutationObserver(ensureControls).observe(shadow,{childList:true,subtree:true});
  new MutationObserver(()=>{if(panel.hidden || panel.style.display === 'none')close(false);}).observe(panel,{attributes:true,attributeFilter:['hidden','style']});
  ensureControls();
  }
  // The legacy Duo creates its ShadowRoot lazily when the first detail is opened.
  new MutationObserver(bind).observe(host,{attributes:true,childList:true});
  bind();
})();
