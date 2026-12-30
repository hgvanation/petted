import {useState} from 'react'
import {ArrowRight} from 'lucide-react'
import {Title,img} from '../components/ui'
export default function Contact(){
  const [msg,setMsg]=useState('')
  return <section className="contact"><Title as="h1" c="#EADAFF">Contact</Title><div>
    <figure><img src={img('contact')} alt="Mèo và chó nằm trên thảm"/><figcaption><a href="tel:+9652759735">Phone: +9652759735</a><a href="https://Petted.com.vn">Website: Petted.com.vn</a></figcaption></figure>
    <form onSubmit={e=>{e.preventDefault();setMsg('Thông tin hợp lệ. Đây là bản demo nên lời nhắn chưa được gửi đi; vui lòng gọi số điện thoại bên cạnh.')}}>
      <label>Tên<input required minLength={2} placeholder="Tên của bạn"/></label><label>Email<input required type="email" placeholder="ban@email.com"/></label><label>Lời nhắn<textarea required rows={6} placeholder="Bạn muốn chia sẻ điều gì?"/></label>
      <button className="btn blue">Liên Hệ Ngay <ArrowRight size={16}/></button><p role="status">{msg}</p></form></div></section>
}
