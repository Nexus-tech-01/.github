const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const app=$("#app"), menu=$("#menu"), drawer=$("#drawer"), shade=$("#shade");
const routes=[
  ["/","Accueil","i-home"],["/about","À propos","i-user"],["/projects","Projets","i-grid"],
  ["/dev","Équipe","i-code"],["/contact","Contact","i-mail"]
];
const NEXAI_CONNECT="https://nex-telegrambots.vercel.app/";
const icon=id=>'<svg class="icon"><use href="#'+id+'"></use></svg>';
const card=(ico,title,text,reveal)=>'<article class="card" data-r="'+reveal+'"><div class="ibox">'+icon(ico)+'</div><h3>'+title+'</h3><p>'+text+'</p></article>';
const domain=(ico,title,text)=>'<article class="domain" data-r="u"><div class="ibox">'+icon(ico)+'</div><strong>'+title+'</strong><p>'+text+'</p></article>';
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const project=(name,tag,desc,meta,cls,image,links=[])=>{
  image={"knowme":"/illustrations/knowme/cover.webp","hontix":"/illustrations/hontix/cover.webp","nexai":"/illustrations/nexai/cover.webp","hontaai":"/illustrations/hontaai/cover.webp","stacy":"/illustrations/stacy/cover.webp","nexstick":"/illustrations/nexstick/cover.webp","nexdownloader":"/illustrations/nexdownloader/cover.webp","nexgame":"/illustrations/nexgame/cover.webp","nexwhisper":"/illustrations/nexwhisper/cover.webp","nexplayer":"/illustrations/nexplayer/cover.webp","nexgroup-manager":"/illustrations/nexgroup/cover.webp","nexcanal-manager":"/illustrations/nexcanal/cover.webp","nexnews":"/illustrations/nexnews/cover.webp","animexis":"/illustrations/animexis/cover.webp","nexanime":"/illustrations/nexanime/cover.webp"}[slug(name)] || image;
  const media=image?'<div class="project-media"><img src="'+image+'" alt="Illustration de '+name+'" loading="lazy"></div>':'<div class="project-media project-media-fallback">'+icon("i-spark")+'</div>';
  const actions=links.length?'<div class="project-actions">'+links.map(x=>'<a href="'+x[1]+'" '+(x[2]===false?'':'target="_blank" rel="noreferrer"')+'>'+x[0]+' ↗</a>').join("")+'</div>':'<div class="project-actions"><span class="disabled">Bientôt disponible</span></div>';
  return '<article id="'+slug(name)+'" class="project '+(cls||'')+'" data-r="u">'+media+'<span class="tag">'+tag+'</span><h3>'+name+'</h3><p>'+desc+'</p><div class="meta">'+meta.map(x=>'<span>'+x+'</span>').join("")+'</div>'+actions+'</article>';
};
const devProject=(ico,name,desc,href)=>'<article class="dev-lab" data-r="u"><div class="ibox">'+icon(ico)+'</div><div class="dev-lab-id"><strong>'+name+'</strong></div><p>'+desc+'</p><a class="go" href="'+href+'">Détails ↗</a></article>';

function currentPath(){
  let p=location.pathname.replace(/\/+$/,"")||"/";
  const valid=routes.some(x=>x[0]===p)||p==="/privacy";
  return valid?p:"/";
}
function renderNav(){
  const p=currentPath();
  $("#nav").innerHTML=routes.map(r=>'<a class="route '+(r[0]===p?"on":"")+'" href="'+r[0]+'">'+r[1]+'</a>').join("")+'<a href="'+NEXAI_CONNECT+'" target="_blank" rel="noreferrer">NexAI Connect</a>';
  $("#drawerNav").innerHTML=routes.map((r,i)=>'<a class="route '+(r[0]===p?"on":"")+'" href="'+r[0]+'">'+icon(r[2])+'<span>'+r[1]+'</span><small>0'+(i+1)+'</small></a>').join("")+'<a href="'+NEXAI_CONNECT+'" target="_blank" rel="noreferrer">'+icon("i-bot")+'<span>NexAI Connect</span><small>↗</small></a>';
}
function setMenu(open){
  drawer.classList.toggle("open",open); shade.classList.toggle("open",open); menu.classList.toggle("open",open);
  drawer.setAttribute("aria-hidden",String(!open)); menu.setAttribute("aria-expanded",String(open));
  document.body.style.overflow=open?"hidden":"";
}
menu.addEventListener("click",()=>setMenu(!drawer.classList.contains("open")));
$("#drawerClose").addEventListener("click",()=>setMenu(false)); shade.addEventListener("click",()=>setMenu(false));

