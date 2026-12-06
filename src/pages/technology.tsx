import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import Header from '../components/Header';
import Footer from '../components/Footer';
import styles from '../styles/Technology.module.css';

const title = 'PVN Technology | Enterprise Intelligence, Cloud Communications & Generative Media';
const description = "Explore PVN's technology ecosystem, including cloud communications, Quantum OS powered by NetEnroll, conversational intelligence, autonomous voice agents, generative media, and intelligent business automation.";
const canonical = 'https://pvnvoice.com/technology';
const layers = [
  ['01', 'Communications', 'SIP connectivity, carrier routing and real-time media processing.'],
  ['02', 'Intelligence', 'Speech recognition, foundation models, synthesis, research and evaluation.'],
  ['03', 'Orchestration', 'Business rules, tool invocation, event processing and human approval.'],
  ['04', 'Applications', 'Enterprise operations, insurance, fraud intelligence, commerce and media.'],
];
const products = [
  {name:'PVN Voice', category:'Cloud communications', status:'Available', headline:'Intelligent infrastructure for real-time communications.', text:'Multi-carrier SIP routing, configurable failover and bring-your-own-carrier connectivity. Per-attempt visibility helps teams understand how calls move across networks.', features:['SIP connectivity','Carrier routing','Traffic analytics','Customer portal'], href:'/', link:'Explore PVN Voice'},
  {name:'NetEnroll', category:'Insurance technology', status:'Available · software evolution ongoing', headline:'A connected operating environment for insurance agencies.', text:'NetEnroll combines producer engagement and application-oriented insurance workflows. Its agency software development encompasses agent workspaces, CRM, quality assurance, performance management and policy lifecycle operations.', features:['Agency workspaces','Application workflows','Call auditing','Performance management'], href:'https://netenroll.com', link:'Explore NetEnroll'},
  {name:'Conversational intelligence', category:'Real-time voice agents', status:'Development & integration', headline:'Natural conversations. Intelligent execution.', text:'Configurable voice agents combine speech recognition, language models and speech synthesis with business workflows and human handoff. Our integration work builds on open-source components, including Dograh, and third-party model services.', features:['Voice workflows','Speech processing','Tool invocation','Human handoff'], href:'/services/ai-voice-agents', link:'Explore voice solutions'},
  {name:'ScamStop', category:'Communications security', status:'Hosted service · contact for access', headline:'Intelligence that helps identify suspicious communications.', text:'ScamStop is designed to analyze potentially fraudulent conversations, classify risk and support configurable warnings and escalation. Detection is not a guarantee of fraud prevention.', features:['Risk classification','Speech analysis','Configurable response','Operational monitoring'], href:'/contact-us', link:'Discuss ScamStop'},
  {name:'Conversational commerce', category:'Retail & e-commerce', status:'Demonstration project', headline:'A more intelligent customer experience.', text:'The Holiday Voices demonstration explores conversational product discovery, inventory inquiries, order assistance, checkout support and human escalation. It is a demonstration of PVN technology, not a claim of ownership of the retailer.', features:['Catalog integration','Order assistance','Customer support','Commerce workflows'], href:'/contact-us', link:'Request a demonstration'},
  {name:'VelocityRE', category:'Real estate technology', status:'Development initiative', headline:'Intelligent engagement for real estate operations.', text:'Real estate workflow development focuses on customer engagement, opportunity qualification, property information, follow-up and communications automation. The Homepayouts application brand is associated with this development work; public access is subject to confirmation.', features:['Opportunity qualification','Property workflows','Customer engagement','Follow-up'], href:'/contact-us', link:'Discuss real estate technology'},
];
const workflow = [
  ['Locate','Retrieve the permitted customer record.'],
  ['Review','Surface existing coverage and relevant context.'],
  ['Compare','Prepare available options for licensed review.'],
  ['Prepare','Assemble the application workflow for approval.'],
  ['Follow up','Schedule onboarding after authorization.'],
];
const pipeline = ['Topic discovery','Research','Editorial development','Host dialogue','Voice generation','Audio production','Episode evaluation','Publishing'];
const principles = [
  ['Modular architecture','Independent components designed to evolve without unnecessary disruption.'],
  ['Intelligent orchestration','Coordinate tools, events and workflows around a business objective.'],
  ['Multi-tenant infrastructure','Separate organizations, roles and operating environments where implemented.'],
  ['Security by design','Authorization boundaries, role-aware access and appropriate data handling.'],
  ['Operational visibility','Event tracking, analytics, evaluation and monitoring across supported systems.'],
  ['Provider flexibility','Select communications, speech, media and model services to suit the workload.'],
];
const industries = [
  ['Enterprise software','Reduce interface complexity and coordinate business tasks.'],
  ['Telecommunications','Route calls and expose carrier-level outcomes.'],
  ['Insurance','Connect producers, customer information and application workflows.'],
  ['Contact centers','Coordinate agent operations, routing and performance.'],
  ['Communications security','Identify suspicious interactions and support escalation.'],
  ['Retail & e-commerce','Help customers discover products and navigate orders.'],
  ['Real estate','Capture property information and qualify opportunities.'],
  ['Digital media & podcasts','Develop researched dialogue and assemble audio programming.'],
];
const structuredData = {'@context':'https://schema.org','@graph':[
  {'@type':'Organization','@id':'https://pvnvoice.com/#organization',name:'PVN',legalName:'PVN LLC',url:'https://pvnvoice.com',logo:'https://pvnvoice.com/images/logo2.png'},
  {'@type':'WebPage',name:title,url:canonical,description,publisher:{'@id':'https://pvnvoice.com/#organization'}},
  {'@type':'SoftwareApplication',name:'Take Machine',applicationCategory:'MultimediaApplication',operatingSystem:'Web',url:'https://podcast.hopwhistle.com',description:'Research, dialogue generation and synthetic audio production for podcasts.'},
]};
function SectionLabel({children}:{children:React.ReactNode}) {return <p className={styles.label}>{children}</p>}
function Arrow(){return <span aria-hidden="true"> →</span>}
export default function Technology(){
  return <div className={styles.site}>
    <Head>
      <title>{title}</title><meta name="description" content={description} />
      <link rel="canonical" href={canonical}/><meta name="robots" content="index,follow"/>
      <meta property="og:type" content="website"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={canonical}/><meta property="og:image" content="https://pvnvoice.com/api/technology-share"/><meta property="og:image:alt" content="PVN Technology — Communications, intelligence and execution"/>
      <meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content="https://pvnvoice.com/api/technology-share"/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/>
    </Head>
    <Header/>
    <a className={styles.skip} href="#technology-main">Skip to technology content</a>
    <main id="technology-main">
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.heroGrid}>
            <div><SectionLabel>PVN TECHNOLOGY / CORPORATE PORTFOLIO</SectionLabel>
              <h1>The Infrastructure Behind <em>Intelligent Business.</em></h1>
              <p className={styles.lead}>PVN develops technologies that connect communications, intelligence and execution. From real-time voice infrastructure and conversational operating systems to business workflows and generative media, our platforms are designed to change how organizations communicate, operate, create and scale.</p>
              <div className={styles.actions}><a className={styles.primary} href="#portfolio">Explore Our Technology<Arrow/></a><Link className={styles.secondary} href="/contact-us">Connect With Our Team<Arrow/></Link></div>
            </div>
            <figure className={styles.heroFigure}>
              <figcaption className={styles.diagramLabel}>PVN / TECHNOLOGY DOMAINS <span>01—04</span></figcaption>
              <div className={styles.heroMap}>{layers.map(([num,name,detail])=><div className={styles.mapRow} key={num}><span className={styles.mapNum}>{num}</span><span className={styles.mapDot}/><div><strong>{name}</strong><p>{detail}</p></div></div>)}</div>
              <div className={styles.diagramFoot}>Conceptual portfolio map · not a deployment topology</div>
            </figure>
          </div>
          <div className={styles.domains}>{['Cloud communications','Conversational intelligence','Enterprise OS','Business automation','Generative media','Vertical software','Developer infrastructure'].map(t=><span key={t}>{t}</span>)}</div>
        </div>
      </section>
      <nav aria-label="Technology sections" className={styles.subnav}><div className={styles.wrap}><a href="#ecosystem">Ecosystem</a><a href="#quantum">Quantum OS</a><a href="#take-machine">Take Machine</a><a href="#portfolio">Portfolio</a><a href="#architecture">Architecture</a><a href="#research">Research</a></div></nav>
      <section id="ecosystem" className={styles.section}><div className={styles.wrap}>
        <SectionLabel>01 / THE CONNECTED ECOSYSTEM</SectionLabel>
        <div className={styles.intro}><h2>From Communication to Intelligence to Execution.</h2><p>Organizations depend on disconnected tools to communicate, operate and create. We develop technologies that address these challenges from the infrastructure layer through to the application experience.</p></div>
        <div className={styles.layerGrid}>{layers.map(([n,t,d])=><article key={n}><span className={styles.index}>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div></section>
      <section id="quantum" className={styles.quantum}><div className={styles.wrap}>
        <SectionLabel>02 / FLAGSHIP PLATFORM</SectionLabel>
        <div className={styles.quantumGrid}><div><div className={styles.brandPlate}><Image src="/images/technology/quantum-light.png" alt="Quantum OS — Powered by NetEnroll" width={450} height={69} /></div><p className={styles.status}>Conversational enterprise operating system · In development</p>
        <h2>The Operating System You Don't Have to Learn.</h2><p className={styles.lead}>Instead of learning dozens of interfaces and manually coordinating business processes, communicate your objectives naturally. Quantum OS is being developed to coordinate the appropriate systems, information and workflows.</p><h3 className={styles.statement}>Tell it what you need. Let the technology handle the complexity.</h3><p>Development priorities include role-aware enterprise search, context retrieval, voice and text interaction, multi-step execution, application integrations and human approval controls.</p><Link className={styles.primary} href="/contact-us">Discuss Quantum OS<Arrow/></Link></div>
        <figure className={styles.workflow}><figcaption className={styles.diagramLabel}>CONCEPTUAL WORKFLOW <span>ILLUSTRATIVE</span></figcaption><blockquote>“Find Mary’s customer record, review her existing coverage, compare available options, prepare the appropriate application workflow, and schedule her onboarding follow-up.”</blockquote><ol>{workflow.map(([t,d],i)=><li key={t}><span>{String(i+1).padStart(2,'0')}</span><div><strong>{t}</strong><p>{d}</p></div></li>)}</ol><p className={styles.approval}>Licensed agent review and authorization required. This is an intended workflow, not a live interface or an assertion of autonomous regulated decisions.</p></figure></div>
      </div></section>
      <section id="take-machine" className={styles.section}><div className={styles.wrap}>
        <SectionLabel>03 / GENERATIVE MEDIA</SectionLabel>
        <div className={styles.mediaGrid}><div><p className={styles.productName}>Take Machine <span> / AVAILABLE WEB EXPERIENCE</span></p><h2>From Emerging Stories to Finished Episodes.</h2><p className={styles.lead}>Take Machine brings topic discovery, research, editorial development, synthetic host dialogue and audio production into a coordinated podcast workflow.</p><p>Explore episode production, configurable fictional hosts, research briefs, editorial checks and a listening library. Synthetic hosts are artificial personalities; generated content requires appropriate editorial review and is not inherently factually accurate.</p><div className={styles.actions}><a className={styles.primary} href="https://podcast.hopwhistle.com">Explore Take Machine<Arrow/></a><a className={styles.lightLink} href="https://podcast.hopwhistle.com/app">Open the listening experience<Arrow/></a></div></div>
        <figure className={styles.mediaFigure}><figcaption className={styles.diagramLabel}>PRODUCTION PIPELINE <span>EDITORIAL CONTROL</span></figcaption><svg viewBox="0 0 400 85" role="img" aria-label="Abstract audio waveform representing synthetic audio production"><path d="M0 42H400" stroke="#41546c" strokeWidth="1"/>{Array.from({length:65},(_,i)=>{const h=7+Math.abs(Math.sin(i*1.71)*Math.cos(i*.23))*72;return <line key={i} x1={i*6.15+2} x2={i*6.15+2} y1={42-h/2} y2={42+h/2} stroke={i%4===0?'#a5edce':'#70a6fc'} strokeWidth="2" strokeLinecap="round"/>})}</svg><ol className={styles.pipeline}>{pipeline.map((t,i)=><li key={t}><span>{String(i+1).padStart(2,'0')}</span>{t}</li>)}</ol><p className={styles.diagramFoot}>Illustrated production stages · audio not played automatically</p></figure></div>
      </div></section>
      <section id="portfolio" className={styles.portfolio}><div className={styles.wrap}>
        <SectionLabel>04 / TECHNOLOGY PORTFOLIO</SectionLabel><div className={styles.intro}><h2>Infrastructure. Intelligence. Applications.</h2><p>Distinct products and development initiatives addressing real operating problems. Availability and deployment maturity vary by platform.</p></div>
        <div className={styles.productGrid}>{products.map((p,i)=><article className={styles.product} key={p.name}><div className={styles.productTop}><span className={styles.index}>{String(i+1).padStart(2,'0')} / {p.category}</span><span className={styles.productStatus}>{p.status}</span></div><h3>{p.name}</h3>{p.name === "VelocityRE" && <Image className={styles.partnerBrand} src="/images/technology/homepayouts.png" width={240} height={80} alt="Homepayouts.com application brand" /> }<p className={styles.productHeadline}>{p.headline}</p><p>{p.text}</p><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul>{p.href.startsWith('/')?<Link className={styles.lightLink} href={p.href}>{p.link}<Arrow/></Link>:<a className={styles.lightLink} href={p.href}>{p.link}<Arrow/></a>}</article>)}</div>
      </div></section>
      <section id="architecture" className={styles.architecture}><div className={styles.wrap}>
        <SectionLabel>05 / SYSTEMS ARCHITECTURE</SectionLabel><div className={styles.intro}><h2>Engineered for Real-World Complexity.</h2><p>Our portfolio spans communications, application services, intelligence and media processing. This reference architecture describes technology domains; individual products have distinct implementations and dependencies.</p></div>
        <figure className={styles.archDiagram}><figcaption className={styles.diagramLabel}>CONCEPTUAL SYSTEMS ARCHITECTURE <span>NOT A SHARED DEPLOYMENT MAP</span></figcaption>
          {[
          ['Interaction channels',['Voice','Web','APIs','Audio & media']],
          ['Communications',['SIP','Carrier routing','Session management','Media processing']],
          ['Intelligence',['Speech-to-text','Language models','Text-to-speech','Research & evaluation']],
          ['Orchestration',['Business rules','Tool invocation','Workflow execution','Authorization & review']],
          ['Applications',['Quantum OS','NetEnroll','Take Machine','ScamStop','Commerce','Real estate']],
          ['Infrastructure',['Application services','Databases','Queues','Media storage','Monitoring']]
          ].map(([name,items])=><div className={styles.archRow} key={String(name)}><strong>{name}</strong><div>{(items as string[]).map(t=><span key={t}>{t}</span>)}</div></div>)}
          <div className={styles.diagramFoot}>Technology families, not a claim that every product shares the same infrastructure.</div>
        </figure>
        <div className={styles.stack}>{['TypeScript / Node.js','Python','React / Next.js','PostgreSQL','Redis','Docker','FreeSWITCH','OpenSIPS (lab)','Kamailio','RTPengine','FFmpeg'].map(t=><span key={t}>{t}</span>)}</div>
      </div></section>
      <section className={styles.section} id="models"><div className={styles.wrap}><SectionLabel>06 / FOUNDATION MODELS</SectionLabel><div className={styles.intro}><h2>Intelligence Designed to Work Across Models.</h2><p>Provider abstractions in our media platform and voice integration work support selecting models and speech services according to the requirements of a particular task. Integrations are not endorsements or official partnerships.</p></div><div className={styles.modelGrid}>{[['Understand','Speech recognition, context management, classification and research.'],['Reason','Structured outputs, model integration, tool calling and workflow coordination.'],['Create','Long-form dialogue, synthetic speech, media processing and evaluation.']].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div><p className={styles.modelNote}>Provider interfaces documented in the media implementation include OpenAI, Anthropic, ElevenLabs and Cartesia. Actual availability depends on product configuration.</p></div></section>
      <section className={styles.portfolio} id="engineering"><div className={styles.wrap}><SectionLabel>07 / ENGINEERING PRINCIPLES</SectionLabel><h2>Built for the Demands of Real Operations.</h2><div className={styles.principles}>{principles.map(([t,d],i)=><article key={t}><span className={styles.index}>{String(i+1).padStart(2,'0')}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
      <section className={styles.section} id="industries"><div className={styles.wrap}><SectionLabel>08 / INDUSTRY APPLICATIONS</SectionLabel><h2>One Technology Vision. Multiple Industries.</h2><div className={styles.industryGrid}>{industries.map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
      <section className={styles.research} id="research"><div className={styles.wrap}><SectionLabel>09 / RESEARCH & DEVELOPMENT</SectionLabel><div className={styles.intro}><h2>Building the Next Generation of Intelligent Software.</h2><p>We are exploring how natural interaction can make software more accessible and how intelligent orchestration can coordinate complex objectives. The following are development directions, not promises of production-ready features.</p></div><div className={styles.stack}>{['Conversational operating systems','Autonomous voice agents','Multi-agent orchestration','Low-latency speech','Foundation-model evaluation','Automated research','Generative media','Synthetic speech','Content evaluation','Distributed communications','Context-aware interfaces','Human-in-the-loop execution','Inference efficiency'].map(t=><span key={t}>{t}</span>)}</div></div></section>
      <section className={styles.contact} id="collaboration"><div className={styles.wrap}><SectionLabel>10 / TECHNOLOGY COLLABORATION</SectionLabel><h2>Let's Build What Comes Next.</h2><p>PVN welcomes collaboration with cloud infrastructure providers, foundation-model developers, communications and media technology companies, and enterprise organizations developing the next generation of intelligent software.</p><div className={styles.actions}><Link className={styles.primary} href="/contact-us">Contact Our Technology Team<Arrow/></Link><a className={styles.secondary} href="#portfolio">Explore Our Platforms<Arrow/></a></div></div></section>
    </main><Footer/>
  </div>
}
