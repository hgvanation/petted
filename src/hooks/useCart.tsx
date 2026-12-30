import {createContext,useContext,useEffect,useState,ReactNode} from 'react'
import {Item,read,write,validItem} from '../utils/storage'
const load=()=>[...new Map(read<Item>('petted.cart',validItem).map(i=>[i.key,i])).values()]
function useStore(){
  const [items,setItems]=useState<Item[]>(load)
  useEffect(()=>{const f=()=>setItems(load());addEventListener('storage',f);return()=>removeEventListener('storage',f)},[])
  const save=(v:Item[])=>{setItems(v);write('petted.cart',v)}
  return {items,
    add(id:string,weight:string,seed:string,only=false){
      const key=`${id}|${weight}|${seed}`,had=items.some(i=>i.key===key)
      const next=had?items:[...items,{key,id,weight,seed,selected:true}]
      save(only?next.map(i=>({...i,selected:i.key===key})):next);return !had},
    toggle:(key:string)=>save(items.map(i=>i.key===key?{...i,selected:!i.selected}:i)),
    remove:(...keys:string[])=>save(items.filter(i=>!keys.includes(i.key))),
    clear:()=>save([])}
}
const C=createContext<ReturnType<typeof useStore>>(null!)
export const CartProvider=({children}:{children:ReactNode})=><C.Provider value={useStore()}>{children}</C.Provider>
export const useCart=()=>useContext(C)
