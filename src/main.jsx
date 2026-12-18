import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ShoppingBag, ArrowUpRight, Plus, Minus, X, Heart, Instagram, MessageCircle, Cookie, ChevronDown, Sparkles, Menu } from 'lucide-react';
import './style.css';

// Replace this with the Treatora order number in international format, without + or spaces.
const WHATSAPP_NUMBER = '918309979789';
const INSTAGRAM_URL = 'https://www.instagram.com/treatoracookies/';

const products = [
  { id:'chocolate', name:'Chocolate Callet', tag:'The gooey favourite', description:'Soft, gooey and loaded with melting chocolate.', image:'/images/chocolate-callet.webp', two:249, four:399, accent:'choco', note:'A little molten moment' },
  { id:'kunafa', name:'Pistachio Kunafa', tag:'A little extra magic', description:'Creamy pistachio with a surprise crunch of kunafa.', image:'/images/pistachio-kunafa.webp', two:299, four:459, accent:'pistachio', note:'Our signature indulgence' },
  { id:'sugar', name:'Sugar Cookie', tag:'Simple. But never ordinary.', description:'Soft, buttery and sweet in all the right ways.', image:'/images/sugar-cookie.webp', two:169, four:269, accent:'sugar', note:'A timeless little treat' },
  { id:'oatmeal', name:'Oatmeal Raisin', tag:'The cosy classic', description:'A chewy classic packed with hearty oats and juicy raisins.', image:'/images/oatmeal-raisin.webp', two:189, four:329, accent:'oatmeal', note:'Comfort in every bite' },
];

