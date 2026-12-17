from pathlib import Path
from html import escape as esc
from urllib.parse import urlparse, urlencode
import json
from hashlib import sha256
from PIL import Image
from cases import cases, captions, airport_survey, takeaways
D=Path(__file__).resolve().parent
ref=json.loads((D/'content.json').read_text(encoding='utf-8'))
def url(u):return '/assets/'+Path(urlparse(u).path).stem+'.webp'
for p in cases:
 p['images']=list(dict.fromkeys(url(i['src']) for i in ref['projectData'][p['key']]['imgs']))
 p['preview']=next(url(x['src']) for x in ref['home']['imgs'] if x['alt'] and p['name'][0].upper() in x['alt'].upper())
# Figures 60, 59 and 62 from Nerea's degree project, then two service concepts.
airport=next(p for p in cases if p['key']=='airport')['images']
airport[2]='/assets/bilbao-modularidad.jpg'
airport.extend(['/assets/bilbao-senal.webp','/assets/bilbao-ruedas.webp'])
books=next(p for p in cases if p['key']=='casa-del-libro')['images']
books.extend(['/assets/casa-cafeteria.webp','/assets/casa-alquiler.webp'])
portrait=url(ref['home']['imgs'][-1]['src'])
mail='nerea.marcos@alumnos.udit.es'
linkedin='https://www.linkedin.com/in/nerea-marcos-ajanguiz-a77078384'
# Continuous centreline traced from Nerea's NMA artwork.
stroke='M36 263 V69 C36 29 78 24 104 54 L268 246 C294 276 333 266 333 225 V68 C333 29 372 25 396 53 L489 165 Q521 202 552 165 L648 52 C674 23 710 31 710 68 V251 Q710 281 728 251 L862 57 Q888 14 916 57 L1044 263'
def logo(cls=''):
 return f'<svg class="{cls}" viewBox="0 0 1080 300" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="{stroke}" stroke="currentColor" stroke-width="71" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>'
(D/'assets/favicon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080"><rect width="1080" height="1080" fill="#ff5825" rx="150"/><path transform="translate(55 410) scale(.9)" fill="none" stroke="#111" stroke-width="78" stroke-linecap="round" d="'+stroke+'"/></svg>')
rentify_cover=next(p['images'][0] for p in cases if p['key']=='rentify')
def img(src,alt='',eager=False):
 w,h=Image.open(D/src[1:]).size
 picture=f'<img src="{src}" alt="{esc(alt)}" width="{w}" height="{h}" decoding="async" loading="{"eager" if eager else "lazy"}" draggable="false">'
 if src==rentify_cover:
  return f'<span class="rentify-cover">{picture}</span>'
 return picture
def t(es,en):return (es,en)[lang]
def project(p):return base+'proyectos/'+p['slug']+'/'
def home_link(ident):return base+'#'+ident
def signature():
 return f'''<div class="signature" aria-hidden="true"><svg class="joined" viewBox="0 0 1080 300" fill="none" stroke-width="71" stroke-linecap="round" stroke-linejoin="round"><path class="trail" pathLength="1"></path></svg><div class="wire before"></div><div class="solid">{logo('ink')}<canvas class="volume" aria-hidden="true"></canvas></div><div class="wire after"></div></div>'''
