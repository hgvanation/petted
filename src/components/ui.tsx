import {Link} from 'react-router-dom'
import {ReactNode} from 'react'
import {ChevronRight,X} from 'lucide-react'
import {Item,money} from '../utils/storage'
import {byId,Product} from '../data/products'
import {useCart} from '../hooks/useCart'
export const img=(n:string)=>`/img/${n}.webp`
export const Title=({children,c,as:H='h2'}:{children:ReactNode;c:string;as?:'h1'|'h2'})=><H className="script" style={{background:c}}>{children}</H>
export const Chip=({p}:{p:Product})=><span className="chip" style={{color:p.color}}>{p.chip}</span>
export const Crumbs=({last,left}:{last:string;left?:boolean})=><nav className={'crumbs'+(left?' left':'')}><i><ChevronRight size={18}/></i><Link to="/">Trang chủ</Link><ChevronRight size={16}/><Link to="/products">Products</Link><ChevronRight size={16}/><span>{last}</span></nav>
export const ContactBlock=()=><section className="contact-block"><img className="torn" src={img('torn')} alt=""/>
  <div className="paper">
    <figure className="pola a"><img src={img('catdog')} alt="Chó và mèo"/><img className="deco" src={img('clip-navy')} alt=""/></figure>
    <div><Title c="#EADAFF">Contact Us</Title><a style={{background:'#FFF8C0'}} href="tel:+9652759735">Phone: +9652759735</a><a style={{background:'#CFEBFF'}} href="https://Petted.com.vn">Website: Petted.com.vn</a></div>
    <figure className="pola b"><img src={img('bird')} alt="Vẹt con"/><img className="deco" src={img('pin')} alt=""/></figure>
  </div></section>
export function CartList({items,readOnly}:{items:Item[];readOnly?:boolean}){
  const {toggle,remove}=useCart()
  return <ul className="cart">{items.map(i=>{const p=byId(i.id)!;return <li key={i.key}>
    <img src={img(p.card==='kitten'?'mid':p.image)} alt={p.name}/>
    <div><h3>{p.name}</h3><p>{p.intro}</p><p className="opt">{i.weight}, {i.seed}</p><b className="price">{money(p.price)}</b></div>
    <aside><Chip p={p}/>{!readOnly&&<><input type="checkbox" checked={i.selected} onChange={()=>toggle(i.key)} aria-label={'Chọn '+p.name}/><button className="icon" onClick={()=>remove(i.key)} aria-label={'Xoá '+p.name}><X size={18}/></button></>}</aside>
  </li>})}</ul>
}
