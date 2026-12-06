import React, { useEffect, useRef } from 'react';
import Head from 'next/head';
import type { GetStaticProps } from 'next';
import { readFileSync, existsSync } from 'fs';
import path from 'path';
import { mountTechnologyExperience } from '../lib/technology-experience';

const title = 'PVN Technology | Enterprise Intelligence, Cloud Communications & Generative Media';
const description = 'Explore PVN’s technology ecosystem: cloud communications, Quantum OS powered by NetEnroll, conversational intelligence, generative media and intelligent business automation.';
const canonical = 'https://pvnvoice.com/technology';
const social = 'https://pvnvoice.com/api/technology-share';
const structuredData = {'@context':'https://schema.org','@graph':[
  {'@type':'Organization','@id':'https://pvnvoice.com/#organization',name:'PVN',legalName:'PVN LLC',url:'https://pvnvoice.com',logo:'https://pvnvoice.com/images/logo2.png'},
  {'@type':'WebPage',name:title,url:canonical,description,publisher:{'@id':'https://pvnvoice.com/#organization'}},
  {'@type':'SoftwareApplication',name:'Take Machine',applicationCategory:'MultimediaApplication',operatingSystem:'Web',url:'https://podcast.hopwhistle.com'}
]};
type Props = { markup: string; approved: boolean };
export const getStaticProps: GetStaticProps<Props> = () => {
  const root = process.cwd();
  const light = '/images/technology/quantum-approved-light.webp';
  const dark = '/images/technology/quantum-approved-dark.webp';
  const approved = [light, dark].every((asset) => existsSync(path.join(root, 'public', asset)));
  const logo = approved ? '<img class="quantum-brand" src="'+light+'" width="2048" height="682" alt="Quantum OS — Powered by NetEnroll">' : '<p class="brand-pending">Quantum OS — Powered by NetEnroll · approved image pending</p>';
  if (!approved && process.env.VERCEL_ENV === 'production') throw new Error('Approved Quantum OS light and dark assets are required before production publication.');
  const darkLogo = approved ? '<img class="quantum-brand" src="'+dark+'" width="2048" height="682" alt="Quantum OS — Powered by NetEnroll">' : '';
  const markup = readFileSync(path.join(root, 'content/technology-experience.html'), 'utf8').replace('<!-- QUANTUM_LOGO -->', logo).replace('<!-- QUANTUM_DARK_LOGO -->', darkLogo);
  return { props: { markup, approved } };
};
export default function Technology({ markup, approved }: Props) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => mountTechnologyExperience(root.current), []);
  return <><Head><title>{title}</title><meta name="description" content={description}/><meta name="robots" content={approved ? "index,follow" : "noindex,nofollow"}/><link rel="canonical" href={canonical}/><link rel="stylesheet" href="/technology/experience.css"/><meta property="og:type" content="website"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={canonical}/><meta property="og:image" content={social}/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content={social}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/></Head><div ref={root} dangerouslySetInnerHTML={{__html:markup}}/></>;
}
