import {handler} from './handler.mjs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import test from 'node:test';
const env={SUPABASE_URL:'https://example.invalid',SUPABASE_SERVICE_ROLE_KEY:'fixture',
  MAIL_JOB_KEY:'job',MAIL_FROM:'noreply@example.invalid',MAIL_TO:'admin@example.invalid',RESEND_API_KEY:'fixture',
  PAYAPP_REQUEST_KEY:'test',PAYAPP_USER:'team',PAYAPP_LINK_KEY:'link',PAYAPP_LINK_VAL:'value'};
const sample={userid:'team',linkkey:'link',linkval:'value',responsedate:'20261213',
  hash:createHash('sha256').update('team20261213test').digest('hex'),mul_no:'12345',price:'22500',
  recvphone:'010-0000-0000',pay_memo:'YUZ1213-ABCDEFG / TEST',pay_state:'4'};
const pay=(diff,send)=>handler(new Request('https://example.invalid/payapp',{method:'POST',body:new URLSearchParams({...sample,...diff})}),env,send);
test('unverified and unsigned notifications never write',async()=>{
  for(const k of ['userid','linkkey','linkval','hash','responsedate']) assert.equal((await pay({[k]:'invalid'},()=>assert.fail())).status,403);
});
test('payment, cancellation, review and ambiguous memo',async()=>{
  for(const [state,event] of [['4','paid'],['9','cancelled'],['64','cancelled'],['99','review']]){
    const calls=[];
    const response=await pay({pay_state:state},async(_,r)=>{calls.push(JSON.parse(r.body));return new Response(null,{status:204})});
    assert.equal(await response.text(),'SUCCESS');
    assert.deepEqual(calls,[{tx:'12345',code:'YUZ1213-ABCDEFG',total:22500,mobile:'01000000000',event}]);
  }
  let code;
  await pay({var1:'YUZ1213-ABCD'},async(_,r)=>{code=JSON.parse(r.body).code;return new Response()});
  assert.equal(code,'');
  assert.equal((await pay({},async()=>new Response(null,{status:500}))).status,503);
});
test('mail job requires secret; only acknowledge after provider acceptance',async()=>{
  for(const status of [200,503]){
    const calls=[];
    const send=async(url,r)=>{
      calls.push(url.split('/').pop());
      if(url.endsWith('yuz_pending_mail')) return Response.json([{ref:'test'}]);
      if(url.endsWith('emails')){
        assert.equal(r.headers['Idempotency-Key'],'inquiry/test');
        return Response.json({id:'id'},{status});
      }
      return new Response();
    };
    const mail=key=>handler(new Request('https://example.invalid/mail',{method:'POST',headers:{'x-job-key':key}}),env,send);
    assert.equal((await mail('wrong')).status,403);
    assert.equal((await mail('job')).status,status);
    assert.deepEqual(calls,status===200?['yuz_pending_mail','emails','yuz_mail_sent']:['yuz_pending_mail','emails']);
  }
});
test('require Cloudflare success, exact site and action before issuing one proof',async()=>{
  for (const [success,hostname,action,status] of [[false,'teamyuz.com','inquiries',403],[true,'example.org','inquiries',403],[true,'teamyuz.com','guestbook',403],[true,'teamyuz.com','inquiries',200]]) {
    let issued=0;
    const response=await handler(new Request('https://example.invalid/verify',{method:'POST',body:JSON.stringify({action:'inquiries',token:'fixture'})}),
      {...env,TURNSTILE_SECRET:'fixture'},async url=>{
        if(url.includes('siteverify')) return Response.json({success,hostname,action});
        issued++;
        return Response.json('proof');
      });
    assert.equal(response.status,status);assert.equal(issued,status===200?1:0);
  }
});
