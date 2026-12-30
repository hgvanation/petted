import {Link} from 'react-router-dom'
import {products} from '../data/products'
import {Title,Chip,ContactBlock,img} from '../components/ui'
const steps=[['BẮT ĐẦU HÀNH TRÌNH','#34C759','Liên hệ để chia sẻ cùng Petted về mong muốn của bạn để chúng mình tư vấn và chuẩn bị một hành trình xanh phù hợp.','green','dog','/contact'],
['GỬI GẮM YÊU THƯƠNG','#FF5CA8','Những gì thân thương còn lại được Petted trân trọng tiếp nhận và chuẩn bị cho một vòng đời mới.','pink','heart','/products'],
['ƯƠM MẦM SỰ SỐNG','#85C7F7','Từ những điều thân thương, chúng mình kết hợp cùng đất và hạt giống để nuôi dưỡng một khởi đầu mới.','blue','paw','/products'],
['ĐÓN NHẬN MẦM XANH','#FFCC00','Mang mầm xanh về nhà, chăm sóc và cùng thiên nhiên vun đắp một sự sống mới mỗi ngày.','yellow','leaf','/products']]
export default function Home(){return <>
  <h1 className="sr">Petted – Pet Memorial Service. Love grows on.</h1><img className="full" src={img('hero')} alt=""/>
  <section className="home-about"><Link to="/about"><img src={img('about-cat')} alt="Mèo"/></Link><div><Title c="#FFF8C0">About Us</Title><p>We offer beautiful and affordable options of pet cremation services when your beloved pet passed away. Our casket comes in a variety of styles, sizes, finishing and added decorations – they are all tailored to your specific needs. We have good attention to details and our products are made with solid materials for a more personalize pet memorial. We also have different designs for urn and pendants as a token of remembrance.</p></div></section>
  <section className="center"><Title c="#CFEBFF">Package</Title><p>We offer beautiful and affordable options of pet cremation services when your beloved pet passed away.</p>
    <div className="cards">{products.map(p=><Link key={p.id} to={'/products/'+p.id}><Title c={p.tag}>{p.name}</Title><img src={img(p.card)} alt={p.name}/><p>{p.intro}</p><Chip p={p}/></Link>)}</div></section>
  <img className="full" src={img('torn')} alt=""/>
  <section className="steps">{steps.map(([t,c,d,clip,icon,to])=><Link key={t} to={to}><img className="clip" src={img('clip-'+clip)} alt=""/><h3 style={{color:c}}>{t}</h3><p>{d}</p><img className={'art '+icon} src={img(icon)} alt=""/></Link>)}</section>
  <ContactBlock/></>}
