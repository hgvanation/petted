import {byId,WEIGHTS,SEEDS,SHIPPING_FEE} from '../data/products'
export type Item={key:string;id:string;weight:string;seed:string;selected:boolean}
export type Status='Pending'|'Awaiting Payment'|'Confirmed'|'Cancelled'
export type Method='cod'|'card'|'bank'
export type Customer={name:string;phone:string;email:string;address:string}
export type Order={code:string;date:string;items:Item[];customer:Customer;method:Method;total:number;status:Status}
export const METHODS:Record<Method,string>={cod:'Thanh toán COD',card:'Thanh toán bằng thẻ',bank:'Thanh toán bằng tài khoản ngân hàng'}
export const money=(n:number)=>n.toLocaleString('de-DE')+' VNĐ'
export const subtotal=(items:Item[])=>items.reduce((s,i)=>s+(byId(i.id)?.price??0),0)
export const total=(items:Item[])=>subtotal(items)+(items.length?SHIPPING_FEE:0)
export function read<T>(k:string,ok:(x:any)=>boolean):T[]{
  try{const v=JSON.parse(localStorage.getItem(k)??'[]');return Array.isArray(v)?v.filter(x=>x&&ok(x)):[]}catch{return[]}
}
export const write=(k:string,v:unknown)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
export const validItem=(i:any)=>!!byId(i.id)&&WEIGHTS.includes(i.weight)&&SEEDS.includes(i.seed)&&typeof i.selected==='boolean'&&i.key===`${i.id}|${i.weight}|${i.seed}`
export const readOrders=()=>read<Order>('petted.orders',o=>typeof o.code==='string'&&Array.isArray(o.items)&&o.items.every((i:any)=>i&&byId(i.id))&&!!o.customer&&o.method in METHODS&&typeof o.total==='number')
