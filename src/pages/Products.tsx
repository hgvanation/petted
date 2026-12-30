import {useState} from 'react'
import {Link,Navigate,useNavigate,useParams,useSearchParams} from 'react-router-dom'
import {ArrowRight,ShoppingCart,ShoppingBag} from 'lucide-react'
import {products,byId,Product,WEIGHTS,SEEDS} from '../data/products'
import {Title,Chip,Crumbs,ContactBlock,img} from '../components/ui'
import {useCart} from '../hooks/useCart'
import {money} from '../utils/storage'
export function Products(){
  const q=(useSearchParams()[0].get('q')??'').toLowerCase()
  const list=products.filter(p=>(p.name+p.intro+p.chip).toLowerCase().includes(q))
  return <><section className="center"><Title as="h1" c="#CFEBFF">Package</Title><p className="lead">We offer beautiful and affordable options of pet cremation services when your beloved pet passed away.</p>
    {!list.length&&<p>Không tìm thấy gói phù hợp. <Link to="/products"><u>Xem tất cả</u></Link></p>}</section>
    {list.map(p=><article className="pack" key={p.id}><img src={img(p.card)} alt={p.name}/><div><Title c={p.tag}>{p.name}</Title><p><strong>{p.intro}</strong></p><ul>{p.bullets.map(b=><li key={b}>{b}</li>)}</ul><div className="row"><Chip p={p}/><Link className="btn blue" to={p.id}>Chi Tiết <ArrowRight size={16}/></Link></div></div></article>)}
    <ContactBlock/></>
}
function View({p}:{p:Product}){
  const [w,setW]=useState(WEIGHTS[0]),[s,setS]=useState(SEEDS[0]),[msg,setMsg]=useState('')
  const {add}=useCart(),go=useNavigate()
  const pick=(label:string,list:string[],v:string,set:(x:string)=>void)=><><h3>{label}</h3><div className="picks">{list.map(x=><button key={x} aria-pressed={x===v} onClick={()=>{set(x);setMsg('')}}>{x}</button>)}</div></>
  return <><Crumbs last={p.name}/><section className="detail"><figure><img src={img(p.image)} alt={p.name}/></figure><div>
    <div className="row"><Title as="h1" c={p.tag}>{p.name}</Title><Chip p={p}/></div><p>{p.intro}</p><ul>{p.bullets.map(b=><li key={b}>{b}</li>)}</ul>
    {pick('Cân Nặng của bé:',WEIGHTS,w,setW)}{pick('Chọn Hạt Giống:',SEEDS,s,setS)}
    <b className="price">{money(p.price)}</b>
    <div className="actions"><button className="btn blue" onClick={()=>setMsg(add(p.id,w,s)?'Đã thêm vào giỏ hàng.':'Lựa chọn này đã có trong giỏ hàng.')}>Bỏ Giỏ Hàng <ShoppingCart size={16}/></button><button className="btn yellow" onClick={()=>{add(p.id,w,s,true);go('/checkout')}}>Đặt Ngay <ShoppingBag size={16}/></button></div>
    <p role="status">{msg&&<>{msg} <Link to="/cart"><u>Xem giỏ hàng</u></Link></>}</p></div></section>
    <section className="info"><h3>Thông tin chi tiết</h3><h4>Mô tả mở đầu:</h4><blockquote>{p.quote}</blockquote><h4>Chi tiết dịch vụ & Hạng mục bàn giao</h4><ul>{p.details.map(([t,sub])=><li key={t}>{t}{sub.length>0&&<ul>{sub.map(x=><li key={x}>{x}</li>)}</ul>}</li>)}</ul></section>
    <ContactBlock/></>
}
export function Detail(){const p=byId(useParams().id);return p?<View key={p.id} p={p}/>:<Navigate to="/products" replace/>}
