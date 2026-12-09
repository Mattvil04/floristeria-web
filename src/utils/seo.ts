import type {Metadata} from 'next';import {business,siteUrl} from '@/config/business';
export function seo(title:string,description:string,path:string):Metadata{return {title,description,...(siteUrl?{alternates:{canonical:`${siteUrl}${path}`}}:{}),openGraph:{title,description,locale:'es_EC',siteName:business.name,...(siteUrl?{url:`${siteUrl}${path}`}:{})},twitter:{card:'summary',title,description}};}
export const safeJson=(value:unknown)=>JSON.stringify(value).replace(/</g,'\\u003c');
