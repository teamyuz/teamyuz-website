// Include on form pages only after provisioning the server and the public site key.
(() => {
  const sitekey = document.currentScript.dataset.sitekey;
  const endpoint = 'https://iwaeswhrysvcuopqeyia.supabase.co/functions/v1/yuz-ops/verify';
  let loader;
  function loadWidget() {
    if (window.turnstile) return Promise.resolve();
    if (!loader) loader = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.onload = resolve;
      script.onerror = () => { loader = null; reject(new Error('verification unavailable')); };
      document.head.append(script);
    });
    return loader;
  }
  window.yuzInsert = async (db, action, record, form, signal) => {
    const slot = document.createElement('div');
    slot.style.cssText = 'width:100%;grid-column:1/-1;flex-basis:100%;text-align:center';
    const deadline = AbortSignal.timeout(90000);
    const stop = signal ? AbortSignal.any([signal, deadline]) : deadline;
    let widget;
    try {
      form.append(slot);
      const token = await new Promise((resolve, reject) => {
        stop.addEventListener('abort', () => reject(new Error('timeout')), {once:true});
        loadWidget().then(() => {
          if (stop.aborted) return;
          widget = window.turnstile.render(slot, {
            sitekey, action, size:'compact', language:'ko', appearance:'interaction-only',
            callback:resolve, 'error-callback':()=>reject(new Error('challenge')),
            'timeout-callback':()=>reject(new Error('timeout')),
            'before-interactive-callback':()=>slot.scrollIntoView({block:'center'})
          });
        }).catch(reject);
      });
      const checked = await fetch(endpoint, {
        method:'POST', headers:{'Content-Type':'application/json'}, signal:stop,
        body:JSON.stringify({token,action}), credentials:'omit', redirect:'error'
      });
      if (!checked.ok) throw new Error('verification');
      const {proof} = await checked.json();
      if (!proof) throw new Error('verification');
      return await db.from(action).insert(record).setHeader('x-yuz-proof',proof).abortSignal(stop);
    } catch {
      return {error:{code:'VERIFY_FAILED'}};
    } finally {
      if (widget != null) window.turnstile.remove(widget);
      slot.remove();
    }
  };
})();
