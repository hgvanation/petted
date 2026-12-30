import {FormEvent,useState} from 'react'
import {Link,useNavigate,useParams} from 'react-router-dom'
import {X,Banknote,Check} from 'lucide-react'
import {useCart} from '../hooks/useCart'
import {CartList,Crumbs} from '../components/ui'
import {Customer,Method,METHODS,Order,Status,money,subtotal,total,read,write,readOrders} from '../utils/storage'
import {byId,SHIPPING_FEE} from '../data/products'
export function Cart(){
  const {items,clear}=useCart(),go=useNavigate(),sel=items.filter(i=>i.selected)
  return <div className="wrap"><div className="row"><Crumbs left last="Giỏ hàng"/><small>Đã chọn {String(sel.length).padStart(2,'0')} sản phẩm</small></div>
    {items.length?<><CartList items={items}/><div className="totals row"><h2>Tổng cộng: <span className="price">{money(subtotal(sel))}</span></h2><div className="actions"><button className="btn line" onClick={clear}>Xoá Tất Cả <X size={16}/></button><button className="btn yellow" disabled={!sel.length} onClick={()=>go('/checkout')}>Thanh Toán <Banknote size={16}/></button></div></div></>
    :<div className="empty"><p>Giỏ hàng đang trống.</p><Link className="btn blue" to="/products">Xem các gói</Link></div>}</div>
}
const fields:[keyof Customer,string,string,RegExp,string][]=[
['name','Họ và tên','text',/^.{2,}$/,'Vui lòng nhập họ tên.'],
['phone','Số điện thoại','tel',/^\+?\d{9,12}$/,'Số điện thoại gồm 9–12 chữ số.'],
['email','Email','email',/^[^\s@]+@[^\s@]+\.[^\s@]+$/,'Email chưa đúng định dạng.'],
['address','Địa chỉ','text',/^.{8,}$/,'Vui lòng nhập địa chỉ đầy đủ (ít nhất 8 ký tự).']]
const draft=():Customer=>{const e={name:'',phone:'',email:'',address:''};try{return{...e,...JSON.parse(sessionStorage.getItem('petted.customer')??'{}')}}catch{return e}}
export function Checkout(){
  const {items,remove}=useCart(),go=useNavigate(),sel=items.filter(i=>i.selected)
  const [method,setMethod]=useState<Method>('card'),[c,setC]=useState(draft),[err,setErr]=useState<Record<string,string>>({})
  if(!sel.length)return <div className="wrap empty"><p>Bạn chưa chọn sản phẩm nào để thanh toán.</p><Link className="btn blue" to="/cart">Về giỏ hàng</Link></div>
  const submit=(e:FormEvent)=>{e.preventDefault()
    const clean={name:c.name.trim(),phone:c.phone.replace(/[\s.-]/g,''),email:c.email.trim(),address:c.address.trim()}
    const bad=Object.fromEntries(fields.filter(f=>!f[3].test(clean[f[0]])).map(f=>[f[0],f[4]]));setErr(bad)
    if(Object.keys(bad).length){document.getElementById(Object.keys(bad)[0])?.focus();return}
    const status:Status=method==='cod'?'Pending':method==='bank'?'Awaiting Payment':'Confirmed'
    const order:Order={code:'PT-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,5).toUpperCase(),date:new Date().toISOString(),items:sel,customer:clean,method,total:total(sel),status}
    if(!write('petted.orders',[...readOrders(),order])){setErr({form:'Không lưu được đơn hàng trên trình duyệt này. Giỏ hàng vẫn được giữ nguyên.'});return}
    sessionStorage.removeItem('petted.customer');go('/order/'+order.code,{replace:true});remove(...sel.map(i=>i.key))}
  return <form className="wrap" onSubmit={submit} noValidate><Crumbs left last="Thanh toán"/><CartList items={sel} readOnly/>
    <h3>Thông tin khách hàng</h3><div className="fields">{fields.map(([k,label,type])=><label key={k}>{label}<input id={k} type={type} value={c[k]} aria-invalid={!!err[k]} onChange={e=>{const n={...c,[k]:e.target.value};setC(n);try{sessionStorage.setItem('petted.customer',JSON.stringify(n))}catch{/* bỏ qua */}}}/><span className="err">{err[k]}</span></label>)}</div>
    <h3>Phương thức thanh toán</h3>{(Object.keys(METHODS) as Method[]).map(m=><label className="radio" key={m}><input type="radio" name="m" checked={method===m} onChange={()=>setMethod(m)}/>{METHODS[m]}</label>)}
    {method==='cod'&&<p className="hint">Bạn thanh toán tiền mặt khi nhận dịch vụ. Petted sẽ liên hệ xác nhận.</p>}
    {method==='bank'&&<p className="hint">Chế độ demo: chưa có tài khoản nhận tiền. Vui lòng không chuyển khoản; đơn ở trạng thái chờ thanh toán.</p>}
    {method==='card'&&<><p className="hint">Chế độ demo: các ô thẻ bị khoá, không thu thập dữ liệu thẻ và không trừ tiền.</p><div className="fields">{['Name on card','Card Number','Expiration date','CVV'].map(l=><label key={l}>{l}<input disabled placeholder="Demo – không cần nhập"/></label>)}</div></>}
    <p className="row big"><span>Tạm tính</span><span>{money(subtotal(sel))}</span></p><p className="row big"><span>Phí vận chuyển</span><span>{SHIPPING_FEE?money(SHIPPING_FEE):'Miễn phí'}</span></p>
    <p className="err" role="alert">{err.form}</p>
    <div className="totals row"><h2>Tổng cộng: <span className="price">{money(total(sel))}</span></h2><div className="actions"><Link className="btn line" to="/cart">Trở Lại <X size={16}/></Link><button className="btn yellow">Xác Nhận <Check size={16}/></button></div></div></form>
}
const next:Record<Status,string>={Pending:'Petted sẽ gọi để xác nhận lịch tiếp nhận. Thanh toán khi nhận dịch vụ.','Awaiting Payment':'Đơn đang chờ thanh toán. Đây là demo, vui lòng không chuyển tiền.',Confirmed:'Đơn demo đã xác nhận. Không có khoản tiền nào bị trừ.',Cancelled:'Đơn đã được huỷ.'}
export function OrderPage(){
  const {code}=useParams(),[orders,setOrders]=useState(readOrders),o=orders.find(x=>x.code===code)
  if(!o)return <div className="wrap empty"><p>Không tìm thấy đơn hàng này trên trình duyệt của bạn.</p><Link className="btn blue" to="/">Về trang chủ</Link></div>
  const cancel=()=>{const n=orders.map(x=>x.code===code?{...x,status:'Cancelled' as Status}:x);if(write('petted.orders',n))setOrders(n)}
  return <div className="wrap order"><h1 className="script" style={{background:'#D6FDCC'}}>{o.status==='Cancelled'?'Đã huỷ đơn':'Đặt hàng thành công'}</h1>
    <h2>Mã đơn: <span className="price">{o.code}</span></h2><p>Trạng thái: <b>{o.status}</b>. {next[o.status]}</p>
    <ul>{o.items.map(i=><li key={i.key}>{byId(i.id)!.name} ({i.weight}, {i.seed}): {money(byId(i.id)!.price)}</li>)}</ul>
    <p>Tổng tiền: <b>{money(o.total)}</b><br/>Phương thức: {METHODS[o.method]}<br/>Khách hàng: {o.customer.name}, {o.customer.phone}, {o.customer.email}<br/>Địa chỉ: {o.customer.address}</p>
    <div className="actions"><Link className="btn line" to="/">Trang chủ</Link><Link className="btn blue" to="/products">Tiếp tục mua hàng</Link>{o.status!=='Cancelled'&&<button className="btn yellow" onClick={cancel}>Huỷ đơn</button>}</div></div>
}
export function Account(){const o=readOrders();return <div className="wrap order"><h2>Đơn hàng của tôi</h2><p>Chỉ lưu trên trình duyệt này.</p>{o.length?<ul>{o.slice().reverse().map(x=><li key={x.code}><Link to={'/order/'+x.code}><u>{x.code}</u></Link>: {money(x.total)}, {x.status}</li>)}</ul>:<p>Chưa có đơn hàng nào.</p>}</div>}
