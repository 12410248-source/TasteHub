import React, {useState, useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {menu} from './menu';
import './style.css';
const pages=['Home','About','Menu','Cart','Order Tracking','Contact'];
const slug=p=>p.toLowerCase().replaceAll(' ','-');
const money=n=>'$'+n.toFixed(2);
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key)) ?? fallback;}catch{return fallback;}}
function App(){
 const [page,setPage]=useState(location.hash.slice(1)||'home');
 const [cart,setCart]=useState(()=>read('taste-cart',{}));
 const [order,setOrder]=useState(()=>read('taste-order',null));
 const [category,setCategory]=useState('All');
 const [search,setSearch]=useState('');
 const [sent,setSent]=useState(false);
 useEffect(()=>{const change=()=>{setPage(location.hash.slice(1)||'home');window.scrollTo(0,0);};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change);},[]);
 useEffect(()=>{localStorage.setItem('taste-cart',JSON.stringify(cart));},[cart]);
 useEffect(()=>{localStorage.setItem('taste-order',JSON.stringify(order));},[order]);
 const items=menu.filter(item=>cart[item.id]>0);
 const count=items.reduce((sum,item)=>sum+cart[item.id],0);
 const total=items.reduce((sum,item)=>sum+item.price*cart[item.id],0);
 function changeQuantity(id,amount){setCart(old=>({...old,[id]:Math.max(0,(old[id]||0)+amount)}));}
 function checkout(){if(!count)return;setOrder({id:Date.now().toString().slice(-8),total,items:items.map(i=>({name:i.name,quantity:cart[i.id]})),stage:0});setCart({});location.hash='order-tracking';}
 const card=item=><article className="food" key={item.id}><div className="food-icon" aria-hidden="true">{item.icon}</div><div className="food-body"><h3>{item.name}</h3><p>{item.description}</p><div className="flex justify-between items-center gap-2"><strong>{money(item.price)}</strong><button onClick={()=>changeQuantity(item.id,1)}>Add to cart</button></div></div></article>;
 return <><header><a className="brand" href="#home">Taste<span>Hub</span></a><nav aria-label="Main navigation">{pages.map(p=><a key={p} href={'#'+slug(p)} aria-current={page===slug(p)?'page':undefined}>{p}{p==='Cart'?' ('+count+')':''}</a>)}</nav></header><main>
 {page==='home'&&<><section className="hero"><div><p className="eyebrow">FRESH FOOD • EASY ORDERING</p><h1>Good food.<br/>Great moments.</h1><p>Choose your favorites and build your meal in a few clicks.</p><a className="button" href="#menu">Explore our menu</a></div><div className="hero-art" aria-hidden="true">🍔 🍟</div></section><h2>Popular choices</h2><div className="food-grid">{[menu[0],menu[2],menu[4]].map(card)}</div></>}
 {page==='about'&&<section className="panel"><h1>About TasteHub</h1><p>TasteHub is a fictional casual restaurant serving burgers, pizza, sides and drinks. Our website makes browsing and ordering simple.</p><h2>How it works</h2><p>Browse the menu, add your favorites to the cart, review your order and follow its progress in the demo tracker.</p><p>This is a student frontend project. No real food orders or payments are processed.</p></section>}
 {page==='menu'&&<><h1>Our menu</h1><label htmlFor="search">Search meals</label><input id="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name"/><div className="filters">{['All','Burgers','Pizza','Sides','Drinks'].map(c=><button key={c} className={category===c?'':'secondary'} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="food-grid">{menu.filter(i=>(category==='All'||i.category===category)&&i.name.toLowerCase().includes(search.toLowerCase())).map(card)}</div>{!menu.some(i=>(category==='All'||i.category===category)&&i.name.toLowerCase().includes(search.toLowerCase()))&&<p>No matching meals.</p>}</>}
 {page==='cart'&&<section className="panel"><h1>Your cart</h1>{!count?<p>Your cart is empty. <a href="#menu">Browse the menu.</a></p>:<>{items.map(i=><div className="cart-row" key={i.id}><div><strong>{i.name}</strong><p>{money(i.price)} each</p></div><div className="flex items-center gap-2"><button aria-label={'Decrease '+i.name} onClick={()=>changeQuantity(i.id,-1)}>−</button><span>{cart[i.id]}</span><button aria-label={'Increase '+i.name} onClick={()=>changeQuantity(i.id,1)}>+</button></div><strong>{money(i.price*cart[i.id])}</strong><button className="secondary" onClick={()=>changeQuantity(i.id,-cart[i.id])}>Remove</button></div>)}<h2>Total: {money(total)}</h2><button onClick={checkout}>Place demo order</button></>}</section>}
 {page==='order-tracking'&&<section className="panel"><h1>Order tracking</h1>{!order?<p>No order yet. <a href="#menu">Start an order.</a></p>:<><p>Order #{order.id} · {money(order.total)}</p>{order.items.map(i=><p key={i.name}>{i.quantity} × {i.name}</p>)}<ol className="steps">{['Order received','Preparing your meal','Ready for pickup'].map((s,i)=><li key={s} className={i<=order.stage?'done':''}>{s}{i===order.stage?' (current)':''}</li>)}</ol><p>This is a simulated order status.</p><button disabled={order.stage===2} onClick={()=>setOrder({...order,stage:order.stage+1})}>Advance demo status</button></>}</section>}
 {page==='contact'&&<section className="panel"><h1>Contact us</h1><p>Send a sample message using the form below.</p><form onSubmit={e=>{e.preventDefault();setSent(true);e.currentTarget.reset();}}><label>Name<input required name="name"/></label><label>Email<input required type="email" name="email"/></label><label>Message<textarea required name="message" rows="5"/></label><button>Submit demo message</button></form>{sent&&<p role="status">Form validated successfully. No message was sent to a server.</p>}</section>}
 {!pages.some(p=>slug(p)===page)&&<p>Page not found. <a href="#home">Return home</a></p>}
 </main><footer>TasteHub · Restaurant ordering demo · CSCI426</footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
