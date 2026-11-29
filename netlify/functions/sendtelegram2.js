/* Netlify function: forwards text to a Telegram bot. Set env vars in Netlify > Site settings > Environment variables. */
exports.handler=async e=>{
 if(e.httpMethod!=='POST')return{statusCode:405,body:'POST only'};
 const token=process.env.TELEGRAM_BOT_TOKEN_2,chat=process.env.TELEGRAM_CHAT_ID_2;
 if(!token||!chat)return{statusCode:500,body:'Missing environment variables'};
 try{
  const {text}=JSON.parse(e.body||'{}');
  const ip=e.headers['x-nf-client-connection-ip']||'';
  const msg=String(text||'').slice(0,3800)+(ip?`\n\n📍 <b>IP:</b> ${ip}`:'');
  const r=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:chat,text:msg,parse_mode:'HTML'})});
  return{statusCode:r.ok?200:502,body:r.ok?'ok':'telegram error'};
 }catch(err){return{statusCode:500,body:'error'}}
};