def chrome(p=None):
 path='proyectos/'+p['slug']+'/' if p else ''
 sections=[('inicio',t('Inicio','Home')),('presentacion',t('Presentación','Introduction')),('proyectos',t('Proyectos','Projects')),('sobre-mi',t('Sobre mí','About me')),('como-diseno',t('Cómo diseño','My process')),('contacto',t('Contacto','Contact'))]
 links=''.join(f'<a href="{home_link(ident)}" data-section="{ident}"><small>0{i}</small><span>{name}</span></a>' for i,(ident,name) in enumerate(sections,1))
 return f'''<a href="#main" class="skip">{t('Saltar al contenido','Skip to content')}</a>
<header><button type="button" class="menu-open" aria-label="{t('Abrir menú','Open menu')}" aria-haspopup="dialog" aria-controls="menu" aria-expanded="false" title="{t('Menú','Menu')}"><span class="menu-grid" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="index" aria-hidden="true"><b>{'03' if p else '01'}</b><span> / 06</span></span></button>
<a class="mini" aria-label="{t('Inicio','Home')}" href="{home_link('inicio')}">{logo() if p else signature()}</a>
<nav class="locale" data-choice="{t('es','en')}" aria-label="{t('Idioma','Language')}"><a href="/{path}" lang="es" hreflang="es" aria-label="Español" {"aria-current=true" if not lang else ""}>ES</a><a href="/en/{path}" lang="en" hreflang="en" aria-label="English" {"aria-current=true" if lang else ""}>EN</a><span class="switch-thumb" aria-hidden="true"></span></nav></header>
<dialog id="menu" aria-label="{t('Menú','Menu')}"><div class="menu-inner"><div class="menu-head"><button class="close" type="button" aria-label="{t('Cerrar menú','Close menu')}" autofocus></button></div><nav class="menu-items">{links}</nav><div class="menu-contact">{contact_items()}</div></div></dialog>'''
def asset(name):
 return '/'+name+'?v='+sha256((D/name).read_bytes()).hexdigest()[:10]

def page(body,p=None):
 out=D/base.strip('/') if not p else D/project(p).strip('/')
 out.mkdir(exist_ok=True,parents=True)
 title=p['name'][lang]+' — Nerea Marcos' if p else 'Nerea Marcos Ajanguiz — '+t('UX y diseño industrial','UX & Industrial Design')
 desc=p['title'][lang] if p else t('Portfolio de Nerea Marcos. Investigación UX, diseño de productos y servicios digitales y diseño industrial.','Nerea Marcos’ portfolio. UX research, digital product and service design, and industrial design.')
 orbit=('<script defer src="'+asset('orbit.js')+'"></script>') if not p else ''
 html=f'''<!doctype html>
<html lang="{t('es','en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#ffffff">
<title>{esc(title)}</title><meta name="description" content="{esc(desc)}"><link rel="icon" href="/assets/favicon.svg"><link rel="preload" href="/assets/inter-bold.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/inter.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="{asset('styles.css')}"><script defer src="{asset('main.js')}"></script>{orbit}</head>
<body class="{'case' if p else 'home'}">{chrome(p)}<main id="main">{body}</main>
<footer><span>Nerea Marcos Ajanguiz © 2026 / {t("Diseño en proceso constante.","Design in progress.")}</span><a href="#{('top' if p else 'inicio')}">{t('Volver arriba','Back to top')}</a></footer></body></html>'''
 # Root-relative links would escape the /Portfolio/ prefix on GitHub Pages.
 # Compute the path back to the site root for each generated document.
 root='../'*len(out.relative_to(D).parts) or './'
 html=html.replace('href="/',f'href="{root}').replace('src="/',f'src="{root}')
 (out/'index.html').write_text(html,encoding='utf-8')
def front():
 return f'''<section id="inicio" class="opening" aria-label="{t('Monograma de Nerea Marcos Ajanguiz','Nerea Marcos Ajanguiz monogram')}">
 <div class="splash">
 <div class="splash-foot"><div class="identity"><strong>Nerea Marcos Ajanguiz</strong><span>{t('UX + Diseño industrial','UX + Industrial Design')}</span></div>
 <button class="replay" type="button" aria-label="{t('Repetir animación del logo','Replay logo animation')}"><i class="repeat-icon"></i>{t('Repetir','Replay')}</button></div>
 </div></section>
 <section id="presentacion" class="intro screen">
 <div class="intro-body"><h1>Nerea Marcos Ajanguiz</h1>
 <div class="intro-summary"><p class="intro-copy">{t('Soy ingeniera en Diseño Industrial y curso el Máster Oficial en Experiencia de Usuario para el Diseño de Productos y Servicios Digitales en UDIT, Madrid.','I’m an industrial design engineer studying for a master’s in User Experience for Digital Product and Service Design at UDIT in Madrid.')}</p>
 <p class="intro-copy">{t('Investigo cómo usamos las pantallas, los espacios y los objetos para diseñar experiencias más intuitivas.','I study how people use screens, spaces and objects to design more intuitive experiences.')}</p>
 <a href="#proyectos" class="go">{t('Ver proyectos','View projects')}</a></div></div></section>'''
def media_button(cls,es,en):
 return f'<button type="button" class="{cls}" aria-label="{t(es,en)}"></button>'

