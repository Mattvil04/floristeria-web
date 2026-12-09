'use client';
import {useState} from 'react';
export function Photo({src,fallback,alt,priority=false}:{src:string|null;fallback:string;alt:string;priority?:boolean}){const [failed,setFailed]=useState(false);return <img src={!failed&&src?src:fallback} alt={alt} width={700} height={660} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} onError={()=>setFailed(true)} />;}
