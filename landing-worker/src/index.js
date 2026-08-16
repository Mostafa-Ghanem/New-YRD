const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const clean=(v,n=300)=>String(v??'').replace(/[<>]/g,'').trim().slice(0,n);
async function handleLead(request){
  if(request.method!=='POST') return json({ok:false},405);
  let b; try{b=await request.json()}catch{return json({ok:false,message:'Invalid request.'},400)}
  if(clean(b.website,120)) return json({ok:true});
  const name=clean(b.name,100),phone=clean(b.phone,30),email=clean(b.email,120),area=clean(b.area,40);
  if(name.length<2||phone.length<6||!/^\S+@\S+\.\S+$/.test(email)||!area) return json({ok:false,message:'Please complete the required fields.'},422);
  const company=clean(b.company,120),location=clean(b.location,180),service=clean(b.service,80),lp=clean(b.landingPage,120),ag=clean(b.adGroup,120);
  const attribution=Object.entries(b.attribution||{}).map(([k,v])=>`${clean(k,40)}: ${clean(v,180)}`).join('\n');
  const requirements=[company&&`Company: ${company}`,lp&&`Landing page: ${lp}`,ag&&`Google Ads ad group: ${ag}`,attribution&&`Attribution:\n${attribution}`].filter(Boolean).join('\n\n');
  const form=new URLSearchParams();
  form.set('action','elementor_pro_forms_send_form'); form.set('post_id','165'); form.set('form_id','800601b'); form.set('queried_id','165');
  form.set('referer_title','Google Ads Landing Page | YRD'); form.set('form_fields[field_1ebcfaa]',''); form.set('form_fields[name]',name);
  form.set('form_fields[Phone]',phone); form.set('form_fields[email]',email); form.set('form_fields[services]',service==='Implementation'?'Implementation':'Design');
  form.set('form_fields[Type]','Corporate'); form.set('form_fields[Area]',area); form.set('form_fields[Address]',location); form.set('form_fields[Requirements]',requirements);
  const controller=new AbortController(); const timer=setTimeout(()=>controller.abort(),12000);
  try{
    const up=await fetch('https://yr-d.com/wp-admin/admin-ajax.php',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded;charset=UTF-8','user-agent':'YRD Landing Lead Worker/3.0','referer':'https://yr-d.com/free-quote/'},body:form.toString(),signal:controller.signal});
    const result=await up.json().catch(()=>null);
    if(!up.ok||!result?.success) return json({ok:false,message:'We could not send your request. Please use WhatsApp or try again.'},502);
    return json({ok:true});
  }catch{return json({ok:false,message:'We could not send your request. Please use WhatsApp or try again.'},502)}finally{clearTimeout(timer)}
}
export default {async fetch(request,env){const url=new URL(request.url);if(url.pathname==='/ads/api/lead') return handleLead(request);return env.ASSETS.fetch(request)}};