const pages={
"/":()=>'<section class="hero"><canvas id="net"></canvas><div class="hero-grid shell">'+
'<div class="hero-copy"><span class="eyebrow">HONTAVYR · BUILT FOR THE FUTURE</span>'+
'<h1><span>HONTAVYR</span><span class="gradient">Créer. Sécuriser. Innover.</span></h1>'+
'<p class="lead">HONTAVYR est une organisation technologique née au Bénin qui construit un écosystème centré sur la cybersécurité, l’intelligence artificielle, l’analyse et l’évaluation de modèles, les logiciels, les bots et l’automatisation.</p>'+
'<div class="actions"><a class="btn primary route" href="/projects">Découvrir nos projets ↗</a><a class="btn" href="'+NEXAI_CONNECT+'" target="_blank" rel="noreferrer">Connecter NexAI ↗</a></div></div>'+
'<div class="hero-visual"><div class="hero-poster" role="img" aria-label="Identité visuelle HONTAVYR — Tech, AI, Cyber, Beyond"></div></div></div></section>'+
'<section class="stats"><div class="stat"><strong>15</strong><span>PROJETS PRÉSENTÉS</span></div><div class="stat"><strong>01</strong><span>VISION COMMUNE</span></div><div class="stat"><strong>100%</strong><span>PASSION TECH</span></div><div class="stat"><strong>∞</strong><span>POSSIBILITÉS</span></div></section>'+
'<section class="section shell"><div class="section-head"><div><div class="kicker">NOTRE ADN</div><h2 data-r="l">Apprendre. Construire. <em>Évoluer ensemble.</em></h2></div><p data-r="r">Nous transformons l’apprentissage en projets concrets. L’objectif n’est pas de collectionner des idées, mais de bâtir des systèmes utiles, robustes et capables de grandir.</p></div>'+
'<div class="cards">'+card("i-shield","Cybersécurité","Défense, analyse, sécurité applicative, automatisation et culture de la résilience.","l")+card("i-ai","IA & Model Analysis","LLM, agents, évaluation de modèles, qualité, sûreté et expérimentation.","r")+card("i-code","Software","Web, mobile, backend, APIs et outils pensés comme de vrais produits.","l")+card("i-network","Automation","Bots, workflows multi-plateformes et systèmes autonomes pilotables.","r")+'</div></section>'+
'<section class="section shell"><div class="section-head"><div><div class="kicker">ÉCOSYSTÈME</div><h2 data-r="l">Des projets qui deviennent <em>des produits.</em></h2></div><p data-r="r">Messagerie, IA, automatisation, médias, communautés et outils créatifs : chaque projet sert de terrain d’apprentissage et de construction.</p></div>'+
'<div class="projects-grid">'+
project("KnowMe","WEB ACCESSIBLE · EN DÉVELOPPEMENT","Plateforme sociale et de messagerie propriétaire conçue pour mieux se connaître et échanger. Le site web est accessible ; les fonctionnalités évoluent encore.",["SOCIAL & MESSAGERIE","WEB ACCESSIBLE · EN DÉVELOPPEMENT"],"wide tall",null,[["Détails","/projects/knowme",false],["Ouvrir KnowMe","https://knowme-nextech.vercel.app/",true],["Autre accès web","https://knowme-android.vercel.app/",true]])+
project("HONTIX","PORTAIL ACCESSIBLE","HONTIX Mini Bot est un assistant WhatsApp multi-session de HONTAVYR, accessible via HONTIX Connect. Il propose des commandes de groupe, stickers, médias, téléchargements, jeux, outils et fonctions IA. Connexion par QR et code de jumelage selon disponibilité et compatibilité.",["WHATSAPP & AUTOMATION","PORTAIL ACCESSIBLE"],"",null,[["Détails","/projects/hontix",false],["HONTIX Connect","https://hontix-connect.vercel.app/",true],["Bot de connexion Telegram","https://t.me/HontixConnectBot",true]])+
project("NexAI","PORTAIL ACCESSIBLE","Plateforme Telegram multi-session réunissant des outils pour les comptes connectés, les médias, les commandes et la gestion des communautés.",["TELEGRAM & AUTOMATION","PORTAIL ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=NexAi01_bot&v=2",[["Détails","/projects/nexai",false],["Connecter NexAI","https://nex-telegrambots.vercel.app/",true],["Présentation","https://nex-telegrambots.vercel.app/bots/nexai",true],["Bot Telegram","https://t.me/NexAi01_bot",true]])+
project("HontaAI","SUR LE SITE","Assistant officiel de HONTAVYR, conçu pour guider les visiteurs dans l’écosystème, présenter les projets et fournir des informations fondées sur les références officielles.",["INTELLIGENCE ARTIFICIELLE","SUR LE SITE"],"",null,[["Détails","/projects/hontaai",false],["Utiliser HontaAI","/#hontaai",false]])+
project("Stacy","FICHE OFFICIELLE ACCESSIBLE","Assistante conversationnelle pour Telegram, axée sur les interactions naturelles et les échanges contextualisés au sein des conversations.",["IA CONVERSATIONNELLE","FICHE OFFICIELLE ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=Stacytg_bot&v=2",[["Détails","/projects/stacy",false],["Présentation","https://nex-telegrambots.vercel.app/bots/stacy",true],["Bot Telegram","https://t.me/Stacytg_bot",true]])+
project("NexStick","FICHE OFFICIELLE ACCESSIBLE","Outils Telegram dédiés aux stickers et aux packs, conçus pour simplifier leur création, leur conversion et leur organisation.",["CRÉATION & STICKERS","FICHE OFFICIELLE ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=The_Nexus_techbot&v=2",[["Détails","/projects/nexstick",false],["Présentation","https://nex-telegrambots.vercel.app/bots/nexstick",true],["Bot Telegram","https://t.me/The_Nexus_techbot",true]])+
project("NexDownloader","FICHE OFFICIELLE ACCESSIBLE","Bot de récupération et de traitement de médias pour les contenus auxquels l’utilisateur a légitimement accès, selon les plateformes prises en charge.",["MÉDIAS & OUTILS","FICHE OFFICIELLE ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=TheNexDownloader_bot&v=2",[["Détails","/projects/nexdownloader",false],["Présentation","https://nex-telegrambots.vercel.app/bots/nexdownloader",true],["Bot Telegram","https://t.me/TheNexDownloader_bot",true]])+
project("NexGame","FICHE OFFICIELLE ACCESSIBLE","Branche de jeux, quiz et défis conçue pour rendre les échanges Telegram plus interactifs.",["JEUX & COMMUNAUTÉS","FICHE OFFICIELLE ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=TheNexGame_bot&v=2",[["Détails","/projects/nexgame",false],["Présentation","https://nex-telegrambots.vercel.app/bots/nexgame",true],["Bot Telegram","https://t.me/TheNexGame_bot",true]])+
'</div></section>'+
'<section class="section tight shell"><div class="actions"><a class="btn primary route" href="/projects">Voir tout l’écosystème ↗</a><a class="btn route" href="/dev">Rencontrer l’équipe</a></div></section>',

"/about":()=>'<section class="page-hero"><div class="shell"><div class="crumb">À PROPOS · HONTAVYR</div><h1>HONTAVYR : une organisation qui veut <span class="gradient">construire pour de vrai.</span></h1><p>HONTAVYR réunit des passionnés autour d’un objectif simple : apprendre des technologies exigeantes, les maîtriser, puis les transformer en produits, systèmes et opportunités.</p></div></section>'+
'<section class="section shell"><div class="mission"><article class="mission-main" data-r="l"><span class="eyebrow">NOTRE MISSION</span><h3>Faire émerger des talents capables de créer, sécuriser et faire évoluer la technologie.</h3><p>Nous voulons développer des compétences solides en cybersécurité, intelligence artificielle, analyse de modèles, logiciel et infrastructure, puis les appliquer à des projets ambitieux conçus depuis l’Afrique pour le monde. Notre ambition à long terme inclut également la robotique, la mécanique, les technologies automobiles et aéronautiques.</p></article>'+
'<article class="mission-side" data-r="r"><div class="kicker">PRINCIPES</div><div class="principles"><div class="principle"><b>01</b><div><strong>Apprendre en construisant</strong><span>La pratique passe avant les slogans.</span></div></div><div class="principle"><b>02</b><div><strong>Sécurité dès la conception</strong><span>On protège les systèmes avant qu’ils ne deviennent critiques.</span></div></div><div class="principle"><b>03</b><div><strong>Originalité</strong><span>Créer nos propres solutions plutôt que copier sans comprendre.</span></div></div><div class="principle"><b>04</b><div><strong>Ambition mondiale</strong><span>Penser localement, construire pour une échelle globale.</span></div></div></div></article></div></section>'+
'<section class="section shell"><article class="founder" data-r="u"><div class="founder-id"><span class="founder-monogram">TH</span><div><div class="kicker">FONDATEUR</div><h2>Trésor HONTONNOU <em>· HONTYX</em></h2></div></div><div class="founder-copy"><p>HONTAVYR est porté par Trésor HONTONNOU, développeur et créateur orienté cybersécurité, intelligence artificielle, analyse de modèles et construction de produits technologiques. Son portfolio rassemble son parcours, ses travaux et ses projets personnels.</p><div class="actions"><a class="btn primary" href="https://tresor-hontonnou-portfolio-six.vercel.app/" target="_blank" rel="noreferrer">Voir le portfolio ↗</a><a class="btn" href="https://github.com/Nexus-tech-01" target="_blank" rel="noreferrer">Voir GitHub ↗</a></div></div></article></section><section class="section shell"><div class="section-head"><div><div class="kicker">DOMAINES</div><h2 data-r="l">Nos terrains de <em>construction.</em></h2></div><p data-r="r">HONTAVYR n’est pas limité à une seule technologie. Nous relions plusieurs disciplines pour créer des systèmes plus complets.</p></div><div class="domain-grid">'+domain("i-shield","Cybersecurity","Défense, audit, analyse, sécurité applicative, automatisation et sensibilisation.")+domain("i-ai","Artificial Intelligence","Agents, LLM, RAG, outils intelligents, analyse et évaluation de modèles.")+domain("i-code","Software Engineering","Applications web/mobile, backend, API, architecture et qualité logicielle.")+domain("i-bot","Bots & Automation","Bots Telegram, WhatsApp et Facebook, automatisation de contenus et workflows.")+domain("i-cloud","Cloud & Infrastructure","VPS, CI/CD, observabilité, déploiement et orchestration des services.")+domain("i-spark","Product & Design","UX/UI, branding, prototypage, tests et conception de produits.")+'</div></section>',

"/projects":()=>'<section class="page-hero"><div class="shell"><div class="crumb">PROJETS · ÉCOSYSTÈME</div><h1>Des idées qui prennent <span class="gradient">forme, code et infrastructure.</span></h1><p>Chaque projet répond à un besoin précis. Les produits disponibles sont directement reliés à leur service officiel ; ceux encore en construction sont clairement indiqués.</p></div></section>'+
'<section class="section shell"><div class="projects-grid">'+
project("KnowMe","WEB ACCESSIBLE · EN DÉVELOPPEMENT","Plateforme sociale et de messagerie propriétaire conçue pour mieux se connaître et échanger. Le site web est accessible ; les fonctionnalités évoluent encore.",["SOCIAL & MESSAGERIE","WEB ACCESSIBLE · EN DÉVELOPPEMENT"],"wide tall",null,[["Détails","/projects/knowme",false],["Ouvrir KnowMe","https://knowme-nextech.vercel.app/",true],["Autre accès web","https://knowme-android.vercel.app/",true]])+
project("HONTIX","PORTAIL ACCESSIBLE","HONTIX Mini Bot est un assistant WhatsApp multi-session de HONTAVYR, accessible via HONTIX Connect. Il propose des commandes de groupe, stickers, médias, téléchargements, jeux, outils et fonctions IA. Connexion par QR et code de jumelage selon disponibilité et compatibilité.",["WHATSAPP & AUTOMATION","PORTAIL ACCESSIBLE"],"",null,[["Détails","/projects/hontix",false],["HONTIX Connect","https://hontix-connect.vercel.app/",true],["Bot de connexion Telegram","https://t.me/HontixConnectBot",true]])+
project("NexAI","PORTAIL ACCESSIBLE","Plateforme Telegram multi-session réunissant des outils pour les comptes connectés, les médias, les commandes et la gestion des communautés.",["TELEGRAM & AUTOMATION","PORTAIL ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=NexAi01_bot&v=2",[["Détails","/projects/nexai",false],["Connecter NexAI","https://nex-telegrambots.vercel.app/",true],["Présentation","https://nex-telegrambots.vercel.app/bots/nexai",true],["Bot Telegram","https://t.me/NexAi01_bot",true]])+
project("HontaAI","SUR LE SITE","Assistant officiel de HONTAVYR, conçu pour guider les visiteurs dans l’écosystème, présenter les projets et fournir des informations fondées sur les références officielles.",["INTELLIGENCE ARTIFICIELLE","SUR LE SITE"],"",null,[["Détails","/projects/hontaai",false],["Utiliser HontaAI","/#hontaai",false]])+
project("Stacy","FICHE OFFICIELLE ACCESSIBLE","Assistante conversationnelle pour Telegram, axée sur les interactions naturelles et les échanges contextualisés au sein des conversations.",["IA CONVERSATIONNELLE","FICHE OFFICIELLE ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=Stacytg_bot&v=2",[["Détails","/projects/stacy",false],["Présentation","https://nex-telegrambots.vercel.app/bots/stacy",true],["Bot Telegram","https://t.me/Stacytg_bot",true]])+
project("NexStick","FICHE OFFICIELLE ACCESSIBLE","Outils Telegram dédiés aux stickers et aux packs, conçus pour simplifier leur création, leur conversion et leur organisation.",["CRÉATION & STICKERS","FICHE OFFICIELLE ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=The_Nexus_techbot&v=2",[["Détails","/projects/nexstick",false],["Présentation","https://nex-telegrambots.vercel.app/bots/nexstick",true],["Bot Telegram","https://t.me/The_Nexus_techbot",true]])+
project("NexDownloader","FICHE OFFICIELLE ACCESSIBLE","Bot de récupération et de traitement de médias pour les contenus auxquels l’utilisateur a légitimement accès, selon les plateformes prises en charge.",["MÉDIAS & OUTILS","FICHE OFFICIELLE ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=TheNexDownloader_bot&v=2",[["Détails","/projects/nexdownloader",false],["Présentation","https://nex-telegrambots.vercel.app/bots/nexdownloader",true],["Bot Telegram","https://t.me/TheNexDownloader_bot",true]])+
project("NexGame","FICHE OFFICIELLE ACCESSIBLE","Branche de jeux, quiz et défis conçue pour rendre les échanges Telegram plus interactifs.",["JEUX & COMMUNAUTÉS","FICHE OFFICIELLE ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=TheNexGame_bot&v=2",[["Détails","/projects/nexgame",false],["Présentation","https://nex-telegrambots.vercel.app/bots/nexgame",true],["Bot Telegram","https://t.me/TheNexGame_bot",true]])+
project("NexWhisper","FICHE OFFICIELLE ACCESSIBLE","Bot orienté communication ciblée et interactions discrètes dans les groupes Telegram, dans le respect des règles et permissions applicables.",["COMMUNICATION","FICHE OFFICIELLE ACCESSIBLE"],"","https://nex-telegrambots.vercel.app/api/telegram-avatar?u=NexWhisperBot&v=2",[["Détails","/projects/nexwhisper",false],["Présentation","https://nex-telegrambots.vercel.app/bots/nexwhisper",true],["Bot Telegram","https://t.me/NexWhisperBot",true]])+
project("HontaPlayer","EN DÉVELOPPEMENT","HontaPlayer (anciennement HontaPlayer) est le lecteur multimédia de HONTAVYR pour PC Windows et Android. Il réunit lecture audio et vidéo, bibliothèque locale, personnalisation visuelle et Studio de création audio/vidéo.",["ANDROID & MULTIMÉDIA","EN DÉVELOPPEMENT"],"",null,[["Détails","/projects/nexplayer",false]])+
project("NexGroup Manager","SERVICE À DOCUMENTER","Projet de gestion des groupes Telegram, dédié à l’organisation, à la modération et à l’automatisation des communautés.",["GESTION DE COMMUNAUTÉS","SERVICE À DOCUMENTER"],"",null,[["Détails","/projects/nexgroup",false]])+
project("NexCanal Manager","SERVICE À DOCUMENTER","Projet d’automatisation éditoriale et de gestion de canaux Telegram.",["GESTION DE CANAUX","SERVICE À DOCUMENTER"],"",null,[["Détails","/projects/nexcanal",false]])+
project("NexNews","CANAL PUBLIC","Initiative de veille et de diffusion d’actualités technologiques de l’écosystème HONTAVYR.",["ACTUALITÉS & VEILLE","CANAL PUBLIC"],"",null,[["Détails","/projects/nexnews",false],["Canal d’actualités","https://t.me/thenexnews",true]])+
project("AnimEXis","CANAL PUBLIC","Initiative éditoriale consacrée aux anime, à la culture otaku, aux citations et aux actualités de divertissement.",["ANIME & CULTURE","CANAL PUBLIC"],"",null,[["Détails","/projects/animexis",false],["Chaîne WhatsApp","https://whatsapp.com/channel/0029VbC3Uo00LKZNYkEQ9m03",true]])+
project("NexAnime","PROJET À DOCUMENTER","Projet de l’écosystème orienté découverte et culture anime. Ses fonctionnalités et son accès autonome restent à documenter.",["ANIME & DÉCOUVERTE","PROJET À DOCUMENTER"],"",null,[["Détails","/projects/nexanime",false]])+
'</div></section>',

"/contact":()=>"<section class=\"page-hero\"><div class=\"shell\"><div class=\"crumb\">HONTAVYR · CONTACTS OFFICIELS</div><h1>Construisons <span class=\"gradient\">ensemble.</span></h1><p>Retrouvez les canaux officiels de HONTAVYR pour vos projets, vos collaborations et les actualités de notre écosystème.</p></div></section><section class=\"section shell\"><div class=\"contacts\"><a class=\"contact\" href=\"mailto:thenexustech01@gmail.com\" ><span class=\"contact-dot\"></span><h3>Email officiel</h3><p>thenexustech01@gmail.com</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://github.com/Nexus-tech-01\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>GitHub</h3><p>Nexus-tech-01</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://t.me/thenexusorigin\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>Telegram · annonces</h3><p>@thenexusorigin</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://t.me/thenexnews\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>Telegram · actualités</h3><p>@thenexnews</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://t.me/hontyx_hontavyr\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>Telegram · HONTAVYR</h3><p>@hontyx_hontavyr</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://whatsapp.com/channel/0029VbDkWGYHltYHGr1HHQ07\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>WhatsApp · chaîne</h3><p>Annonces et nouveautés</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://t.me/Tresortelegramgroup\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>Telegram · communauté</h3><p>@Tresortelegramgroup</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://t.me/hackergrouptel\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>Telegram · cybersécurité</h3><p>@hackergrouptel</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://t.me/tresor20001\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>Telegram · fondateur</h3><p>@tresor20001</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://tresor-hontonnou-portfolio-six.vercel.app\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>Portfolio du fondateur</h3><p>HONTYX</p><span class=\"arrow\">↗</span></a><a class=\"contact\" href=\"https://t.me/tresor_universe\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"contact-dot\"></span><h3>Telegram · univers</h3><p>@tresor_universe</p><span class=\"arrow\">↗</span></a></div></section>",

"/privacy":()=>'<section class="page-hero"><div class="shell"><div class="crumb">CONFIDENTIALITÉ</div><h1>Protection des <span class="gradient">informations.</span></h1><p>HONTAVYR limite l’utilisation des informations transmises à ce qui est nécessaire pour traiter une candidature, répondre à un contact ou faire fonctionner ses services.</p></div></section>'+
'<section class="section shell"><div class="mission"><article class="mission-main" data-r="l"><span class="eyebrow">PRINCIPE</span><h3>Collecter moins, protéger mieux.</h3><p>Les données ne doivent pas être conservées sans raison. Les informations de candidature servent uniquement à l’étude du profil et à l’organisation du recrutement.</p></article><article class="mission-side" data-r="r"><div class="kicker">BONNES PRATIQUES</div><div class="principles"><div class="principle"><b>01</b><div><strong>Minimisation</strong><span>Ne demander que ce qui est utile.</span></div></div><div class="principle"><b>02</b><div><strong>Sécurité</strong><span>Limiter les accès et protéger les échanges.</span></div></div><div class="principle"><b>03</b><div><strong>Transparence</strong><span>Expliquer clairement l’usage des informations.</span></div></div></div></article></div></section>',

"/dev":()=>"<section class=\"page-hero\"><div class=\"shell\"><div class=\"crumb\">HONTAVYR · LEADERSHIP & ENGINEERING</div><h1>Les personnes derrière <span class=\"gradient\">HONTAVYR.</span></h1><p>Une équipe pluridisciplinaire qui construit, sécurise et fait évoluer les technologies de demain.</p></div></section><section class=\"section shell\"><div class=\"section-head\"><div><div class=\"kicker\">NOTRE ÉQUIPE</div><h2>Leadership & <em>développement.</em></h2></div><p>Des responsabilités complémentaires, une vision commune.</p></div><div class=\"team-grid\"><article class=\"team-card team-hontyx\"><div class=\"founder-intro\"><div class=\"team-avatar\"><img src=\"https://avatars.githubusercontent.com/u/232972883?v=4\" alt=\"Avatar GitHub de HONTYX\" width=\"112\" height=\"112\" loading=\"lazy\"></div><div><div class=\"founder-role\">Founder &amp; CEO · HONTAVYR</div><h3>HONTYX</h3><p class=\"founder-name\">Trésor HONTONNOU</p></div></div><p class=\"founder-bio\">Fondateur de HONTAVYR, développeur web et créateur de bots. HONTYX conçoit des produits et des écosystèmes numériques à la croisée de l’intelligence artificielle, de la cybersécurité, de l’automatisation et de l’ingénierie logicielle.</p><div class=\"founder-tags\"><span>Intelligence artificielle</span><span>Cybersécurité</span><span>Bot engineering</span><span>Développement web</span><span>Automatisation</span><span>Architecture logicielle</span><span>Vision produit</span></div><div class=\"founder-layout\"><section class=\"founder-block\"><h4>Vision &amp; responsabilités</h4><p>Définition de la stratégie technologique, conception des produits, direction des initiatives d’innovation et coordination des équipes. Construire des technologies utiles, fiables et accessibles, et développer un groupe technologique ambitieux.</p><p>Axes de développement : IA, sécurité numérique, robotique et ingénierie avancée.</p></section><section class=\"founder-block\"><h4>Projets phares HONTAVYR</h4><div class=\"founder-projects\"><a href=\"/projects/hontix\">HONTIX — automatisation WhatsApp ↗</a><a href=\"https://hontix-connect.vercel.app/\" target=\"_blank\" rel=\"noopener noreferrer\">HONTIX Connect — gestion multisession ↗</a><a href=\"/projects/hontaai\">HontaAI — assistant intelligent ↗</a><a href=\"/projects/knowme\">KnowMe — plateforme sociale ↗</a><a href=\"/projects/nexai\">NexAI — écosystème Telegram ↗</a></div></section></div><div class=\"founder-links\"><a class=\"go\" href=\"https://tresor-hontonnou-portfolio-six.vercel.app\" target=\"_blank\" rel=\"noopener noreferrer\">Portfolio ↗</a><a class=\"go\" href=\"https://github.com/Tresor562\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub ↗</a><a class=\"go\" href=\"https://github.com/Nexus-tech-01\" target=\"_blank\" rel=\"noopener noreferrer\">Organisation ↗</a><a class=\"go\" href=\"https://t.me/tresor20001\" target=\"_blank\" rel=\"noopener noreferrer\">Telegram ↗</a><a class=\"go\" href=\"https://t.me/hontyx_hontavyr\" target=\"_blank\" rel=\"noopener noreferrer\">Communauté ↗</a></div></article><article class=\"team-card team-kadmiel\"><div class=\"team-avatar\"><img src=\"https://avatars.githubusercontent.com/u/183375980?v=4\" alt=\"Avatar GitHub de Kadmiel\" width=\"72\" height=\"72\" loading=\"lazy\"></div><div class=\"kicker\">CTO · Direction technique</div><h3>Kadmiel</h3><p>Direction technique, architecture et coordination du développement. Travaux publics en cybersécurité offensive et défensive, Purple Team, reverse engineering, criminalistique numérique, IA locale et automatisation.</p><div class=\"kd-links\"><a class=\"go\" href=\"https://github.com/kadohack12\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub ↗</a><a class=\"go\" href=\"https://kadohack12.pages.dev/\" target=\"_blank\" rel=\"noopener noreferrer\">Portfolio ↗</a><a class=\"go\" href=\"https://kadohacklabs.blogspot.com\" target=\"_blank\" rel=\"noopener noreferrer\">Blog ↗</a><a class=\"go\" href=\"https://kadohack12.github.io/everything-for-hacking/\" target=\"_blank\" rel=\"noopener noreferrer\">Cours &amp; writeups ↗</a></div><details class=\"kd-details\"><summary>Compétences, contributions et projets personnels</summary><p>Souveraineté des données, validation humaine des actions sensibles, documentation reproductible.</p><div class=\"kd-stack\"><span>Python</span><span>Go</span><span>TypeScript</span><span>JavaScript</span><span>Bash</span><span>PowerShell</span><span>Linux</span><span>Docker</span><span>React</span><span>Next.js</span><span>Ansible</span><span>Git</span><span>Wireshark</span><span>Ollama</span></div><div class=\"kd-stats\"><div><strong>25</strong><small>dépôts publics</small></div><div><strong>619</strong><small>writeups du corpus</small></div><div><strong>13</strong><small>contributeurs</small></div><div><strong>5</strong><small>modules de cours</small></div><div><strong>36</strong><small>fiches de cours</small></div></div><p class=\"kd-note\">Chiffres déclarés dans son README au 1er décembre 2026. Le corpus de writeups est collaboratif et comprend des contributions externes.</p><h4>Réalisations et dépôts personnels</h4><div class=\"kd-repos\"><div><a class=\"go\" href=\"https://github.com/kadohack12/everything-for-hacking\" target=\"_blank\" rel=\"noopener noreferrer\">Everything for Hacking ↗</a><p>Corpus collaboratif de cours et de solutions CTF en français.</p></div><div><a class=\"go\" href=\"https://github.com/kadohack12/binscope\" target=\"_blank\" rel=\"noopener noreferrer\">BinScope ↗</a><p>Triage et analyse de fichiers binaires ELF et PE.</p></div><div><a class=\"go\" href=\"https://github.com/kadohack12/aisec\" target=\"_blank\" rel=\"noopener noreferrer\">AISec ↗</a><p>Assistant de sécurité en langage naturel avec garde-fous.</p></div><div><a class=\"go\" href=\"https://github.com/kadohack12/Lockstate\" target=\"_blank\" rel=\"noopener noreferrer\">Lockstate ↗</a><p>Audit de sécurité local et hors ligne en Go.</p></div><div><a class=\"go\" href=\"https://github.com/kadohack12/NeuroChef\" target=\"_blank\" rel=\"noopener noreferrer\">NeuroChef ↗</a><p>Décodage de flux d’octets et reconnaissance de formats.</p></div><div><a class=\"go\" href=\"https://github.com/kadohack12/guide-wireshark\" target=\"_blank\" rel=\"noopener noreferrer\">Guide Wireshark ↗</a><p>Formation à l’analyse réseau et exercices pratiques.</p></div><div><a class=\"go\" href=\"https://github.com/kadohack12/system-hardening-hub\" target=\"_blank\" rel=\"noopener noreferrer\">System Hardening Hub ↗</a><p>Ressources de durcissement Windows et Linux.</p></div><div><a class=\"go\" href=\"https://github.com/kadohack12/dogbolt-mcp\" target=\"_blank\" rel=\"noopener noreferrer\">Dogbolt MCP ↗</a><p>Intégration de décompilateurs aux clients IA via MCP.</p></div><div><a class=\"go\" href=\"https://github.com/kadohack12/CheckSafe\" target=\"_blank\" rel=\"noopener noreferrer\">CheckSafe ↗</a><p>Projet de détection de messages d’arnaque.</p></div><div><a class=\"go\" href=\"https://github.com/kadohack12/ai-machine-advisor\" target=\"_blank\" rel=\"noopener noreferrer\">AI Machine Advisor ↗</a><p>Choix de modèles d’IA adaptés au matériel.</p></div></div><p class=\"kd-note\">Projets personnels ou collaboratifs, distincts du catalogue HONTAVYR. <a class=\"go\" href=\"https://github.com/kadohack12/kadohack12/blob/main/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">Source : README GitHub ↗</a></p></details></article><article class=\"team-card team-laurent\"><div class=\"team-avatar\"><img src=\"/laurent-logo.jpg\" alt=\"Portrait de Laurent Moulero Glago\" loading=\"lazy\" decoding=\"async\" style=\"width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block\"></div><div class=\"kicker\">COO · Direction des opérations</div><h3>Laurent Moulero Glago</h3><p>Directeur des opérations de HONTAVYR. Coordination des activités et des projets, avec des intérêts en développement logiciel, robotique et création numérique.</p><div class=\"kd-links\"><a class=\"go\" href=\"https://6b2bb23f2639a763663f5f7b--laurent-moulero-glago-portfolio.netlify.app/\" target=\"_blank\" rel=\"noopener noreferrer\">Voir son portfolio ↗</a></div><details class=\"kd-details\"><summary>Compétences et projets personnels</summary><div class=\"kd-stack\"><span>Python</span><span>Godot</span><span>Robotique</span><span>Informatique</span></div><h4>Projets personnels</h4><div class=\"kd-repos\"><div>KHAERYS</div><div>Nox Codes</div><div>Nox Academia</div></div></details></article><article class=\"team-card\"><div class=\"team-avatar\">J</div><div class=\"kicker\">CFO · Finance</div><h3>Juliana</h3><p>Gestion financière et suivi budgétaire.</p></article><article class=\"team-card\"><div class=\"team-avatar\">G</div><div class=\"kicker\">CMO · Marketing</div><h3>George</h3><p>Communication et développement de la marque.</p></article><article class=\"team-card\"><div class=\"team-avatar\">P</div><div class=\"kicker\">CIO · Systèmes d'information</div><h3>Prudencio</h3><p>Gouvernance des systèmes et information.</p></article><article class=\"team-card\"><div class=\"team-avatar\">B</div><div class=\"kicker\">CPO · Produit</div><h3>Barnabas</h3><p>Vision produit et priorisation.</p></article></div></section><section class=\"section tight shell\"><div class=\"actions\"><a class=\"btn primary route\" href=\"/contact\">Collaborer avec nous ↗</a><a class=\"btn route\" href=\"/projects\">Découvrir nos projets</a></div></section>"
};

function reveal(){
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced){$$("[data-r]").forEach(el=>el.classList.add("in"));return}
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -5%"});
  $$("[data-r]").forEach(el=>io.observe(el));
}
function startNetwork(){
  const c=$("#net"); if(!c||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const ctx=c.getContext("2d"); let w=0,h=0,pts=[];
  function resize(){const r=c.getBoundingClientRect();w=r.width;h=r.height;c.width=w*devicePixelRatio;c.height=h*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);pts=Array.from({length:Math.min(42,Math.max(20,Math.floor(w/34)))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.14,vy:(Math.random()-.5)*.12}))}
  function draw(){ctx.clearRect(0,0,w,h);pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.fillStyle="rgba(56,231,255,.5)";ctx.beginPath();ctx.arc(p.x,p.y,1.2,0,Math.PI*2);ctx.fill()});for(let i=0;i<pts.length;i++){for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){ctx.strokeStyle="rgba(35,151,255,"+(0.12*(1-d/120))+")";ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}}requestAnimationFrame(draw)}
  resize();draw();addEventListener("resize",resize,{passive:true});
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
function render(path,push){
  path=pages[path]?path:"/";
  if(push)history.pushState({}, "", path);
  app.innerHTML='<div class="page">'+pages[path]()+"</div>";
  document.title=path==="/"?"HONTAVYR — Site officiel | Technologie et innovation":(routes.find(r=>r[0]===path)?.[1]||"Confidentialité")+" | HONTAVYR";
  const canonical="https://hontavyr.vercel.app"+path;
  document.querySelector('link[rel="canonical"]')?.setAttribute("href",canonical);
  document.querySelector('meta[property="og:url"]')?.setAttribute("content",canonical);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content",document.title);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute("content",document.title);
  renderNav();setMenu(false);reveal();startNetwork();window.scrollTo(0,0);
  const emblem=$("#emblem");
  if(emblem&&matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    const hero=emblem.closest(".hero");hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;emblem.style.transform="perspective(1000px) rotateX("+(-y*4)+"deg) rotateY("+(x*5)+"deg)"});
    hero.addEventListener("pointerleave",()=>emblem.style.transform="");
  }
}
document.addEventListener("click",e=>{const a=e.target.closest("a.route");if(!a)return;const u=new URL(a.href,location.href);if(u.origin!==location.origin)return;e.preventDefault();render(u.pathname,true)});
addEventListener("popstate",()=>render(currentPath(),false));
render(currentPath(),false);

(function hontaAI(){
  const fab=$("#haiFab"), panel=$("#haiPanel"), log=$("#haiLog"), form=$("#haiForm"),
        input=$("#haiInput"), close=$("#haiClose"), send=$("#haiSend"), suggests=$("#haiSuggests");
  if(!fab||!panel)return;

  const GREETING="Bonjour 👋 Je suis **HontaAI**, l'assistant officiel de **HONTAVYR**. Je peux vous présenter notre écosystème, nos projets phares ou vous orienter vers l'équipe. Que souhaitez-vous savoir ?";
  let history=[], busy=false, greeted=false;

  function escapeHtml(s){
    return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
  function format(text){
    return escapeHtml(text)
      .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
      .replace(/`([^`]+)`/g,"<code>$1</code>")
      .replace(/^[-•]\s+(.+)$/gm,"<span class=\"hai-li\">$1</span>")
      .replace(/\n{2,}/g,"</p><p>")
      .replace(/\n/g,"<br>");
  }
  function bubble(role,text){
    const el=document.createElement("div");
    el.className="hai-msg "+role;
    el.innerHTML='<div class="hai-bubble"><p>'+format(text)+"</p></div>";
    log.appendChild(el);
    log.scrollTop=log.scrollHeight;
    return el;
  }
  function typing(){
    const el=document.createElement("div");
    el.className="hai-msg bot hai-typing";
    el.innerHTML='<div class="hai-bubble"><i></i><i></i><i></i></div>';
    log.appendChild(el);
    log.scrollTop=log.scrollHeight;
    return el;
  }
  function open(){
    panel.classList.add("open");
    panel.setAttribute("aria-hidden","false");
    fab.setAttribute("aria-expanded","true");
    if(!greeted){greeted=true;bubble("bot",GREETING)}
    setTimeout(()=>input.focus(),180);
  }
  function shut(){
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden","true");
    fab.setAttribute("aria-expanded","false");
  }
  fab.addEventListener("click",()=>panel.classList.contains("open")?shut():open());
  close.addEventListener("click",shut);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panel.classList.contains("open"))shut()});

  input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,132)+"px"});
  input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});

  suggests.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if(!b||busy)return;
    input.value=b.textContent.trim();
    form.requestSubmit();
  });

  async function ask(text){
    busy=true; send.disabled=true;
    suggests.style.display="none";
    bubble("user",text);
    history.push({role:"user",content:text});
    const t=typing();
    try{
      const r=await fetch("/api/chat",{
        method:"POST",
        headers:{"content-type":"application/json"},
        body:JSON.stringify({messages:history.slice(-10)})
      });
      const data=await r.json().catch(()=>({}));
      t.remove();
      const reply=data.reply||data.error||"Je n'ai pas pu répondre. Réessayez dans un instant.";
      bubble("bot",reply);
      if(data.reply)history.push({role:"assistant",content:reply});
    }catch{
      t.remove();
      bubble("bot","Connexion impossible. Vérifiez votre réseau et réessayez.");
    }finally{
      busy=false; send.disabled=false; input.value="";
      input.style.height="auto"; input.focus();
    }
  }

  form.addEventListener("submit",e=>{
    e.preventDefault();
    const text=input.value.trim();
    if(!text||busy)return;
    ask(text);
  });
})();