def transport(orbit=False):
 return (media_button('orbit-prev','Proyecto anterior','Previous project')+
         media_button('orbit-play','Pausar giro automático','Pause rotation')+
         media_button('orbit-next','Proyecto siguiente','Next project') if orbit else
         media_button('previous','Imagen anterior','Previous image')+
         media_button('pause','Pausar','Pause')+
         media_button('next','Imagen siguiente','Next image'))

def work():
 cards=rows=''
 for i,p in enumerate(cases):
  title=p['name'][lang];cat=p['cat'][lang]
  cards+=f'<a class="orbit-card" href="{project(p)}" data-name="{title}" data-number="{i+1:02d}" data-category="{cat}" draggable="false" aria-label="{t("Ver","View")} {i+1:02d} {title}"><span class="orbit-card-image">{img(p["preview"],eager=True)}</span></a>'
  rows+=f'<a class="row" href="{project(p)}"><div class="row-shot">{img(p["preview"])}</div><span class="row-title"><b class="project-number">{i+1:02d}</b> {title}</span><small>{cat}</small><small>{p["year"]}</small></a>'
 return f'''<section id="proyectos" class="work screen">
 <div class="section-top"><h2>{t('Proyectos','Projects')}</h2><div class="view-switch" data-choice="gallery" role="group" aria-label="{t("Vista de proyectos","Project view")}"><button class="view-button" data-view="gallery" aria-pressed="true">{t('Galería','Gallery')}</button><button class="view-button" data-view="list" aria-pressed="false">{t('Lista','List')}</button><span class="switch-thumb" aria-hidden="true"></span></div></div>
 <div class="orbit-wrapper"><div class="orbit-stage" role="region" aria-label="{t('Carrusel de proyectos','Project carousel')}" tabindex="0">{cards}</div>
 <div class="selection"><a class="orbit-selected" href="{project(cases[0])}"><h3 class="orbit-title"><b class="project-number">01</b> <span class="project-name">{cases[0]["name"][lang]}</span></h3><span class="orbit-category">{cases[0]['cat'][lang]}</span></a></div>
 <div class="wheel-foot"><div class="controls">{transport(True)}</div></div>
 <div class="skip" aria-live="polite"><span class="orbit-announcement"></span></div></div><div id="list-view" hidden>{rows}</div></section>'''
def about():
 return f'''<section id="sobre-mi" class="about screen">
 <div class="portrait-grid"><h2 class="about-title"><span>{t('Sobre','About')}</span> <span>{t('mí','me')}</span></h2>
 <div class="bio left"><h3>{t('De Bilbao a Madrid','From Bilbao to Madrid')}</h3><p>{t('Me formé en Ingeniería en Diseño Industrial en la Universidad de Deusto. Tras un Erasmus en Groningen, me mudé a Madrid para especializarme en UX en UDIT.','I studied Industrial Design Engineering at the University of Deusto. After an Erasmus semester in Groningen, I moved to Madrid to specialise in UX at UDIT.')}</p></div>
 <figure class="portrait"><svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><clipPath id="profile" clipPathUnits="objectBoundingBox"><path transform="scale(.0009765625 .001097695)" d="M84 911 Q86 893 115 881 L105 847 Q104 833 123 818 L127 807 Q118 799 120 787 Q120 765 135 751 Q115 720 127 675 Q138 632 168 576 Q184 524 204 528 L345 504 L355 309 Q357 119 438 58 Q471 28 507 44 Q545 21 603 69 Q682 130 702 280 Q716 369 718 459 L728 545 Q796 571 866 601 Q888 595 895 663 Q911 729 890 808 Q909 844 888 877 L879 911Z"/></clipPath></defs></svg>{img(portrait,'Nerea Marcos Ajanguiz')}</figure>
 <div class="bio right"><h3>{t('Del objeto a la pantalla','From objects to screens')}</h3><p>{t('Me interesa el momento en que alguien duda: qué camino tomar en un aeropuerto o dónde pulsar en una app. Ahí es donde empiezo a diseñar.','I’m interested in the moment someone hesitates: which way to go in an airport, or where to tap in an app. That’s where I start designing.')}</p></div>
 </div></section>'''
