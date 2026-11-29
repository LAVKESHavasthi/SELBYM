/* Sends a message to a Telegram bot. Env vars (Netlify > Site configuration > Environment variables):
   TELEGRAM_BOT_TOKEN_2 and TELEGRAM_CHAT_ID_2 */
const pick=(...k)=>{for(const n of k){if(process.env[n])return process.env[n].trim()}};
exports.handler=async e=>{
 const token=pick('TELEGRAM_BOT_TOKEN_2','BOT_TOKEN_2','TELEGRAM_TOKEN_2'),chat=pick('TELEGRAM_CHAT_ID_2','CHAT_ID_2');
 const H={'Content-Type':'application/json'};
 /* Open /.netlify/functions/sendtelegram2 in a browser to check setup (never shows secrets) */
 if(e.httpMethod==='GET')return{statusCode:200,headers:H,body:JSON.stringify({function:'sendtelegram2',token_set:!!token,chat_id_set:!!chat,node:process.version,fetch_available:typeof fetch==='function'})};
 if(e.httpMethod!=='POST')return{statusCode:405,body:'POST only'};
 if(!token||!chat)return{statusCode:500,body:'Missing env vars: TELEGRAM_BOT_TOKEN_2 / TELEGRAM_CHAT_ID_2'};
 if(typeof fetch!=='function')return{statusCode:500,body:'Node too old (no fetch). Set NODE_VERSION=20'};
 try{
  const {text}=JSON.parse(e.body||'{}');
  const ip=e.headers['x-nf-client-connection-ip']||'';
  const msg=String(text||'').slice(0,3800)+(ip?'\n\n📍 <b>IP:</b> '+ip:'');
  const send=b=>fetch('https://api.telegram.org/bot'+token+'/sendMessage',{method:'POST',headers:H,body:JSON.stringify(b)});
  let r=await send({chat_id:chat,text:msg,parse_mode:'HTML'});
  if(r.status===400)r=await send({chat_id:chat,text:msg.replace(/<[^>]+>/g,'')});
  if(!r.ok){const j=await r.json().catch(()=>({}));return{statusCode:502,body:'Telegram said: '+(j.description||r.status)}}
  return{statusCode:200,body:'ok'};
 }catch(err){return{statusCode:500,body:'Function error: '+err.message}}
};
