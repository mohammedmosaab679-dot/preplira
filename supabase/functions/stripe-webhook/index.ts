// Disable JWT verification for this function; Stripe verifies the signature itself.
import Stripe from 'npm:stripe@17.7.0';
import {createClient} from 'npm:@supabase/supabase-js@2';
const stripe=new Stripe(Deno.env.get('STRIPE_SECRET_KEY')!);
const admin=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
async function syncSubscription(s:Stripe.Subscription){
  let userId=s.metadata?.user_id;
  if(!userId){const {data}=await admin.from('pro_subscriptions').select('user_id').eq('stripe_customer_id',String(s.customer)).maybeSingle();userId=data?.user_id;}
  if(!userId)throw new Error('Subscription has no matching user');
  const {error}=await admin.from('pro_subscriptions').upsert({user_id:userId,stripe_customer_id:String(s.customer),stripe_subscription_id:s.id,status:s.status,current_period_end:new Date(s.current_period_end*1000).toISOString(),updated_at:new Date().toISOString()});
  if(error)throw error;
}
Deno.serve(async req=>{
  if(req.method!=='POST')return new Response('Method not allowed',{status:405});
  const signature=req.headers.get('stripe-signature');if(!signature)return new Response('Signature required',{status:400});
  let event:Stripe.Event;
  try {event=await stripe.webhooks.constructEventAsync(await req.text(),signature,Deno.env.get('STRIPE_WEBHOOK_SECRET')!);}
  catch {return new Response('Invalid signature',{status:400})}
  try{
    if(event.type==='checkout.session.completed'){
      const session=event.data.object as Stripe.Checkout.Session;
      if(session.mode==='subscription'&&session.subscription){await syncSubscription(await stripe.subscriptions.retrieve(String(session.subscription)));}
    }
    if(event.type==='customer.subscription.created'||event.type==='customer.subscription.updated'||event.type==='customer.subscription.deleted')await syncSubscription(event.data.object as Stripe.Subscription);
    return new Response('ok',{status:200});
  }catch(err){console.error(err);return new Response('Temporary database failure; Stripe should retry',{status:500})}
});