def diamond(i):
 return f'''<svg viewBox="0 0 400 320" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="silver{i}" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#fafafa"/><stop offset="1" stop-color="#ebebee"/></linearGradient><path id="facet{i}" d="M26 137 L179 17 Q200 1 221 17 L374 137 Q403 160 374 183 L221 303 Q200 319 179 303 L26 183 Q-3 160 26 137Z"/></defs><use href="#facet{i}" fill="url(#silver{i})" stroke="#e8e8ea"/><use href="#facet{i}" class="tint"/></svg>'''

def process():
 phases=[
  (t('Descubrir','Discover'),
   t('Comprender antes de diseñar.','Understand before designing.'),
   t('Empiezo por observar qué hacen las personas y escuchar cómo cuentan su experiencia. Comparo lo que observo con lo que me dicen en las entrevistas y encuestas. Así identifico dónde se repiten las dificultades y decido qué problema abordar.',
     'I start by observing what people do and listening to how they describe their experience. I compare what I observe with what they tell me in interviews and surveys. That helps me spot recurring difficulties and decide which problem to tackle.'),
   t('En el Aeropuerto de Bilbao comparé los recorridos que observé en la terminal con las respuestas de más de 100 personas. El 55,2 % prefería menos señales, pero más claras, durante las obras. Eso me llevó a fijarme en los puntos donde los pasajeros dudaban qué camino tomar.',
     'At Bilbao Airport, I compared the routes I saw passengers take with survey responses from more than 100 people. During construction, 55.2% preferred fewer, clearer signs. That led me to look more closely at the points where passengers hesitated over which way to go.'),0),
  (t('Idear','Ideate'),
   t('Explorar nuevas posibilidades.','Explore new possibilities.'),
   t('Convierto lo que he aprendido en preguntas de diseño. Para cada una dibujo varias alternativas y comparo cómo cambiaría la experiencia con cada opción. Combino las ideas que mejor responden a las necesidades de las personas y elijo cuáles merece la pena probar.',
     'I turn what I’ve learned into design questions. For each one, I sketch several alternatives and compare how each would change the experience. I combine the ideas that best address people’s needs and choose which ones to test.'),
   t('En Rentify me pregunté: si alguien alquila un kit de pintura por primera vez, ¿cómo le ayudo a dar la primera pincelada? Pensé en dos formas de aprender: seguir un tutorial a su ritmo o pedir ayuda a un profesional. Decidí ofrecer ambas junto al alquiler.',
     'For Rentify, I asked myself how I could help someone renting a painting kit make their first brushstroke. I considered two ways to learn: following a tutorial at their own pace or asking an instructor for help. I chose to offer both with the rental.'),1),
  (t('Validar','Validate'),
   t('Convertir ideas en experiencias.','Turn ideas into experiences.'),
   t('Elijo el tipo de prototipo según lo que quiero comprobar. Una maqueta me permite probar cómo encajan las piezas y un prototipo navegable, ver dónde surgen dudas al usar una pantalla. Con cada prueba ajusto la propuesta y explico qué ha cambiado y por qué.',
     'I choose a prototype based on what I need to check. A scale model lets me test how parts fit together, while an interactive prototype helps me see where people hesitate on screen. After each test, I refine the design and explain what changed and why.'),
   t('En el proyecto de mobiliario infantil con IKEA queríamos comprobar si la mesa se podía montar tal y como la habíamos dibujado. Pasamos del modelo 3D a una maqueta de madera cortada a láser. Al montar la mesa a escala pudimos comprobar físicamente si las piezas encajaban.',
     'For our children’s furniture project with IKEA, we wanted to know whether the table could be assembled as drawn. We went from a 3D model to a laser-cut wooden scale model. Assembling the table let us test how the joints fitted together.'),4)]
 btns=panels=''
 for i,(label,heading,desc,example,j) in enumerate(phases):
  btns+=f'<button class="phase" id="phase{i}" aria-pressed="{str(not i).lower()}" aria-controls="detail{i}"><span class="gem">{diamond(i)}<span class="phase-word">{label}</span></span></button>'
  panels+=f'''<div class="phase-detail" id="detail{i}" aria-labelledby="phase{i}" {"" if not i else "hidden"}>
   <h3>{esc(heading)}</h3><p>{esc(desc)}</p>
   <div class="phase-example"><p>{esc(example)}</p><a class="under" href="{project(cases[j])}#fase-{i+1}">{t("Ver proyecto","View project")}: {esc(cases[j]["name"][lang])}</a></div>
  </div>'''
 return f'''<section id="como-diseno" class="method screen"><div class="section-top"><h2>{t('Cómo diseño','My process')}</h2></div><div class="diamonds">{btns}</div><div class="phase-notes">{panels}</div></section>'''
