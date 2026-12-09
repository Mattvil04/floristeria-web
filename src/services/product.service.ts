import raw from '@/data/products.json';
import type {Product} from '@/types/product';
const products:Product[]=raw;
export const getProducts=()=>products;
export const getProduct=(slug:string)=>products.find(p=>p.slug===slug);
export const getFeatured=()=>products.filter(p=>p.featured);
export const getPromotions=()=>products.filter(p=>p.previousPrice!==null&&p.previousPrice>p.price);
