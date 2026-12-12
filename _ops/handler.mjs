// Supabase Edge Function. Live secrets must only exist in the server secret store.
import { Buffer } from 'node:buffer';
import { createHash, timingSafeEqual } from 'node:crypto';
const hash = value => createHash('sha256').update(value).digest('hex');
const same = (a, b) => !!a && !!b && timingSafeEqual(Buffer.from(hash(a)), Buffer.from(hash(b)));
export async function handler(request, env, send = fetch) {
  const cors = {'Access-Control-Allow-Origin':'https://teamyuz.com','Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'content-type'};
  const answer = (status, text = 'Unavailable') => new Response(text, {status,headers:cors});
  if (request.method==='OPTIONS') return answer(200,'OK');
  if (request.method !== 'POST') return answer(405);
  const key = env.SUPABASE_SERVICE_ROLE_KEY || JSON.parse(env.SUPABASE_SECRET_KEYS || '{}').default;
  if (!env.SUPABASE_URL || !key) return answer(503);
  async function rpc(name, args) {
    const response = await send(env.SUPABASE_URL + '/rest/v1/rpc/' + name, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000),
      headers: {apikey:key, ...(key.startsWith('sb_secret_') ? {} : {Authorization:'Bearer '+key}), 'Content-Type':'application/json'},
      body: JSON.stringify(args)
    });
    if (!response.ok) throw Error('Database unavailable');
    return ['yuz_pending_mail','yuz_issue_proof'].includes(name) ? response.json() : null;
  }
  try {
    const path = new URL(request.url).pathname.split('/').pop();
    if (path === 'verify') {
      if (!env.TURNSTILE_SECRET) return answer(503);
      const {action,token} = await request.json();
      if (!['guestbook','goods_orders','inquiries'].includes(action) ||
          typeof token !== 'string' || !token || token.length>2048) return answer(400);
      const check = await send('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),
        body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:token})
      });
      if (!check.ok) return answer(503);
      const data=await check.json();
      if (!data.success || data.hostname!=='teamyuz.com' || data.action!==action) return answer(403);
      const proof=await rpc('yuz_issue_proof',{p_action:action});
      return Response.json({proof},{headers:{...cors,'Cache-Control':'no-store'}});
    }
    if (path === 'mail') {
      if (!same(request.headers.get('x-job-key'), env.MAIL_JOB_KEY)) return answer(403);
      if (!env.RESEND_API_KEY || !env.MAIL_FROM || !env.MAIL_TO) return answer(503);
      for (const {ref} of await rpc('yuz_pending_mail', {})) {
        const response = await send('https://api.resend.com/emails', {
          method:'POST', redirect:'error', signal:AbortSignal.timeout(8000),
          headers:{Authorization:'Bearer '+env.RESEND_API_KEY, 'Content-Type':'application/json','Idempotency-Key':'inquiry/'+ref},
          body:JSON.stringify({from:env.MAIL_FROM,to:[env.MAIL_TO],subject:'[팀 유즈] 새 공연 문의가 접수되었습니다',
            text:'관리자 화면에서 inquiries 테이블을 확인해 주세요.\nhttps://supabase.com/dashboard/project/iwaeswhrysvcuopqeyia/editor'})
        });
        if (!response.ok || !(await response.json()).id) return answer(503);
        await rpc('yuz_mail_sent',{ref});
      }
      return answer(200,'OK');
    }
    if (path !== 'payapp') return answer(404);
    if (!env.PAYAPP_REQUEST_KEY || !env.PAYAPP_USER || !env.PAYAPP_LINK_KEY || !env.PAYAPP_LINK_VAL) return answer(503);
    if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) return answer(415);
    if (+request.headers.get('content-length') > 65536) return answer(413);
    const body = await request.text();
    if (body.length>65536) return answer(413);
    const form = new URLSearchParams(body);
    const f = Object.fromEntries(form);
    if (!f.responsedate || !same(f.userid,env.PAYAPP_USER) || !same(f.linkkey,env.PAYAPP_LINK_KEY)
      || !same(f.linkval,env.PAYAPP_LINK_VAL) || !same(f.hash,hash(env.PAYAPP_USER+f.responsedate+env.PAYAPP_REQUEST_KEY))) return answer(403);
    if (!/^\d{1,32}$/.test(f.mul_no) || !/^\d{1,9}$/.test(f.price)) return answer(400);
    if (['1','8','10','16','31','32'].includes(f.pay_state)) return answer(200,'SUCCESS');
    const codes = new Set(((f.var1||'')+' '+(f.pay_memo||'')).match(/\bYUZ\d{4}-[A-Z0-9]{4,7}\b/g)||[]);
    // A common merchant callback also covers sales outside the Team YUZ store.
    if (!codes.size && f.pay_state==='4') return answer(200,'SUCCESS');
    const event = f.pay_state==='4' ? 'paid' : ['9','64'].includes(f.pay_state) ? 'cancelled' : 'review';
    await rpc('yuz_receipt',{tx:f.mul_no,code:codes.size===1?[...codes][0]:'',total:Number(f.price),
      mobile:(f.recvphone||'').replace(/\D/g,''),event});
    return answer(200,'SUCCESS');
  } catch { return answer(503); }
}
if (typeof Deno !== 'undefined') Deno.serve(req=>handler(req,Deno.env.toObject()));
