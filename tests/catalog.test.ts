import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {filterProducts,currency} from '../src/utils/catalog.ts';import {whatsappUrl} from '../src/utils/whatsapp.ts';import type {Product} from '../src/types/product.ts';
const products:Product[]=JSON.parse(readFileSync(new URL('../src/data/products.json',import.meta.url),'utf8'));
test('catalogo contiene seis categorias y slugs unicos',()=>{assert.equal(new Set(products.map(p=>p.slug)).size,6);assert.equal(new Set(products.map(p=>p.category)).size,6);assert.ok(products.every(p=>p.demo&&p.price>0));});
test('busqueda ignora acentos y mayusculas',()=>{assert.equal(filterProducts(products,'PEQUENA','')[0].slug,'pequena-alegria');});
test('filtro combinado y estado vacio',()=>{assert.equal(filterProducts(products,'sol','Flores para aniversarios').length,1);assert.equal(filterProducts(products,'xxx','Girasoles').length,0);});
test('whatsapp no inventa destino',()=>{assert.equal(whatsappUrl(''),null);assert.equal(whatsappUrl('1234'),null);});
test('whatsapp codifica el mensaje con numero sintetico de prueba',()=>{const url=new URL(whatsappUrl('+593 900000000','Ramo & sol')!);assert.equal(url.pathname,'/593900000000');assert.ok(url.searchParams.get('text')?.includes('Ramo & sol'));});
test('formato de moneda USD',()=>assert.match(currency(18.5),/18[.,]50/));
test('las ilustraciones locales existen',()=>{for(const p of products)assert.ok(readFileSync(new URL('../public'+p.image,import.meta.url),'utf8').startsWith('<svg'));});
