// Amir Amin — Four Worlds. i18n + reveal animations.
const I18N = {
en: {
  hero_manifest:"MANIFEST Nº 001 — CARGO: ONE LIFE — STATUS: IN TRANSIT",
  w_author:"The Author", w_operator:"The Operator", w_creator:"The Creator", w_companion:"The Companion",
  hero_line:"Some lives cannot be contained in a single story.",
  hero_sub:"One person. Four worlds. Infinite connections.",
  cta_novel:"Enter the Novel", cta_cv:"Download CV",
  ch1_kicker:"CHAPTER I — THE AUTHOR", ch1_title:"The Page",
  novel_text:"Arabic dark-fantasy novel, about 200 pages, published in 2025 by Dar Al-Reda. Dedicated to my parents.",
  novel_fb:"Follow the novel on Facebook", novel_es:"The novel in Spanish — MR. L",
  note_label:"FIELD NOTE", note_text:"The novel is also becoming a manga, and its Spanish video edition grows episode by episode on MR. L.",
  ch2_kicker:"CHAPTER II — THE OPERATOR", ch2_title:"The Port",
  about_1:"Logistics coordinator with several years of experience keeping deliveries and shipments on schedule. Day to day I track cargo from port to warehouse, coordinate between the warehouse, suppliers and the finance team, and keep the documents and reports in order.",
  about_2:"I work in Odoo ERP and Salesforce CRM, with advanced Excel. I verify purchasing and shipping documents, including bills of lading, work with customs agents on the Nafeza system, and negotiate to cut demurrage and container detention fees.",
  about_3:"Before logistics I worked in project and property management at Edara Property Management (SODIC), and earlier as a customer service consultant at Vodafone. I hold a law degree (LL.B.) from Ain Shams University, which taught me to read contracts closely and to be exact with paperwork.",
  custody_title:"Chain of Custody — Career Manifest",
  stamp_cleared:"CLEARED", stamp_current:"CURRENT POST",
  job1_role:"Customer Service Consultant", job1_text:"2017 – 2020. Daily customer service in CRM systems, meeting quality targets (CSAT).",
  job2_text:"2022 – 2024. Assistant project manager and office coordinator (EDNC project), and engineering department administration (Villette project).",
  job3_role:"Operations & Delivery Coordinator", job3_text:"2024 – 2025. Final stage of order fulfilment, coordination between purchasing, warehouse and technical teams, and checking documents before handover to the client.",
  job4_role:"Logistics Operations Coordinator", job4_text:"2025 – present. Purchase orders for materials and packaging, stock and delivery monitoring, supplier contact, bills of lading and customs coordination on Nafeza, full Odoo ERP work, and weekly supplier and customs reports for finance.",
  fact_based_k:"BASED IN", fact_based_v:"Cairo, Egypt", fact_edu_k:"EDUCATION", fact_edu_v:"Law degree, Ain Shams University",
  fact_lang_k:"LANGUAGES", fact_lang_v:"Arabic · English · Spanish", fact_tools_k:"SYSTEMS",
  ch3_kicker:"CHAPTER III — THE CREATOR", ch3_title:"The Screen",
  lucero_text:"Videos about different countries and the curiosities of the world — real footage, long stories, one journey at a time.",
  mrl_text:"Zaman al-Abeed in Spanish: video episodes of the novel, chapter by chapter.",
  watch:"Watch the channel ←", kdp_title:"Children’s Books",
  kdp_text:"A series of illustrated coloring books for ages 3 to 8, prepared for Amazon KDP, with more titles coming.",
  ch4_kicker:"CHAPTER IV — THE COMPANION", ch4_title:"The Trail",
  dog_tag:"FIELD JOURNAL · DOGS",
  dog_text:"An Arabic blog with practical, source-based guides on raising and training dogs — six years of raising, training and feeding dogs, written down.",
  read_blog:"Read the blog ←", dog3d_title:"The Dog in 3D",
  dog3d_text:"An interactive 3D corner from the dog-care project — step in and explore.", enter:"Enter ←",
  ch5_kicker:"EPILOGUE — WHAT COMES NEXT", ch5_title:"To Be Continued",
  epilogue_text:"A second book is taking shape, the channels grow episode by episode, and the manifest always has a next shipment. This page is a living manuscript — it changes as the story does.",
  assistant_label:"MEET AMIR'S ASSISTANT",
  assistant_text:"Welcome. I'm the assistant on Amir's page. Ask me about his work, his novel, his projects, or how to reach him — the fastest way is email.",
  link_novel_page:"Novel Page", link_blog:"Dog Blog",
  footer:"© Amir Amin — Cairo, Egypt. Written, shipped and cared for by one person."
},
es: {
  hero_manifest:"MANIFIESTO Nº 001 — CARGA: UNA VIDA — ESTADO: EN TRÁNSITO",
  w_author:"El Autor", w_operator:"El Operador", w_creator:"El Creador", w_companion:"El Compañero",
  hero_line:"Algunas vidas no caben en una sola historia.",
  hero_sub:"Una persona. Cuatro mundos. Conexiones infinitas.",
  cta_novel:"Entrar a la novela", cta_cv:"Descargar CV",
  ch1_kicker:"CAPÍTULO I — EL AUTOR", ch1_title:"La Página",
  novel_text:"Novela árabe de fantasía oscura, unas 200 páginas, publicada en 2025 por Dar Al-Reda. Dedicada a mis padres.",
  novel_fb:"Sigue la novela en Facebook", novel_es:"La novela en español — MR. L",
  note_label:"NOTA DE CAMPO", note_text:"La novela también se está convirtiendo en manga, y su edición en video en español crece episodio a episodio en MR. L.",
  ch2_kicker:"CAPÍTULO II — EL OPERADOR", ch2_title:"El Puerto",
  about_1:"Coordinador de logística con varios años de experiencia manteniendo entregas y envíos en plazo. Día a día sigo la carga del puerto al almacén, coordino entre almacén, proveedores y finanzas, y mantengo en orden documentos e informes.",
  about_2:"Trabajo en Odoo ERP y Salesforce CRM, con Excel avanzado. Verifico documentos de compra y envío, incluidos conocimientos de embarque, trabajo con agentes de aduanas en el sistema Nafeza y negocio para reducir gastos de demora y detención de contenedores.",
  about_3:"Antes de la logística trabajé en gestión de proyectos y propiedades en Edara Property Management (SODIC), y antes como consultor de atención al cliente en Vodafone. Tengo una licenciatura en Derecho (LL.B.) por la Universidad Ain Shams, que me enseñó a leer contratos con atención y a ser exacto con el papeleo.",
  custody_title:"Cadena de Custodia — Manifiesto de Carrera",
  stamp_cleared:"DESPACHADO", stamp_current:"PUESTO ACTUAL",
  job1_role:"Consultor de Atención al Cliente", job1_text:"2017 – 2020. Atención diaria al cliente en sistemas CRM, cumpliendo objetivos de calidad (CSAT).",
  job2_text:"2022 – 2024. Asistente de gestión de proyectos y coordinador de oficina (proyecto EDNC), y administración del departamento de ingeniería (proyecto Villette).",
  job3_role:"Coordinador de Operaciones y Entregas", job3_text:"2024 – 2025. Etapa final del cumplimiento de pedidos, coordinación entre compras, almacén y equipos técnicos, y revisión de documentos antes de la entrega al cliente.",
  job4_role:"Coordinador de Operaciones Logísticas", job4_text:"2025 – actualidad. Órdenes de compra de materiales y embalaje, seguimiento de stock y entregas, contacto con proveedores, conocimientos de embarque y coordinación aduanera en Nafeza, trabajo completo en Odoo ERP e informes semanales para finanzas.",
  fact_based_k:"BASE", fact_based_v:"El Cairo, Egipto", fact_edu_k:"EDUCACIÓN", fact_edu_v:"Licenciatura en Derecho, Universidad Ain Shams",
  fact_lang_k:"IDIOMAS", fact_lang_v:"Árabe · Inglés · Español", fact_tools_k:"SISTEMAS",
  ch3_kicker:"CAPÍTULO III — EL CREADOR", ch3_title:"La Pantalla",
  lucero_text:"Videos sobre diferentes países y las curiosidades del mundo: metraje real, historias largas, un viaje cada vez.",
  mrl_text:"Zaman al-Abeed en español: episodios en video de la novela, capítulo a capítulo.",
  watch:"Ver el canal ←", kdp_title:"Libros Infantiles",
  kdp_text:"Una serie de libros ilustrados para colorear para niños de 3 a 8 años, preparados para Amazon KDP, con más títulos en camino.",
  ch4_kicker:"CAPÍTULO IV — EL COMPAÑERO", ch4_title:"El Sendero",
  dog_tag:"DIARIO DE CAMPO · PERROS",
  dog_text:"Un blog en árabe con guías prácticas y documentadas sobre la crianza y el entrenamiento de perros: seis años de experiencia, puestos por escrito.",
  read_blog:"Leer el blog ←", dog3d_title:"El Perro en 3D",
  dog3d_text:"Un rincón interactivo en 3D del proyecto de cuidado de perros: entra y explora.", enter:"Entrar ←",
  ch5_kicker:"EPÍLOGO — LO QUE VIENE", ch5_title:"Continuará",
  epilogue_text:"Un segundo libro está tomando forma, los canales crecen episodio a episodio, y el manifiesto siempre tiene un próximo envío. Esta página es un manuscrito vivo: cambia a medida que cambia la historia.",
  assistant_label:"CONOCE A LA ASISTENTE DE AMIR",
  assistant_text:"Bienvenido. Soy la asistente en la página de Amir. Pregúntame por su trabajo, su novela, sus proyectos o cómo contactarlo: la vía más rápida es el correo.",
  link_novel_page:"Página de la novela", link_blog:"Blog de perros",
  footer:"© Amir Amin — El Cairo, Egipto. Escrito, enviado y cuidado por una sola persona."
},
ar: {
  hero_manifest:"بيان الشحن رقم ٠٠١ — الحمولة: حياة واحدة — الحالة: في الطريق",
  w_author:"المؤلف", w_operator:"المشغّل", w_creator:"الصانع", w_companion:"الرفيق",
  hero_line:"في حيوات ما تتسعش لحكاية واحدة.",
  hero_sub:"شخص واحد. أربعة عوالم. وصلات لا نهائية.",
  cta_novel:"ادخل عالم الرواية", cta_cv:"حمّل السيرة الذاتية",
  ch1_kicker:"الفصل الأول — المؤلف", ch1_title:"الصفحة",
  novel_text:"رواية فانتازيا عربية داكنة، حوالي ٢٠٠ صفحة، نُشرت عام ٢٠٢٥ عن دار الريدا. مهداة إلى والديّ.",
  novel_fb:"تابع الرواية على فيسبوك", novel_es:"الرواية بالإسبانية — MR. L",
  note_label:"ملحوظة ميدانية", note_text:"الرواية تتحول أيضًا إلى مانجا، ونسختها الإسبانية المصوّرة تكبر حلقة بعد حلقة على قناة MR. L.",
  ch2_kicker:"الفصل الثاني — المشغّل", ch2_title:"الميناء",
  about_1:"منسق لوجستيات بخبرة عدة سنوات في الحفاظ على مواعيد التسليم والشحنات. يوميًا أتابع الشحنة من الميناء إلى المخزن، وأنسق بين المخزن والموردين وفريق المالية، وأحافظ على ترتيب المستندات والتقارير.",
  about_2:"أعمل على Odoo ERP وSalesforce CRM، مع إكسل متقدم. أتحقق من مستندات الشراء والشحن بما فيها بوالص الشحن، وأتعامل مع مخلّصي الجمارك على نظام نافذة، وأتفاوض لخفض رسوم الغرامات واحتجاز الحاويات.",
  about_3:"قبل اللوجستيات عملت في إدارة المشاريع والعقارات لدى Edara Property Management (SODIC)، وقبلها مستشار خدمة عملاء في فودافون. حاصل على ليسانس الحقوق من جامعة عين شمس، وهو ما علّمني قراءة العقود بعناية والدقة في الأوراق.",
  custody_title:"سلسلة العهدة — بيان مسار المهنة",
  stamp_cleared:"تم التخليص", stamp_current:"المنصب الحالي",
  job1_role:"مستشار خدمة عملاء", job1_text:"٢٠١٧ – ٢٠٢٠. خدمة عملاء يومية على أنظمة CRM، مع تحقيق أهداف الجودة (CSAT).",
  job2_text:"٢٠٢٢ – ٢٠٢٤. مساعد مدير مشروع ومنسق مكتب (مشروع EDNC)، وإدارة قسم الهندسة (مشروع Villette).",
  job3_role:"منسق العمليات والتسليم", job3_text:"٢٠٢٤ – ٢٠٢٥. المرحلة الأخيرة من تنفيذ الطلبات، والتنسيق بين المشتريات والمخزن والفرق الفنية، ومراجعة المستندات قبل التسليم للعميل.",
  job4_role:"منسق عمليات لوجستية", job4_text:"٢٠٢٥ – حتى الآن. أوامر شراء المواد والتغليف، ومتابعة المخزون والتسليم، والتواصل مع الموردين، وبوالص الشحن وتنسيق الجمارك على نافذة، وعمل كامل على Odoo ERP، وتقارير أسبوعية عن الموردين والجمارك للمالية.",
  fact_based_k:"المقر", fact_based_v:"القاهرة، مصر", fact_edu_k:"التعليم", fact_edu_v:"ليسانس حقوق، جامعة عين شمس",
  fact_lang_k:"اللغات", fact_lang_v:"العربية · الإنجليزية · الإسبانية", fact_tools_k:"الأنظمة",
  ch3_kicker:"الفصل الثالث — الصانع", ch3_title:"الشاشة",
  lucero_text:"فيديوهات عن دول مختلفة وغرائب العالم — لقطات حقيقية وحكايات طويلة، رحلة في كل مرة.",
  mrl_text:"زمن العبيد بالإسبانية: حلقات مصوّرة من الرواية، فصلًا بعد فصل.",
  watch:"شاهد القناة ←", kdp_title:"كتب الأطفال",
  kdp_text:"سلسلة كتب تلوين مصوّرة للأطفال من ٣ إلى ٨ سنوات، جاهزة لأمازون KDP، مع عناوين جديدة قادمة.",
  ch4_kicker:"الفصل الرابع — الرفيق", ch4_title:"الدرب",
  dog_tag:"يوميات ميدانية · الكلاب",
  dog_text:"مدونة عربية بأدلة عملية موثّقة بالمصادر عن تربية الكلاب وتدريبها — ست سنوات من تربية الكلاب وتدريبها وإطعامها، مكتوبة.",
  read_blog:"اقرأ المدونة ←", dog3d_title:"الكلب بتقنية 3D",
  dog3d_text:"ركن تفاعلي ثلاثي الأبعاد من مشروع العناية بالكلاب — ادخل واستكشف.", enter:"ادخل ←",
  ch5_kicker:"الخاتمة — ما هو قادم", ch5_title:"يُتبع",
  epilogue_text:"كتاب ثانٍ يتشكّل، والقنوات تكبر حلقة بعد حلقة، والبيان دائمًا فيه شحنة قادمة. هذه الصفحة مخطوطة حية — تتغير كلما تغيرت الحكاية.",
  assistant_label:"قابل مساعِدة أمير",
  assistant_text:"أهلًا بيك. أنا المساعِدة في صفحة أمير. اسألني عن شغله أو روايته أو مشاريعه أو كيفية الوصول إليه — وأسرع وسيلة هي الإيميل.",
  link_novel_page:"صفحة الرواية", link_blog:"مدونة الكلاب",
  footer:"© أمير أمين — القاهرة، مصر. كتبها وشحنها واعتنى بها شخص واحد."
}};

function setLang(lang){
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.getAttribute('data-i18n');
    if(dict[k]) el.textContent = dict[k];
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  document.querySelectorAll('.lang-switch button').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  try{ localStorage.setItem('amir-lang', lang); }catch(e){}
}
document.querySelectorAll('.lang-switch button').forEach(b=>{
  b.addEventListener('click', ()=> setLang(b.dataset.lang));
});
try{
  const saved = localStorage.getItem('amir-lang');
  if(saved && I18N[saved]) setLang(saved);
}catch(e){}

// Reveal on scroll
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=> io.observe(el));
