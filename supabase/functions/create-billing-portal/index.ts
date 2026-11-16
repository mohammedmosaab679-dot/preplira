import Stripe from 'npm:stripe@17.7.0';
import {createClient} from 'npm:@supabase/supabase-js@2';
const stripe=new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!);
async function handle(req:Request):Promise<Response>{
  if(req.method!=='POST')return new Response('Method not allowed',{status:405});
  const bearer=req.headers.get('Authorization');if(!bearer)return new Response('Authentication required',{status:401});
  const client=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_ANON_KEY')!,{global:{headers:{Authorization:bearer}}});
  const {data:{user}}=await client.auth.getUser();if(!user)return new Response('Invalid session',{status:401});
  const {data}=await client.from('pro_subscriptions').select('stripe_customer_id').eq('user_id',user.id).maybeSingle();
  if(!data?.stripe_customer_id)return new Response('No billing customer',{status:404});
  const portal=await stripe.billingPortal.sessions.create({customer:data.stripe_customer_id,return_url:`${Deno.env.get('PUBLIC_SITE_URL')??'https://thesatenglishlab.com'}/pro`});
  return Response.json({url:portal.url});
}
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS'};
Deno.serve(async req=>{if(req.method==='OPTIONS')return new Response('ok',{headers:cors});const res=await handle(req);Object.entries(cors).forEach(([k,v])=>res.headers.set(k,v));return res;});