def contact_items():
 to=urlencode({'to':mail})
 gmail='https://mail.google.com/mail/?view=cm&fs=1&'+to
 outlook='https://outlook.live.com/mail/0/deeplink/compose?'+to
 compose=t('Redactar en Gmail','Compose in Gmail')
 options=t('Otras formas de enviar un correo','Other email options')
 return f'''<div class="mail-action"><a href="{esc(gmail)}" target="_blank" rel="noopener noreferrer" aria-label="{compose}: {mail}" title="{compose}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"><rect x="1.5" y="4" width="21" height="16" rx="3"/><path d="M2.5 5.5 12 13l9.5-7.5"/></svg><span>{mail}</span></a>
 <details class="mail-options"><summary aria-label="{options}" title="{options}"><svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 6 4.5 4.5L12.5 6"/></svg></summary>
 <div class="mail-choices"><a href="{esc(gmail)}" target="_blank" rel="noopener noreferrer">Gmail</a><a href="{esc(outlook)}" target="_blank" rel="noopener noreferrer">Outlook</a><a href="mailto:{mail}">{t('App de correo','Default mail app')}</a></div></details></div>
 <a href="{linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn: Nerea Marcos Ajanguiz" title="Nerea Marcos Ajanguiz"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM4.45 9.4v10.2h3.1V9.4ZM6 4.25a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6Zm3.65 5.15v10.2h3.12v-5.06c0-1.42.29-2.67 1.97-2.67 1.65 0 1.69 1.48 1.69 2.76v4.97h3.13v-5.62c0-2.75-.58-4.84-3.79-4.84-1.55 0-2.6.84-3.03 1.68V9.4Z"/></svg><span>Nerea Marcos Ajanguiz</span></a>'''

def contact():
 return f'''<section class="contact" id="contacto" aria-labelledby="contact-title"><div class="contact-body"><div class="contact-intro"><p class="accent">{t('CONTACTO','CONTACT')}</p><h2 id="contact-title">{t('¿Hablamos?','Let’s talk')}</h2>
 <p class="pitch">{t('Actualmente busco prácticas en diseño UX/UI, producto digital e innovación :)','I’m currently looking for an internship in UX/UI design, digital product design and innovation :)')}</p>
 </div><div class="contact-links">
 {contact_items()}
 </div></div></section>'''
