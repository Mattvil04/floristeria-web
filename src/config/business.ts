import raw from './business.json';
export const business = raw;
export const social = ([['Instagram',business.instagram],['Facebook',business.facebook],['TikTok',business.tiktok]] as const).filter(([,url])=>/^https:\/\//i.test(url));
export const siteUrl = /^https:\/\//i.test(business.siteUrl) ? business.siteUrl.replace(/\/$/,'') : '';
