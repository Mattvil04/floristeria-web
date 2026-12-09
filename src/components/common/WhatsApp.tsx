import {MessageCircle} from 'lucide-react';
import {business} from '@/config/business';
import {whatsappUrl} from '@/utils/whatsapp';
export function WhatsApp({product,label='Pedir por WhatsApp',secondary=false}:{product?:string;label?:string;secondary?:boolean}){const url=whatsappUrl(business.whatsapp,product);return url?<a className={`btn ${secondary?'secondary':''}`} href={url} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>{label}</a>:<span className="btn unavailable" aria-disabled="true" title="Falta configurar el número comercial"><MessageCircle size={18}/>WhatsApp por configurar</span>;}
