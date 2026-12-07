import {useState} from 'react';
const links=['Home','Places','Homestays','Guides','Packages','Food','Gallery','Map','Weather'];
export default function Navbar(){
  const [open,setOpen]=useState(false);
  return(<nav className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow">
    <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
      <a href="#home" className="font-bold text-brand-green text-lg">🌿 Karnataka Tourism</a>
      <button className="md:hidden text-2xl" aria-label="Menu" onClick={()=>setOpen(!open)}>☰</button>
      <ul className={`${open?'flex':'hidden'} md:flex absolute md:static top-full left-0 right-0 flex-col md:flex-row gap-4 bg-white md:bg-transparent p-4 md:p-0 text-sm font-medium`}>
        {links.map(l=><li key={l}><a className="hover:text-brand-blue" href={`#${l.toLowerCase()}`} onClick={()=>setOpen(false)}>{l}</a></li>)}
        <li><a href="#login" className="bg-brand-blue text-white px-4 py-2 rounded-full">Login</a></li>
      </ul>
    </div></nav>);
}
