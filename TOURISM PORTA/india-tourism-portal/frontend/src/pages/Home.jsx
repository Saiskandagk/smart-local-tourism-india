import {useEffect,useState} from 'react';
const API='http://localhost:8080/api';
const REGIONS=['All','North','South','East','West','Central','North-East'];
const CATS=['All','Heritage','Religious','Hill Station','Beach','Waterfall & Lake','Wildlife','Nature','City'];
const FALLBACK=[{id:1,name:'Taj Mahal',areaName:'Uttar Pradesh',region:'North',category:'Heritage'},{id:2,name:'Hampi',areaName:'Karnataka',region:'South',category:'Heritage'},{id:3,name:'Goa Beaches',areaName:'Goa',region:'West',category:'Beach'},{id:4,name:'Kaziranga National Park',areaName:'Assam',region:'North-East',category:'Wildlife'}];
export default function Home(){
  const [places,setPlaces]=useState([]);const [areas,setAreas]=useState([]);
  const [q,setQ]=useState('');const [cat,setCat]=useState('All');const [region,setRegion]=useState('All');const [area,setArea]=useState('');
  const [offline,setOffline]=useState(false);
  useEffect(()=>{fetch(`${API}/areas`).then(r=>r.json()).then(setAreas).catch(()=>{})},[]);
  const load=()=>{const p=new URLSearchParams();
    if(q.trim())p.set('q',q.trim());if(cat!=='All')p.set('category',cat);if(region!=='All')p.set('region',region);if(area)p.set('area',area);
    fetch(`${API}/places?${p}`).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{setPlaces(d);setOffline(false)})
    .catch(()=>{setOffline(true);setPlaces(FALLBACK.filter(x=>(cat==='All'||x.category===cat)&&(region==='All'||x.region===region)&&(!area||x.areaName===area)&&x.name.toLowerCase().includes(q.trim().toLowerCase())))})};
  useEffect(load,[cat,region,area]);
  const chip=(on)=>`px-4 py-1 rounded-full border text-sm ${on?'bg-brand-blue text-white':'bg-white'}`;
  return(<main id="home">
    <section className="bg-gradient-to-br from-brand-green via-teal-700 to-brand-blue text-white py-24 px-4 text-center"
      style={{backgroundImage:"linear-gradient(rgba(22,101,52,.75),rgba(3,105,161,.75)),url('/images/hero.jpg')",backgroundSize:'cover',backgroundPosition:'center'}}>
      <h1 className="text-3xl md:text-5xl font-extrabold">EXPLORE INDIA – DISCOVER BEAUTIFUL DESTINATIONS</h1>
      <p className="mt-4 max-w-2xl mx-auto">Discover incredible places, experience local culture, explore hidden destinations and support local tourism businesses.</p>
      <form onSubmit={e=>{e.preventDefault();load()}} className="mt-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-2">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by destination, city or state…" className="flex-1 px-5 py-3 rounded-full text-slate-800 outline-none"/>
        <select value={area} onChange={e=>setArea(e.target.value)} className="px-4 py-3 rounded-full text-slate-800" aria-label="State or UT">
          <option value="">All states & UTs</option>{areas.map(a=><option key={a.name} value={a.name}>{a.name}{a.type==='UT'?' (UT)':''}</option>)}</select>
        <button className="bg-brand-blue px-6 py-3 rounded-full font-semibold hover:bg-sky-800">Search</button>
      </form>
      <a href="#places" className="inline-block mt-6 bg-white text-brand-green font-bold px-6 py-3 rounded-full hover:scale-105 transition">Explore India</a>
    </section>
    <section id="places" className="max-w-6xl mx-auto px-4 py-14">
      <h2 className="text-2xl font-bold text-brand-green mb-4">Popular Destinations</h2>
      <div className="flex flex-wrap gap-2 mb-3">{REGIONS.map(r=><button key={r} onClick={()=>setRegion(r)} className={chip(region===r)}>{r==='All'?'All regions':r}</button>)}</div>
      <div className="flex flex-wrap gap-2 mb-6">{CATS.map(c=><button key={c} onClick={()=>setCat(c)} className={chip(cat===c)}>{c}</button>)}</div>
      {offline&&<p className="mb-4 text-sm text-amber-700">Backend not reachable – showing a few built-in samples.</p>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {places.map(p=>(<article key={p.id} className="card rounded-2xl overflow-hidden border bg-white">
          <div className="h-44 bg-gradient-to-br from-emerald-400 to-sky-500" style={p.imageUrl?{backgroundImage:`url(${p.imageUrl})`,backgroundSize:'cover',backgroundPosition:'center'}:{}}/>
          <div className="p-4"><span className="text-xs bg-emerald-100 text-brand-green px-2 py-1 rounded-full">{p.category}</span>
            <h3 className="font-semibold text-lg mt-2">{p.name}</h3><p className="text-sm text-brand-blue">{p.areaName} · {p.region}</p>
            <p className="text-xs mt-2 text-slate-500">Entry fee & timings: not yet verified (sample data)</p></div></article>))}
        {!places.length&&<p>No destinations found.</p>}
      </div>
    </section>
  </main>);
}