# The five mock-ups have different outer margins. Frame the actual device,
# not the exported canvas (left, top, width, height in source pixels).
rentify_bounds={
 6:(52,63,785,1657), 7:(61,85,765,1626), 8:(63,87,761,1627),
 9:(73,130,739,1556), 10:(60,56,768,1668),
}
# Only the active tab changes across the five Spanish prototype screens.
rentify_screens={
 6:('orders','Mis pedidos','My orders'),
 7:('home','Inicio y tutoriales','Home and tutorials'),
 8:('profile','Mi perfil','My profile'),
 9:('explore','Explorar','Explore'),
 10:('explore','Explorar: kit de pintura','Explore: painting kit'),
}
# Source bounds of the visible Sonora prototypes (left, top, width, height).
# Preserve their proportions, including the exploded views.
sonora_bounds={
 5:(65,74,483,548), 6:(72,17,287,448), 7:(60,33,328,505),
 8:(87,232,217,255), 9:(55,144,285,436),
}
def zoom(p,index,label,eager=False):
 caption=captions.get(p['key'],{}).get(index)
 if caption:label=caption[lang]
 subtitle=''
 if caption:
  subject,separator,qualifier=label.partition(' · ')
  subtitle=f'<span class="media-caption">{esc(subject)}'
  if separator:subtitle+=f'<span class="condition"><span class="separator">{esc(separator)}</span>{esc(qualifier)}</span>'
  subtitle+='</span>'
 # Reserve the exact photo footprint before lazy images have downloaded.
 with Image.open(D/p['images'][index][1:]) as picture:
  w,h=picture.size
 phone=p['key']=='casa-del-libro' and index==5
 if phone:label=t('Lecturas Ocultas en el móvil','Lecturas Ocultas on mobile')
 if p['key']=='airport' and index==2:
  label=t('Seis configuraciones de mobiliario modular','Six modular furniture layouts')
 if p['key']=='rentify' and index in rentify_screens:
  tab,es,en=rentify_screens[index]
  label=t(es,en)
 visual=img(p['images'][index],label,eager)
 if phone:
  w,h=790,1616
  visual=f'<span class="book-device">{visual}</span>'
 elif p['key']=='rentify' and index in rentify_bounds:
  x,y,bw,bh=rentify_bounds[index]
  bounds=f'--x:{x};--y:{y};--bw:{bw};--bh:{bh};--iw:{w};--ih:{h}'
  bell='<span class="rentify-bell" aria-hidden="true"></span>' if index==7 else ''
  visual=f'<span class="rentify-device" data-tab="{tab}" data-screen="{index}" style="{bounds}">{visual}{bell}<span class="rentify-tabs" aria-hidden="true"></span></span>'
  w,h=15,32
 elif p['key']=='airport' and index==2:
  w,h=1332,908
  visual=f'<span class="airport-layout">{visual}</span>'
 elif p['key']=='sonora' and index in sonora_bounds:
  x,y,bw,bh=sonora_bounds[index]
  bounds=f'--height:{88*h/bh:.4f}%;--cx:{-100*(x+bw/2)/w:.4f}%;--cy:{-100*(y+bh/2)/h:.4f}%'
  visual=f'<span class="sonora-render" style="{bounds}">{visual}</span>'
 classes='zoom captioned' if caption else 'zoom'
 return f'<button type="button" class="{classes}" style="--intrinsic:{w}px;--ratio:{w}/{h}" aria-label="{t("Ampliar","Enlarge")}: {esc(label)}" data-idx="{index}">{visual}{subtitle}</button>'

def survey():
 figures=''
 for value,es,en in airport_survey:
  percent=str(value).replace('.',t(',','.'))+t(' %','%')
  figures+=f'<figure><span class="survey-value" style="--share:{value}%">{percent}</span> <figcaption>{esc(t(es,en))}</figcaption></figure>'
 return f'<div class="media survey" role="group" aria-label="{t("Encuesta a más de 100 personas","Survey of more than 100 people")}">{figures}</div>'

def media(p,kind,ids,label):
 photos=''.join(zoom(p,j,f'{label} · {i+1}') for i,j in enumerate(ids))
 if kind in ('solo','diptych','compare','research','airport-details'):return f'<div class="media {kind}">{photos}</div>'
 return f'''<div class="media reel {kind}" role="region" aria-label="{esc(label)}"><div class="rail">{photos}</div><div class="rail-controls" hidden>{transport()}</div></div>'''
def process_mark(project_key,k):
 # The extra chapter for Casa del Libro describes services in the ideation phase.
 stage=(0,1,1,2)[k] if project_key=='casa-del-libro' else min(k,2)
 outcomes={
  'rentify':t('Prototipar y comunicar','Prototype and communicate'),
  'casa-del-libro':t('Desarrollar y comunicar','Develop and communicate'),
  'sonora':t('Desarrollar y prototipar','Develop and prototype'),
  'mobiliario-infantil':t('Desarrollar y prototipar','Develop and prototype'),
 }
 name=(t('Descubrir','Discover'),t('Idear','Ideate'),outcomes.get(project_key,t('Validar','Validate')))[stage]
 label=t(f'Fase {stage+1} de 3: {name}',f'Phase {stage+1} of 3: {name}')
 marks=''.join('<i class="current"></i>' if j==stage else '<i></i>' for j in range(3))
 return f'<span class="process-mark" role="img" aria-label="{label}" title="{label}">{marks}</span>'

