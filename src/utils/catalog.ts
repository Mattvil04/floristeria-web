import type { Product } from '../types/product.ts';
export const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function filterProducts(products:Product[],query:string,category:string){const q=normalize(query);return products.filter(p=>(!category||p.category===category)&&normalize(`${p.name} ${p.description} ${p.category}`).includes(q));}
export const currency=(amount:number)=>new Intl.NumberFormat('es-EC',{style:'currency',currency:'USD'}).format(amount);
