import {useEffect,useState} from 'react'
import {Link,NavLink,Outlet,useLocation,useNavigate} from 'react-router-dom'
import {Search,CircleUserRound,ShoppingCart,Menu,Facebook,Instagram} from 'lucide-react'
import {useCart} from '../hooks/useCart'
import {img} from './ui'
const nav=[['/','Home','#FFCDDB'],['/about','About us','#FFF8C0'],['/products','Products','#CFEBFF'],['/contact','Contact','#EADAFF']]
export default function Layout(){
  const {items}=useCart(),{pathname}=useLocation(),go=useNavigate()
  const [menu,setMenu]=useState(false),[search,setSearch]=useState(false)
  useEffect(()=>{scrollTo(0,0);setMenu(false);setSearch(false)},[pathname])
  const shop=/^\/(cart|checkout)/.test(pathname)
  return <><header>
    <button className="icon burger" onClick={()=>setMenu(!menu)} aria-label="Menu"><Menu/></button>
    <nav className={menu?'open':''}>{nav.map(([to,t,c])=><NavLink key={to} to={to} end={to==='/'} style={({isActive})=>({background:isActive||(shop&&to==='/products')?c:''})}>{t}</NavLink>)}</nav>
    <Link to="/" className="logo"><img src={img('logo')} alt="Petted – Pet Memorial Service"/></Link>
    <div className="tools">
      <button className="icon" onClick={()=>setSearch(!search)} aria-label="Tìm kiếm"><Search/></button>
      <Link to="/account" aria-label="Đơn hàng của tôi"><CircleUserRound/></Link>
      <Link to="/cart" aria-label="Giỏ hàng" className="bag"><ShoppingCart/>{items.length>0&&<em>{items.length}</em>}</Link>
    </div>
    {search&&<form className="search" onSubmit={e=>{e.preventDefault();go('/products?q='+encodeURIComponent(new FormData(e.currentTarget).get('q') as string));setSearch(false)}}><input name="q" autoFocus placeholder="Tìm gói dịch vụ…"/><button className="btn blue">Tìm</button></form>}
  </header>
  <main><Outlet/></main>
  <footer><Link to="/"><img src="/img/logo-white.svg" alt="Petted" width="300"/></Link>
    <div><a href="https://facebook.com" aria-label="Facebook"><Facebook/></a><a href="https://instagram.com" aria-label="Instagram"><Instagram/></a><a href="https://x.com" aria-label="X">𝕏</a></div>
    <nav>{[['/','Home'],['/about','About Us'],['/products','Products'],['/contact','Contact'],['/terms','Terms and Conditions'],['/cookies','Cookie Policy']].map(([to,t])=><Link key={to} to={to}>{t}</Link>)}</nav>
  </footer></>
}