function App(){
  const [cart,setCart]=useState([]); const [cartOpen,setCartOpen]=useState(false); const [mobileMenu,setMobileMenu]=useState(false); const [activeFilter,setActiveFilter]=useState('All treats');
  const totalItems=cart.reduce((s,i)=>s+i.qty,0); const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const add=(p,size)=>{const price=size===2?p.two:p.four;const key=p.id+'-'+size;setCart(old=>{const found=old.find(i=>i.key===key);return found?old.map(i=>i.key===key?{...i,qty:i.qty+1}:i):[...old,{key,id:p.id,name:p.name,size,price,qty:1}]});setCartOpen(true)};
  const change=(key,delta)=>setCart(old=>old.map(i=>i.key===key?{...i,qty:i.qty+delta}:i).filter(i=>i.qty>0));
  const orderMessage=()=>{if(!cart.length)return;const lines=cart.map(i=>`• ${i.name} — Box of ${i.size} × ${i.qty}: ₹${i.price*i.qty}`).join('\n');const msg=`Hello Treatora Cookies! I'd like to place an order:\n\n${lines}\n\nTotal: ₹${total}\n\nPlease confirm availability and delivery details.`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer')};
  const filtered=useMemo(()=>activeFilter==='All treats'?products:products.filter(p=>p.id===activeFilter),[activeFilter]);
  return <>
    <div className="announcement"><span>Freshly baked happiness, packed with love</span><span className="announcement-dot">✦</span><span>Orders open on WhatsApp</span></div>
    <header className="header">
      <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={()=>setMobileMenu(!mobileMenu)}><Menu size={21}/></button>
      <a href="#home" className="wordmark"><img src="/images/treatora-logo.webp" alt="Treatora Cookies — The Art of One More"/></a>
      <nav className={mobileMenu?'nav nav-open':'nav'}><a href="#shop" onClick={()=>setMobileMenu(false)}>The menu</a><a href="#story" onClick={()=>setMobileMenu(false)}>Our little story</a><a href="#order" onClick={()=>setMobileMenu(false)}>How to order</a></nav>
      <button className="cart-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/><span>Bag</span><b>{totalItems}</b></button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span className="eyebrow-line"/> BAKED TO MAKE YOU SMILE <span className="eyebrow-line"/></div>
          <h1>The art of<br/><em>one more.</em></h1>
          <p>One more bite. One more little moment. One more reason to make today sweeter.</p>
          <a className="primary-btn" href="#shop">Pick your treat <ArrowUpRight size={17}/></a>
          <div className="hero-note"><span className="tiny-heart">♥</span> Small joys, baked fresh.</div>
        </div>
        <div className="hero-visual">
          <div className="hero-glow"/><img className="hero-logo" src="/images/treatora-logo.webp" alt="Treatora Cookies logo"/>
          <div className="hero-sticker"><span>BAKED</span><b>with</b><span>LOVE ♥</span></div>
          <div className="hero-caption">A little box of<br/>happiness awaits.</div>
        </div>
        <div className="hero-bottom"><span>01 / MADE FOR THE MOMENT</span><span>SCROLL TO GET A LITTLE SWEETER ↓</span></div>
      </section>

      <section className="intro-strip" id="story"><div className="intro-mark">T.</div><p>Not just cookies. <em>A mood, a moment, a memory.</em> Made for slow afternoons, thoughtful gifting and the beautiful habit of reaching for one more.</p><span className="intro-spark">✳</span></section>

      <section className="shop-section" id="shop">
        <div className="section-heading"><div><div className="eyebrow left">THE GOOD STUFF</div><h2>Pick your <em>treat.</em></h2></div><p>Four little reasons<br/>to fall in love.</p></div>
        <div className="filter-row">{['All treats','chocolate','kunafa','sugar','oatmeal'].map((f)=><button key={f} className={activeFilter===f?'filter active':'filter'} onClick={()=>setActiveFilter(f)}>{f==='All treats'?f:products.find(p=>p.id===f).name}</button>)}</div>
        <div className="product-grid">{filtered.map((p,index)=><article className={`product-card ${p.accent}`} key={p.id} style={{'--delay':`${index*90}ms`}}>
          <div className="product-photo"><span className="product-number">0{products.findIndex(x=>x.id===p.id)+1}</span><img src={p.image} alt={p.name}/><span className="photo-spark">✳</span></div>
          <div className="product-info"><div className="product-kicker">{p.tag}</div><h3>{p.name}</h3><p>{p.description}</p><div className="price-options"><button onClick={()=>add(p,2)}><span>Box of 2</span><strong>₹{p.two}</strong><Plus size={15}/></button><button onClick={()=>add(p,4)}><span>Box of 4</span><strong>₹{p.four}</strong><Plus size={15}/></button></div><div className="product-foot"><span>{p.note}</span><Heart size={15}/></div></div>
        </article>)}</div>
        <div className="shop-note"><Cookie size={18}/> Tap a box size to add it to your bag. We'll take you to WhatsApp to confirm your order.</div>
      </section>

      <section className="feature-section"><div className="feature-image"><img src="/images/kunafa-cookie.webp" alt="Pistachio kunafa cookies topped with pistachio"/><span className="image-label">A SIGNATURE KIND OF CRUNCH</span></div><div className="feature-copy"><div className="eyebrow left">A LITTLE SOMETHING SPECIAL</div><h2>Unexpectedly<br/><em>delicious.</em></h2><p>A soft cookie, a creamy pistachio centre and that unmistakable kunafa crunch. Some treats are made to be remembered.</p><a href="#shop" className="text-link">Meet the Pistachio Kunafa <ArrowUpRight size={16}/></a><div className="feature-seal">TREAT<br/><b>YOURSELF</b><span>✦</span></div></div></section>

      <section className="bite-section"><div className="bite-copy"><div className="eyebrow left">THE LITTLE DETAILS</div><h2>Made for<br/><em>the in-between.</em></h2><p>That first coffee. The post-lunch craving. The “just because” kind of day. Treatora belongs in all of them.</p><div className="bite-points"><span><i>01</i> Comfort in every bite</span><span><i>02</i> A treat worth sharing</span><span><i>03</i> Never just one more</span></div></div><div className="bite-image"><img src="/images/cookie-cross-sections.webp" alt="A selection of cookies showing their soft and gooey centres"/><div className="bite-roundel">SOFT<br/>IN THE<br/>MIDDLE</div></div></section>

      <section className="order-section" id="order"><div className="order-ornament">✳</div><div className="eyebrow">YOUR NEXT FAVOURITE IS A MESSAGE AWAY</div><h2>Good things<br/>come in <em>boxes.</em></h2><p>Choose your cookies, add them to your bag and send your order straight to us on WhatsApp. We'll confirm the details with you.</p><button className="primary-btn order-cta" onClick={()=>setCartOpen(true)}>Build your box <ShoppingBag size={17}/></button><div className="order-bottom">THE TREATORA PROMISE <span>♥</span> THE ART OF ONE MORE</div></section>
    </main>

    <footer className="footer"><a href="#home" className="footer-brand">TREAT<span>ORA</span><small>COOKIES</small></a><p>For the love of one more.</p><div className="footer-links"><a href="#shop">Menu</a><a href="#story">Our story</a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a></div><div className="copyright">© 2026 Treatora Cookies. Made with a little extra love.</div></footer>

    <button className="whatsapp-float" onClick={()=>window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Treatora Cookies! I would like to know more about placing an order.')}`,'_blank','noopener,noreferrer')} aria-label="Chat with Treatora on WhatsApp"><MessageCircle size={20}/><span>Chat with us</span></button>

    {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="cart-drawer"><div className="cart-head"><div><div className="eyebrow left">YOUR LITTLE HAPPY PLACE</div><h2>Your <em>bag.</em></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)} aria-label="Close cart"><X/></button></div>
      {cart.length===0?<div className="empty-cart"><div className="empty-cookie">🍪</div><h3>A little room for sweetness.</h3><p>Your bag is waiting for its first treat.</p><button className="primary-btn" onClick={()=>setCartOpen(false)}>Explore the menu <ArrowUpRight size={16}/></button></div>:<><div className="cart-items">{cart.map(i=><div className="cart-item" key={i.key}><div className="cart-thumb"><img src={products.find(p=>p.id===i.id).image} alt=""/></div><div className="cart-item-info"><h4>{i.name}</h4><span>Box of {i.size} · ₹{i.price}</span><div className="qty-control"><button onClick={()=>change(i.key,-1)} aria-label="Decrease quantity"><Minus size={13}/></button><b>{i.qty}</b><button onClick={()=>change(i.key,1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div><strong className="line-total">₹{i.price*i.qty}</strong></div>)}</div><div className="cart-summary"><div className="subtotal"><span>Subtotal</span><strong>₹{total}</strong></div><p>Delivery charges, if any, will be confirmed on WhatsApp.</p><button className="primary-btn checkout-btn" onClick={orderMessage}>Order on WhatsApp <ArrowUpRight size={17}/></button><button className="continue-btn" onClick={()=>setCartOpen(false)}>Continue picking treats</button></div></>}
    </aside></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