# Windows on the existing transparent logo strips. Remove uneven empty margins
# between applications without changing the aspect ratios of their marks.
tool_bounds={
 'airport':(43,86,[(27,111),(123,207),(217,299),(307,391),(401,485)]),
 'rentify':(100,438,[(242,671),(864,1296),(1486,1920)]),
 'casa-del-libro':(135,472,[(90,557),(589,1071),(1105,1572),(1609,2077)]),
 'sonora':(155,456,[(97,544),(600,1031),(1066,1637),(1666,2092)]),
 'mobiliario-infantil':(140,506,[(192,720),(853,1344),(1493,1998)]),
}
def tool_icons(p):
 src=p['images'][1]
 top,height,windows=tool_bounds[p['key']]
 strip=img(src)
 icons=''
 for left,right in windows:
  rect=f'--x:{-left/height:.5f}em;--y:{-top/height:.5f}em;width:{(right-left)/height:.5f}em'
  icons+=f'<span style="{rect}">{strip}</span>'
 with Image.open(D/src[1:]) as picture:
  width=picture.width/height
 return f'<div class="tool-icons" aria-hidden="true" style="--strip:{width:.5f}em">{icons}</div>'

def finding(p):
 return f'<div class="finding"><p>{esc(takeaways[p["key"]][lang])}</p></div>'

def paragraphs(text):
 return ''.join(f'<p>{esc(part)}</p>' for part in text.split('\n\n'))

def detail(p,i):
 title,subtitle,desc=[p[k][lang] for k in ('name','title','intro')]
 cat=p.get('detail_cat',p['cat'])[lang]
 team=t('En equipo','Team project') if p['team'] else t('Individual','Individual project')
 prev=cases[(i-1)%len(cases)]
 nxt=cases[(i+1)%len(cases)]
 tools=p['tools']+(['','','',t(' · Impresión 3D',' · 3D printing'),t(' · Corte láser',' · Laser cutting')][i])
 body=f'''<article class="story" id="top"><div class="case-heading"><a class="under" href="{home_link("proyectos")}">{t("Todos los proyectos","All projects")}</a><div><h1>{title}</h1><p>{cat} &nbsp; / &nbsp; {p['year']}</p></div></div>
 <div class="cover cover-{i}">{zoom(p,0,title,True)}</div>
 <div class="story-row lead"><h2>{subtitle}</h2><div class="story-copy">{paragraphs(desc)}<div class="metadata"><div>{team}<br>{tools}</div>{tool_icons(p)}</div></div></div>'''
 for k,(section,copy,blocks) in enumerate(p['sections']):
  extra=' airport-change' if p['key']=='airport' and k==1 else ''
  body+=f'<section class="chapter{extra}" id="fase-{k+1}"><div class="story-row"><div class="chapter-heading">{process_mark(p["key"],k)}<h2>{section[lang]}</h2></div><div class="story-copy">{paragraphs(copy[lang])}</div></div>'
  for kind,idx in blocks:body+=media(p,kind,idx,section[lang])
  if k==0 and p['key']=='airport':body+=survey()
  if k==0 and p['key'] in takeaways:
   body+=finding(p)
  body+='</section>'
 body+=f'''</article><nav class="up-next" aria-label="{t('Navegación de proyectos','Project navigation')}">
 <a class="case-link prev-project" href="{project(prev)}" rel="prev"><small><span aria-hidden="true">←</span> {t('Proyecto anterior:','Previous project:')}</small><strong>{prev['name'][lang]}</strong></a>
 <a class="all-work" href="{home_link("proyectos")}" aria-label="{t('Todos los proyectos','All projects')}" title="{t('Todos los proyectos','All projects')}"><i aria-hidden="true"></i><span>{t('Todos los proyectos','All projects')}</span></a>
 <a class="case-link next-project" href="{project(nxt)}" rel="next"><small>{t('Siguiente proyecto:','Next project:')}</small><strong>{nxt['name'][lang]}</strong></a></nav>
 <dialog id="viewer" aria-label="{t("Imágenes del proyecto","Project images")}"><div class="viewer-in"><div class="viewer-head"><span>{title}</span><button class="close" aria-label="{t("Cerrar","Close")}" autofocus></button></div><img alt=""><div class="viewer-controls">{media_button('previous','Imagen anterior','Previous image')}<span aria-live="polite"></span>{media_button('next','Imagen siguiente','Next image')}</div></div></dialog>'''
 return body
for lang in (0,1):
 base=t('/','/en/')
 page(front()+work()+about()+process()+contact())
 for i,p in enumerate(cases):page(detail(p,i),p)
