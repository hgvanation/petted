import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import {CartProvider} from './hooks/useCart'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import {Products,Detail} from './pages/Products'
import {Cart,Checkout,OrderPage,Account} from './pages/Shop'
import '@fontsource/pinyon-script/400.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/lexend/300.css'
import '@fontsource/inter/500.css'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import './styles/main.css'
const Info=({t}:{t:string})=><div className="wrap empty"><h1>{t}</h1><p>Nội dung đang được cập nhật.</p><Link className="btn blue" to="/">Về trang chủ</Link></div>
createRoot(document.getElementById('root')!).render(<CartProvider><BrowserRouter><Routes><Route element={<Layout/>}>
<Route index element={<Home/>}/><Route path="about" element={<About/>}/><Route path="products" element={<Products/>}/><Route path="products/:id" element={<Detail/>}/>
<Route path="cart" element={<Cart/>}/><Route path="checkout" element={<Checkout/>}/><Route path="order/:code" element={<OrderPage/>}/><Route path="account" element={<Account/>}/><Route path="contact" element={<Contact/>}/>
<Route path="terms" element={<Info t="Terms and Conditions"/>}/><Route path="cookies" element={<Info t="Cookie Policy"/>}/><Route path="*" element={<Info t="Không tìm thấy trang"/>}/>
</Route></Routes></BrowserRouter></CartProvider>)
