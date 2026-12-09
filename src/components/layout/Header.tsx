import Link from 'next/link';
import {business} from '@/config/business';
import {WhatsApp} from '@/components/common/WhatsApp';
export const nav=[['Inicio','/'],['Catálogo','/catalogo/'],['Nosotros','/nosotros/'],['Promociones','/promociones/'],['Contacto','/contacto/']];
export function Header(){return <><div className="topline">{business.demo?'CATÁLOGO DE DEMOSTRACIÓN · ECUADOR':'DISEÑO FLORAL · ECUADOR'}</div><header className="header"><div className="wrap navrow"><Link href="/" className="brand"><img src="/images/logo.svg" width="43" height="43" alt=""/><span>{business.name}<small>{business.tagline}</small></span></Link><nav aria-label="Principal">{nav.map(([label,url])=><Link key={url} href={url}>{label}</Link>)}</nav><div className="headercta"><WhatsApp label="WhatsApp"/></div></div></header></>;}
