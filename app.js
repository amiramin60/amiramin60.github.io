// Amir Amin — Four Worlds. i18n + reveal animations.
const I18N = {
en: {
  hero_manifest:"MANIFEST Nº 001 — CARGO: ONE LIFE — STATUS: IN TRANSIT",
  w_author:"The Author", w_operator:"The Operator", w_creator:"The Creator", w_companion:"The Companion",
  hero_line:"I write stories, move cargo across borders, turn ideas into media, and share my days with dogs.",
  hero_sub:"Novelist · Logistics Coordinator · Creator · Dog-Care Writer",
  cta_novel:"Enter the Novel", cta_cv:"Download CV (PDF)",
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
  job2_text:"2022 – 2024. Assistant project manager and office coordinator (EDNC project, 2023–2024), and engineering department administration (Villette project, 2022–2023).",
  job3_role:"Operations & Delivery Coordinator", job3_text:"2024 – 2025. Final stage of order fulfilment, coordination between purchasing, warehouse and technical teams, and checking documents before handover to the client.",
  job4_role:"Logistics Operations Coordinator", job4_text:"2025 – present. Purchase orders for materials and packaging, stock and delivery monitoring, supplier contact, bills of lading and customs coordination on Nafeza, full Odoo ERP work, and weekly supplier and customs reports for finance.",
  fact_based_k:"BASED IN", fact_based_v:"Cairo, Egypt", fact_edu_k:"EDUCATION", fact_edu_v:"Law degree, Ain Shams University",
  fact_lang_k:"LANGUAGES", fact_lang_v:"Arabic · English · Spanish", fact_tools_k:"SYSTEMS",
  ch3_kicker:"CHAPTER III — THE CREATOR", ch3_title:"The Screen",
  lucero_text:"Videos about different countries and the curiosities of the world — real footage, long stories, one journey at a time.",
  mrl_text:"Zaman al-Abeed in Spanish: video episodes of the novel, chapter by chapter.",
  watch:"Watch the channel", kdp_title:"Children’s Books",
  kdp_text:"A series of illustrated coloring books for ages 3 to 8, prepared for Amazon KDP, with more titles coming.",
  ch4_kicker:"CHAPTER IV — THE COMPANION", ch4_title:"The Trail",
  dog_tag:"FIELD JOURNAL · DOGS",
  dog_text:"An Arabic blog with practical, source-based guides on raising and training dogs — six years of raising, training and feeding dogs, written down.",
  read_blog:"Read the blog", dog3d_title:"The Dog in 3D",
  dog3d_text:"An interactive 3D corner from the dog-care project — step in and explore.", enter:"Explore the 3D Dog",
  ch5_kicker:"EPILOGUE — WHAT COMES NEXT", ch5_title:"To Be Continued",
  epilogue_text:"A second book is taking shape, the channels grow episode by episode, and the manifest always has a next shipment. This page is a living manuscript — it changes as the story does.",
  assistant_label:"MEET AMIR'S ASSISTANT",
  assistant_text:"Welcome. I'm EYNUR, Amir's assistant on this page. Ask me about the novel, the shipments or the dogs — for anything urgent, email Amir.",
  link_novel_page:"Novel Page", link_blog:"Dog Blog",
  job0_text:"The foundation. A law degree from Ain Shams University — where reading contracts closely and being exact with paperwork became a habit.",
  job_gap_title:"Between Ports", job_gap_text:"2020 – 2022. Between ports — the crossing from customer service toward property and project management.",
  stamp_intransit:"IN TRANSIT", stamp_production:"IN PRODUCTION",
  cargo_author:"CARGO RECORD — CARGO: ZAMAN AL-ABEED · STATUS: PUBLISHED, 2025 · NEXT PORT: MANGA",
  cargo_creator:"CARGO RECORD — CARGO: STORIES IN MOTION · STATUS: ON AIR",
  cargo_companion:"CARGO RECORD — CARGO: DOG CARE GUIDE · STATUS: GROWING, ARTICLE BY ARTICLE",
  featured_label:"Latest:", featured_lynx:"The Iberian Lynx — Back from Extinction",
  secret_author:"Secretly logistics: a plot twist is a delayed container — everything downstream rearranges around it.",
  secret_creator:"Secretly logistics: every video is a shipment — the script is the packing list, the edit is customs, publishing is delivery.",
  secret_companion:"Secretly logistics: house-training is inventory rotation — the right thing, in the right place, at the right time.",
  revisions_text:"MANIFEST REVISIONS — 30 NOV 2026: rebuilt as Four Worlds · custody chain completed · field notes added · the Customs Desk opened. This page keeps moving.",
  customs_kicker:"FINAL STATION — CUSTOMS & CLEARANCE", customs_title:"The Customs Desk",
  customs_intro:"Every traveller carries something. Declare yours — a profession, a hobby, the odd thing you carry around — and this desk will inspect it, classify it, and stamp your clearance. No forms in triplicate. Almost no forms at all.",
  customs_label:"WHAT DO YOU CARRY?", customs_ph:"accountant, amateur beekeeper, grief, a guitar…", customs_btn:"Declare",
  cert_title:"CLEARANCE CERTIFICATE", cert_declared:"DECLARED", cert_code:"HS CODE", cert_find:"FINDING",
  stamp_cleared:"CLEARED", stamp_held:"HELD FOR FURTHER QUESTIONING",
  find_declared:"Declared: one {item}.",
  find_author:"Inspection finds Author traits — ink on the fingers, whole worlds in the luggage.",
  find_operator:"Inspection finds Operator traits — everything labelled, nothing ever late.",
  find_creator:"Inspection finds Creator traits — carries light around and edits it into stories.",
  find_companion:"Inspection finds Companion traits — tends to others without being asked.",
  find_heart:"Inspection finds a human who carries other humans. Rare cargo. Handle with gratitude.",
  find_none:"Inspection finds no contraband — only the most interesting kind of cargo: an unlabelled one.",
  find_class:"Classification: {c}.", find_held_reason:"Reason: {r}.",
  duty_line:"Duty payable: one story, to be paid within 30 days.",
  classes:"Dual-Use Human|Certified Original|Frequent Traveller Between Worlds|Single-Origin Soul|Priority Cargo",
  held_reasons:"Insufficient snacks declared|Undeclared daydreams in the side pocket|Too many unfinished stories|Suspiciously high hopes, undeclared|A second heart was found that is not on the form",
  copy_link:"Copy share link", copied:"Copied!", declare_again:"Declare another",
  cert_foot:"Cleared at amiramin60.github.io — One Person. Four Worlds.",
  post_kicker:"THE TRAVELLING POST — WRITE TO AMIR", post_title:"Send a Travelling Parcel",
  post_intro:"A question about a product, the novel, or dog training — or simply need to reach me? Write it here, seal it as a parcel, and choose how it travels. It lands directly in my Gmail.",
  post_cat_label:"WHAT IS IT ABOUT?", cat_products:"A product", cat_novel:"My novel", cat_dogs:"Dog training", cat_hello:"Just contact",
  post_way_label:"HOW SHOULD IT TRAVEL?", way_air:"By air — fast", way_sea:"By sea — the scenic route",
  post_name:"Your name", post_email:"Your email (so I can reply)", post_msg_ph:"Write your message…",
  post_btn:"Seal & Dispatch the Parcel",
  post_sent:"Sealed and travelling! Parcel {n} is on its way {way}. One last step — deliver it through Gmail:",
  post_deliver:"Deliver it in Gmail", post_mailto:"or use your mail app instead",
  way_air_word:"by air", way_sea_word:"by sea",
  subj_products:"A product question", subj_novel:"About the novel", subj_dogs:"Dog training", subj_hello:"Contact from the page",
  guide_badge:"GUIDE · VERIFIED ANSWERS", guide_contact:"Contact",
  guide_worlds_label:"Which world would you like to explore?",
  guide_note:"Pre-written, verified answers about Amir's work — no improvisation. For anything else, the Travelling Post reaches him directly.",
  guide_go:"Take me there",
  novel_h3:"Zaman al-Abeed", blog_h3:"Dalil Al-Kelab — The Dog-Care Guide",
  orbit_hint:"Tap a planet — each one is a world",
  ship_kicker:"INTERLUDE — AN INTERACTIVE SHIPMENT", ship_title:"Ship a Sentence",
  ship_intro:"Write one sentence — a wish, a line from your life, anything. We seal it into a container, give it a tracking number, and ship it across the worlds of this page. Journeys take real time: come back to watch it move, and when it is delivered, a small scene will be waiting for you.",
  ship_label:"YOUR SENTENCE", ship_ph:"One sentence, sealed with care…", ship_btn:"Seal & Ship It",
  ship_delivered_label:"DELIVERED — A SCENE FOR YOUR SENTENCE",
  ship_scene:"At the last port, the harbourmaster opened the container and found no cargo at all — only your sentence, folded twice, still warm. He read it aloud to the sea, and for a moment every ship in the harbour answered with its horn, as if the world itself had been waiting to hear exactly that.",
  ship_again:"Ship another sentence", ship_track:"TRACKING",
  ship_declared:"DECLARED: “{s}” — duty paid in courage.",
  ship_stages:"Booked|Loaded|In Transit|Customs Hold|Delivered",
  shift_1:"MANIFEST Nº 001 — WAREHOUSE SHIFT: SCHEDULES FIRST", shift_2:"MANIFEST Nº 001 — PORT SHIFT: CARGO IN MOTION", shift_3:"MANIFEST Nº 001 — NIGHT SHIFT: AT THE WRITING DESK",
  footer:"© Amir Amin — Cairo, Egypt. Written, shipped and cared for by one person."
},
es: {
  hero_manifest:"MANIFIESTO Nº 001 — CARGA: UNA VIDA — ESTADO: EN TRÁNSITO",
  w_author:"El Autor", w_operator:"El Operador", w_creator:"El Creador", w_companion:"El Compañero",
  hero_line:"Escribo historias, muevo carga a través de fronteras, convierto ideas en medios y comparto mis días con perros.",
  hero_sub:"Novelista · Coordinador de Logística · Creador · Escritor sobre Perros",
  cta_novel:"Entrar a la novela", cta_cv:"Descargar CV (PDF)",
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
  job2_text:"2022 – 2024. Asistente de gestión de proyectos y coordinador de oficina (proyecto EDNC, 2023–2024), y administración del departamento de ingeniería (proyecto Villette, 2022–2023).",
  job3_role:"Coordinador de Operaciones y Entregas", job3_text:"2024 – 2025. Etapa final del cumplimiento de pedidos, coordinación entre compras, almacén y equipos técnicos, y revisión de documentos antes de la entrega al cliente.",
  job4_role:"Coordinador de Operaciones Logísticas", job4_text:"2025 – actualidad. Órdenes de compra de materiales y embalaje, seguimiento de stock y entregas, contacto con proveedores, conocimientos de embarque y coordinación aduanera en Nafeza, trabajo completo en Odoo ERP e informes semanales para finanzas.",
  fact_based_k:"BASE", fact_based_v:"El Cairo, Egipto", fact_edu_k:"EDUCACIÓN", fact_edu_v:"Licenciatura en Derecho, Universidad Ain Shams",
  fact_lang_k:"IDIOMAS", fact_lang_v:"Árabe · Inglés · Español", fact_tools_k:"SISTEMAS",
  ch3_kicker:"CAPÍTULO III — EL CREADOR", ch3_title:"La Pantalla",
  lucero_text:"Videos sobre diferentes países y las curiosidades del mundo: metraje real, historias largas, un viaje cada vez.",
  mrl_text:"Zaman al-Abeed en español: episodios en video de la novela, capítulo a capítulo.",
  watch:"Ver el canal", kdp_title:"Libros Infantiles",
  kdp_text:"Una serie de libros ilustrados para colorear para niños de 3 a 8 años, preparados para Amazon KDP, con más títulos en camino.",
  ch4_kicker:"CAPÍTULO IV — EL COMPAÑERO", ch4_title:"El Sendero",
  dog_tag:"DIARIO DE CAMPO · PERROS",
  dog_text:"Un blog en árabe con guías prácticas y documentadas sobre la crianza y el entrenamiento de perros: seis años de experiencia, puestos por escrito.",
  read_blog:"Leer el blog", dog3d_title:"El Perro en 3D",
  dog3d_text:"Un rincón interactivo en 3D del proyecto de cuidado de perros: entra y explora.", enter:"Explora el perro en 3D",
  ch5_kicker:"EPÍLOGO — LO QUE VIENE", ch5_title:"Continuará",
  epilogue_text:"Un segundo libro está tomando forma, los canales crecen episodio a episodio, y el manifiesto siempre tiene un próximo envío. Esta página es un manuscrito vivo: cambia a medida que cambia la historia.",
  assistant_label:"CONOCE A LA ASISTENTE DE AMIR",
  assistant_text:"Bienvenido. Soy EYNUR, la asistente de Amir en esta página. Pregúntame por la novela, los envíos o los perros; para algo urgente, escríbele un correo.",
  link_novel_page:"Página de la novela", link_blog:"Blog de perros",
  job0_text:"La base. Una licenciatura en Derecho por la Universidad Ain Shams: donde leer contratos con atención y ser exacto con el papeleo se volvió un hábito.",
  job_gap_title:"Entre Puertos", job_gap_text:"2020 – 2022. Entre puertos: la travesía del servicio al cliente hacia la gestión de propiedades y proyectos.",
  stamp_intransit:"EN TRÁNSITO", stamp_production:"EN PRODUCCIÓN",
  cargo_author:"REGISTRO DE CARGA — CARGA: ZAMAN AL-ABEED · ESTADO: PUBLICADO, 2025 · PRÓXIMO PUERTO: MANGA",
  cargo_creator:"REGISTRO DE CARGA — CARGA: HISTORIAS EN MOVIMIENTO · ESTADO: AL AIRE",
  cargo_companion:"REGISTRO DE CARGA — CARGA: GUÍA DE CUIDADO DE PERROS · ESTADO: CRECIENDO, ARTÍCULO A ARTÍCULO",
  featured_label:"Lo último:", featured_lynx:"El lince ibérico: de vuelta de la extinción",
  secret_author:"En secreto, logística: un giro de trama es un contenedor retrasado; todo lo demás se reorganiza a su alrededor.",
  secret_creator:"En secreto, logística: cada video es un envío: el guion es la lista de empaque, la edición es la aduana y la publicación es la entrega.",
  secret_companion:"En secreto, logística: educar a un cachorro en casa es rotación de inventario: lo correcto, en el lugar correcto, en el momento correcto.",
  revisions_text:"REVISIONES DEL MANIFIESTO — 30 NOV 2026: reconstruido como Cuatro Mundos · cadena de custodia completada · notas de campo añadidas. Esta página sigue en movimiento.",
  customs_kicker:"ÚLTIMA ESTACIÓN — ADUANAS Y DESPACHO", customs_title:"La Mesa de Aduanas",
  customs_intro:"Todo viajero lleva algo. Declara lo tuyo — una profesión, un pasatiempo, esa cosa rara que siempre llevas contigo — y esta mesa lo inspeccionará, lo clasificará y sellará tu despacho. Sin formularios por triplicado. Casi sin formularios.",
  customs_label:"¿QUÉ LLEVAS CONTIGO?", customs_ph:"contable, apicultor aficionado, duelo, una guitarra…", customs_btn:"Declarar",
  cert_title:"CERTIFICADO DE DESPACHO", cert_declared:"DECLARADO", cert_code:"CÓDIGO SA", cert_find:"RESULTADO",
  stamp_cleared:"DESPACHADO", stamp_held:"RETENIDO PARA INTERROGATORIO",
  find_declared:"Declarado: un(a) {item}.",
  find_author:"La inspección encuentra rasgos de Autor: tinta en los dedos y mundos enteros en el equipaje.",
  find_operator:"La inspección encuentra rasgos de Operador: todo etiquetado y nada llega tarde, jamás.",
  find_creator:"La inspección encuentra rasgos de Creador: lleva la luz consigo y la edita hasta volverla historias.",
  find_companion:"La inspección encuentra rasgos de Compañero: cuida de los demás sin que se lo pidan.",
  find_heart:"La inspección encuentra a un humano que carga a otros humanos. Carga rara. Tratar con gratitud.",
  find_none:"Sin contrabando: solo el tipo de carga más interesante, la que no lleva etiqueta.",
  find_class:"Clasificación: {c}.", find_held_reason:"Motivo: {r}.",
  duty_line:"Derecho a pagar: una historia, dentro de 30 días.",
  classes:"Humano de Doble Uso|Original Certificado|Viajero Frecuente entre Mundos|Alma de Origen Único|Carga Prioritaria",
  held_reasons:"Snacks declarados insuficientes|Sueños despiertos no declarados en el bolsillo lateral|Demasiadas historias sin terminar|Esperanzas sospechosamente altas, no declaradas|Se encontró un segundo corazón que no figura en el formulario",
  copy_link:"Copiar enlace para compartir", copied:"¡Copiado!", declare_again:"Declarar otra cosa",
  cert_foot:"Despachado en amiramin60.github.io — Una Persona. Cuatro Mundos.",
  post_kicker:"EL CORREO VIAJERO — ESCRIBE A AMIR", post_title:"Envía un Paquete Viajero",
  post_intro:"¿Una pregunta sobre un producto, la novela o el adiestramiento de perros, o simplemente necesitas contactarme? Escríbelo aquí, séllalo como un paquete y elige cómo viaja. Llega directamente a mi Gmail.",
  post_cat_label:"¿DE QUÉ SE TRATA?", cat_products:"Un producto", cat_novel:"Mi novela", cat_dogs:"Adiestramiento de perros", cat_hello:"Solo contacto",
  post_way_label:"¿CÓMO DEBE VIAJAR?", way_air:"Por aire — rápido", way_sea:"Por mar — la ruta escénica",
  post_name:"Tu nombre", post_email:"Tu correo (para poder responderte)", post_msg_ph:"Escribe tu mensaje…",
  post_btn:"Sellar y Enviar el Paquete",
  post_sent:"¡Sellado y en camino! El paquete {n} viaja {way}. Un último paso: entrégalo a través de Gmail:",
  post_deliver:"Entregarlo en Gmail", post_mailto:"o usa tu aplicación de correo",
  way_air_word:"por aire", way_sea_word:"por mar",
  subj_products:"Pregunta sobre un producto", subj_novel:"Sobre la novela", subj_dogs:"Adiestramiento de perros", subj_hello:"Contacto desde la página",
  guide_badge:"GUÍA · RESPUESTAS VERIFICADAS", guide_contact:"Contacto",
  guide_worlds_label:"¿Qué mundo quieres explorar?",
  guide_note:"Respuestas preescritas y verificadas sobre el trabajo de Amir, sin improvisación. Para cualquier otra cosa, el Correo Viajero llega directamente a él.",
  guide_go:"Llévame allí",
  novel_h3:"Zaman al-Abeed", blog_h3:"Dalil Al-Kelab — La guía de cuidado de perros",
  orbit_hint:"Toca un planeta: cada uno es un mundo",
  ship_kicker:"INTERLUDIO — UN ENVÍO INTERACTIVO", ship_title:"Envía una Frase",
  ship_intro:"Escribe una frase: un deseo, una línea de tu vida, lo que sea. La sellamos en un contenedor, le damos un número de seguimiento y la enviamos a través de los mundos de esta página. El viaje toma tiempo real: vuelve para verla moverse, y cuando se entregue, una pequeña escena te estará esperando.",
  ship_label:"TU FRASE", ship_ph:"Una frase, sellada con cuidado…", ship_btn:"Sellar y Enviar",
  ship_delivered_label:"ENTREGADO — UNA ESCENA PARA TU FRASE",
  ship_scene:"En el último puerto, el capitán abrió el contenedor y no encontró carga alguna: solo tu frase, doblada dos veces, aún tibia. La leyó en voz alta frente al mar, y por un momento cada barco del puerto respondió con su bocina, como si el mundo entero hubiera estado esperando escuchar exactamente eso.",
  ship_again:"Enviar otra frase", ship_track:"SEGUIMIENTO",
  ship_declared:"DECLARADO: «{s}» — derechos pagados en valentía.",
  ship_stages:"Reservado|Cargado|En Tránsito|Retenido en Aduana|Entregado",
  shift_1:"MANIFIESTO Nº 001 — TURNO DE ALMACÉN: PRIMERO LOS HORARIOS", shift_2:"MANIFIESTO Nº 001 — TURNO DE PUERTO: CARGA EN MOVIMIENTO", shift_3:"MANIFIESTO Nº 001 — TURNO DE NOCHE: EN EL ESCRITORIO",
  footer:"© Amir Amin — El Cairo, Egipto. Escrito, enviado y cuidado por una sola persona."
},
ar: {
  hero_manifest:"بيان الشحن رقم ٠٠١ — الحمولة: حياة واحدة — الحالة: في الطريق",
  w_author:"المؤلف", w_operator:"المشغّل", w_creator:"الصانع", w_companion:"الرفيق",
  hero_line:"أكتب الحكايات، وأنقل البضائع عبر الحدود، وأحوّل الأفكار إلى محتوى، وأشارك أيامي مع الكلاب.",
  hero_sub:"روائي · منسق لوجستيات · صانع محتوى · كاتب في تربية الكلاب",
  cta_novel:"ادخل عالم الرواية", cta_cv:"حمّل السيرة الذاتية (PDF)",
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
  job2_text:"٢٠٢٢ – ٢٠٢٤. مساعد مدير مشروع ومنسق مكتب (مشروع EDNC، ٢٠٢٣–٢٠٢٤)، وإدارة قسم الهندسة (مشروع Villette، ٢٠٢٢–٢٠٢٣).",
  job3_role:"منسق العمليات والتسليم", job3_text:"٢٠٢٤ – ٢٠٢٥. المرحلة الأخيرة من تنفيذ الطلبات، والتنسيق بين المشتريات والمخزن والفرق الفنية، ومراجعة المستندات قبل التسليم للعميل.",
  job4_role:"منسق عمليات لوجستية", job4_text:"٢٠٢٥ – حتى الآن. أوامر شراء المواد والتغليف، ومتابعة المخزون والتسليم، والتواصل مع الموردين، وبوالص الشحن وتنسيق الجمارك على نافذة، وعمل كامل على Odoo ERP، وتقارير أسبوعية عن الموردين والجمارك للمالية.",
  fact_based_k:"المقر", fact_based_v:"القاهرة، مصر", fact_edu_k:"التعليم", fact_edu_v:"ليسانس حقوق، جامعة عين شمس",
  fact_lang_k:"اللغات", fact_lang_v:"العربية · الإنجليزية · الإسبانية", fact_tools_k:"الأنظمة",
  ch3_kicker:"الفصل الثالث — الصانع", ch3_title:"الشاشة",
  lucero_text:"فيديوهات عن دول مختلفة وغرائب العالم — لقطات حقيقية وحكايات طويلة، رحلة في كل مرة.",
  mrl_text:"زمن العبيد بالإسبانية: حلقات مصوّرة من الرواية، فصلًا بعد فصل.",
  watch:"شاهد القناة", kdp_title:"كتب الأطفال",
  kdp_text:"سلسلة كتب تلوين مصوّرة للأطفال من ٣ إلى ٨ سنوات، جاهزة لأمازون KDP، مع عناوين جديدة قادمة.",
  ch4_kicker:"الفصل الرابع — الرفيق", ch4_title:"الدرب",
  dog_tag:"يوميات ميدانية · الكلاب",
  dog_text:"مدونة عربية بأدلة عملية موثّقة بالمصادر عن تربية الكلاب وتدريبها — ست سنوات من تربية الكلاب وتدريبها وإطعامها، مكتوبة.",
  read_blog:"اقرأ المدونة", dog3d_title:"الكلب بتقنية 3D",
  dog3d_text:"ركن تفاعلي ثلاثي الأبعاد من مشروع العناية بالكلاب — ادخل واستكشف.", enter:"استكشف الكلب ثلاثي الأبعاد",
  ch5_kicker:"الخاتمة — ما هو قادم", ch5_title:"يُتبع",
  epilogue_text:"كتاب ثانٍ يتشكّل، والقنوات تكبر حلقة بعد حلقة، والبيان دائمًا فيه شحنة قادمة. هذه الصفحة مخطوطة حية — تتغير كلما تغيرت الحكاية.",
  assistant_label:"قابل مساعِدة أمير",
  assistant_text:"أهلًا بيك. أنا إينور، مساعِدة أمير في الصفحة دي. اسألني عن الرواية أو الشحنات أو الكلاب — ولأي حاجة عاجلة، الإيميل أسرع.",
  link_novel_page:"صفحة الرواية", link_blog:"مدونة الكلاب",
  job0_text:"الأساس. ليسانس الحقوق من جامعة عين شمس — حيث أصبحت قراءة العقود بعناية والدقة في الأوراق عادة.",
  job_gap_title:"بين ميناءين", job_gap_text:"٢٠٢٠ – ٢٠٢٢. بين ميناءين — العبور من خدمة العملاء نحو إدارة العقارات والمشاريع.",
  stamp_intransit:"في الطريق", stamp_production:"قيد الإنتاج",
  cargo_author:"سجل الشحنة — الحمولة: زمن العبيد · الحالة: منشورة، ٢٠٢٥ · الميناء التالي: المانجا",
  cargo_creator:"سجل الشحنة — الحمولة: حكايات متحركة · الحالة: على الهواء",
  cargo_companion:"سجل الشحنة — الحمولة: دليل تربية الكلاب · الحالة: ينمو، مقالة بعد مقالة",
  featured_label:"الأحدث:", featured_lynx:"الوشق الإيبيري — العودة من الانقراض",
  secret_author:"في السر، لوجستيات: الحبكة المفاجئة حاوية تأخرت — وكل ما بعدها يعيد ترتيب نفسه حولها.",
  secret_creator:"في السر، لوجستيات: كل فيديو شحنة — النص قائمة التعبئة، والمونتاج هو الجمارك، والنشر هو التسليم.",
  secret_companion:"في السر، لوجستيات: تدريب الجرو على البيت هو تدوير مخزون — الشيء الصحيح، في المكان الصحيح، في الوقت الصحيح.",
  revisions_text:"مراجعات البيان — ٣٠ نوفمبر ٢٠٢٦: أُعيد البناء كأربعة عوالم · اكتملت سلسلة الحيازة · أُضيفت ملاحظات ميدانية. هذه الصفحة ما زالت تتحرك.",
  customs_kicker:"المحطة الأخيرة — الجمارك والتخليص", customs_title:"مكتب الجمارك",
  customs_intro:"كل مسافر يحمل شيئًا. صرّح بما تحمله — مهنة، أو هواية، أو ذلك الشيء الغريب الذي تحمله معك دائمًا — وسيقوم هذا المكتب بفحصه وتصنيفه وختم تخليصك. بلا نماذج من ثلاث نسخ. تقريبًا بلا نماذج إطلاقًا.",
  customs_label:"ما الذي تحمله؟", customs_ph:"محاسب، مربي نحل هاوٍ، حزن، جيتار…", customs_btn:"صرّح الآن",
  cert_title:"شهادة تخليص", cert_declared:"المُصرَّح به", cert_code:"الرمز المنسق", cert_find:"نتيجة الفحص",
  stamp_cleared:"تم التخليص", stamp_held:"محتجَز لمزيد من الاستجواب",
  find_declared:"المُصرَّح به: «{item}».",
  find_author:"يكشف الفحص عن صفات المؤلف — حبر على الأصابع، وعوالم كاملة في الحقيبة.",
  find_operator:"يكشف الفحص عن صفات المشغّل — كل شيء مُعلَّم، ولا شيء يتأخر أبدًا.",
  find_creator:"يكشف الفحص عن صفات الصانع — يحمل الضوء معه ويحرّره قصصًا.",
  find_companion:"يكشف الفحص عن صفات الرفيق — يعتني بالآخرين دون أن يُطلب منه.",
  find_heart:"يكشف الفحص عن إنسان يحمل بشرًا آخرين. حمولة نادرة — تُعامل بامتنان.",
  find_none:"لا مهربات هنا — فقط أمتع أنواع الحمولة: حمولة بلا بطاقة.",
  find_class:"التصنيف: {c}.", find_held_reason:"السبب: {r}.",
  duty_line:"الرسوم المستحقة: قصة واحدة، تُدفع خلال ٣٠ يومًا.",
  classes:"إنسان متعدد الاستخدامات|أصلي معتمد|مسافر دائم بين العوالم|روح أحادية المنشأ|حمولة ذات أولوية",
  held_reasons:"لم يُصرَّح بسناكس كافية|أحلام يقظة غير مُصرَّح بها في الجيب الجانبي|قصص غير منتهية أكثر من اللازم|آمال مرتفعة بشكل مريب، غير مُصرَّح بها|وُجد قلب ثانٍ غير مسجل في النموذج",
  copy_link:"انسخ رابط المشاركة", copied:"تم النسخ!", declare_again:"صرّح بشيء آخر",
  cert_foot:"خُلّص في amiramin60.github.io — شخص واحد. أربعة عوالم.",
  post_kicker:"البريد المسافر — اكتب لأمير", post_title:"ابعت طردًا مسافرًا",
  post_intro:"سؤال عن منتج، أو عن الرواية، أو عن تدريب الكلاب — أو محتاج توصلّي وخلاص؟ اكتبه هنا، اختمه كطرد، واختار يسافر إزاي. هيوصل مباشرة على جيميلي.",
  post_cat_label:"الموضوع عن إيه؟", cat_products:"منتج", cat_novel:"روايتي", cat_dogs:"تدريب الكلاب", cat_hello:"مجرد تواصل",
  post_way_label:"يسافر إزاي؟", way_air:"بالطيارة — سريع", way_sea:"بالمركب — الطريق الحلو",
  post_name:"اسمك", post_email:"إيميلك (عشان أعرف أرد)", post_msg_ph:"اكتب رسالتك…",
  post_btn:"اختم وابعت الطرد",
  post_sent:"اتختم وسافر! الطرد {n} في طريقه {way}. خطوة أخيرة — سلّمه من خلال جيميل:",
  post_deliver:"سلّمه في جيميل", post_mailto:"أو استخدم تطبيق الإيميل بتاعك",
  way_air_word:"بالطيارة", way_sea_word:"بالمركب",
  subj_products:"سؤال عن منتج", subj_novel:"عن الرواية", subj_dogs:"تدريب الكلاب", subj_hello:"تواصل من الصفحة",
  guide_badge:"دليل · إجابات موثقة", guide_contact:"تواصل",
  guide_worlds_label:"تحب تستكشف أنهي عالم؟",
  guide_note:"إجابات مكتوبة مسبقًا وموثقة عن شغل أمير — من غير ارتجال. وأي حاجة تانية، البريد المسافر بيوصله مباشرة.",
  guide_go:"وديني هناك",
  novel_h3:"زمن العبيد", blog_h3:"دليل تربية الكلاب",
  orbit_hint:"دوس على كوكب — كل كوكب عالم",
  ship_kicker:"استراحة — شحنة تفاعلية", ship_title:"اشحن جملة",
  ship_intro:"اكتب جملة واحدة — أمنية، أو سطرًا من حياتك، أو أي شيء. نختمها في حاوية ونعطيها رقم تتبع ونشحنها عبر عوالم هذه الصفحة. الرحلة تأخذ وقتًا حقيقيًا: ارجع لتراها تتحرك، وحين تُسلَّم ستجد مشهدًا صغيرًا في انتظارك.",
  ship_label:"جملتك", ship_ph:"جملة واحدة، مختومة بعناية…", ship_btn:"اختم واشحن",
  ship_delivered_label:"تم التسليم — مشهد من أجل جملتك",
  ship_scene:"في آخر ميناء، فتح القبطان الحاوية فلم يجد أي بضاعة — فقط جملتك، مطوية مرتين، وما زالت دافئة. قرأها بصوت عالٍ أمام البحر، وللحظة أجابت كل سفن الميناء بأبواقها، كأن العالم كله كان ينتظر أن يسمع ذلك بالضبط.",
  ship_again:"اشحن جملة أخرى", ship_track:"رقم التتبع",
  ship_declared:"المُصرَّح به: «{s}» — والرسوم دُفعت شجاعةً.",
  ship_stages:"تم الحجز|تم التحميل|في الطريق|احتجاز جمركي|تم التسليم",
  shift_1:"بيان الشحن رقم ٠٠١ — وردية المخزن: الجداول أولًا", shift_2:"بيان الشحن رقم ٠٠١ — وردية الميناء: الحمولة تتحرك", shift_3:"بيان الشحن رقم ٠٠١ — وردية الليل: عند مكتب الكتابة",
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
if('IntersectionObserver' in window){
  document.documentElement.classList.add('io-ok');
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));
}


// ---- Ship a Sentence + Shift Clock ----
const SHIP_STAGES_H = [0, 0.05, 2, 10, 24]; // hours from sealing to each stage
function curDict(){ return I18N[document.documentElement.lang] || I18N.en; }
function shipStage(t0){
  const h = (Date.now() - t0) / 3600000;
  let s = 0; SHIP_STAGES_H.forEach((t,i)=>{ if(h >= t) s = i; });
  return s;
}
function renderShip(){
  const d = curDict();
  const raw = (()=>{ try{ return localStorage.getItem('amir-shipment'); }catch(e){ return null; } })();
  const form = document.getElementById('ship-form');
  const box = document.getElementById('ship-status');
  if(!form || !box) return;
  if(!raw){ form.hidden = false; box.hidden = true; return; }
  let data; try{ data = JSON.parse(raw); }catch(e){ form.hidden = false; box.hidden = true; return; }
  form.hidden = true; box.hidden = false;
  const stages = (d.ship_stages || I18N.en.ship_stages).split('|');
  const st = shipStage(data.t0);
  document.getElementById('ship-track').textContent = (d.ship_track || 'TRACKING') + ' · ' + data.id;
  const stageEl = document.getElementById('ship-stage');
  stageEl.textContent = stages[st];
  document.getElementById('ship-declared').textContent = (d.ship_declared || '').replace('{s}', data.sentence);
  document.getElementById('ship-progress').innerHTML = stages.map((name,i)=>
    `<span class="ship-step${i <= st ? ' done' : ''}">${name}</span>`).join('');
  document.getElementById('ship-delivered').hidden = st < stages.length - 1;
}
function applyExtras(){
  const d = curDict();
  const ta = document.getElementById('ship-input');
  if(ta && d.ship_ph) ta.placeholder = d.ship_ph;
  // Shift Clock: the manifest line follows the Cairo hour
  try{
    const hr = parseInt(new Intl.DateTimeFormat('en-GB',{hour:'numeric',hour12:false,timeZone:'Africa/Cairo'}).format(new Date()), 10);
    const key = (hr >= 5 && hr < 12) ? 'shift_1' : (hr >= 12 && hr < 18) ? 'shift_2' : 'shift_3';
    const ml = document.querySelector('.manifest-line');
    if(ml && d[key]) ml.textContent = d[key];
  }catch(e){}
  renderShip();
}
const shipBtn = document.getElementById('ship-btn');
if(shipBtn){
  shipBtn.addEventListener('click', ()=>{
    const ta = document.getElementById('ship-input');
    const s = (ta.value || '').trim();
    if(!s) { ta.focus(); return; }
    let hash = 0; for(let i = 0; i < s.length; i++){ hash = (hash * 31 + s.charCodeAt(i)) >>> 0; }
    const id = 'ZAB-' + hash.toString(36).toUpperCase().padStart(6,'0').slice(0,6);
    try{ localStorage.setItem('amir-shipment', JSON.stringify({sentence: s, t0: Date.now(), id})); }catch(e){}
    renderShip();
  });
}
const shipAgain = document.getElementById('ship-again');
if(shipAgain){
  shipAgain.addEventListener('click', ()=>{
    try{ localStorage.removeItem('amir-shipment'); }catch(e){}
    renderShip();
  });
}
document.querySelectorAll('.lang-switch button').forEach(b=> b.addEventListener('click', ()=> setTimeout(applyExtras, 0)));
applyExtras();
setInterval(renderShip, 60000);

// ---- The Customs Desk ----
const WORLD_KEYS = [
  ['find_companion', ['dog','perro','كلب','cat','gato','قط','animal','pet','حيوان']],
  ['find_heart', ['nurse','doctor','teacher','mother','father','medic','care','ممرض','طبيب','معلم','enfermer','maestr','madre','padre','cuidad']],
  ['find_author', ['writ','novel','poet','book','author','كاتب','رواي','شعر','كتاب','escrib','poeta','libro','autor']],
  ['find_operator', ['logist','ship','warehouse','truck','cargo','supply','مخزن','لوجست','شحن','almac','envi','camion']],
  ['find_creator', ['video','youtube','film','music','photo','camera','فيديو','تصوير','موسيق','foto','camar']]
];
let declaredItem = null;
function hashStr(s){ let x = 0; for(let i = 0; i < s.length; i++){ x = (x * 31 + s.charCodeAt(i)) >>> 0; } return x; }
function renderCert(item){
  const d = curDict();
  const cert = document.getElementById('cert');
  if(!cert) return;
  declaredItem = item;
  const hx = hashStr(item.toLowerCase());
  const low = item.toLowerCase();
  let trait = d.find_none;
  for(const [key, words] of WORLD_KEYS){ if(words.some(w => low.includes(w))){ trait = d[key]; break; } }
  const classes = (d.classes || '').split('|');
  const reasons = (d.held_reasons || '').split('|');
  const held = hx % 5 === 0;
  const cls = classes[(hx >> 5) % classes.length];
  let finding = (d.find_declared || '').replace('{item}', item) + ' ' + trait + ' ' + (d.find_class || '').replace('{c}', cls);
  const duty = document.getElementById('cert-duty');
  if(held){ finding += ' ' + (d.find_held_reason || '').replace('{r}', reasons[(hx >> 3) % reasons.length]); duty.textContent = ''; }
  else { duty.textContent = d.duty_line || ''; }
  document.getElementById('cert-item').textContent = item;
  document.getElementById('cert-code').textContent = (1000 + (hx % 9000)) + '.' + String((hx >> 4) % 100).padStart(2, '0') + ' · SOUL-GRADE ' + 'ABCDE'[hx % 5];
  document.getElementById('cert-track').textContent = 'CLR-' + hx.toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
  document.getElementById('cert-finding').textContent = finding;
  const stamp = document.getElementById('cert-stamp');
  stamp.textContent = held ? d.stamp_held : d.stamp_cleared;
  stamp.className = 'cert-stamp ' + (held ? 'held' : 'ok');
  cert.hidden = false;
}
function customsExtras(){
  const d = curDict();
  const inp = document.getElementById('customs-input');
  if(inp && d.customs_ph) inp.placeholder = d.customs_ph;
  if(declaredItem) renderCert(declaredItem);
}
const customsBtn = document.getElementById('customs-btn');
if(customsBtn){
  customsBtn.addEventListener('click', ()=>{
    const inp = document.getElementById('customs-input');
    const v = (inp.value || '').trim();
    if(!v){ inp.focus(); return; }
    try{ localStorage.setItem('amir-declared', v); }catch(e){}
    renderCert(v);
    document.getElementById('cert').scrollIntoView({behavior:'smooth', block:'center'});
  });
}
const certAgain = document.getElementById('cert-again');
if(certAgain){
  certAgain.addEventListener('click', ()=>{
    declaredItem = null;
    try{ localStorage.removeItem('amir-declared'); }catch(e){}
    document.getElementById('cert').hidden = true;
    const inp = document.getElementById('customs-input');
    inp.value = ''; inp.focus();
  });
}
const certCopy = document.getElementById('cert-copy');
if(certCopy){
  certCopy.addEventListener('click', ()=>{
    if(!declaredItem) return;
    const link = location.origin + location.pathname + '#d=' + btoa(unescape(encodeURIComponent(declaredItem)));
    const done = ()=>{ const d = curDict(); certCopy.textContent = d.copied || 'Copied!'; setTimeout(()=>{ certCopy.textContent = d.copy_link || 'Copy share link'; }, 2000); };
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(done).catch(done); } else { done(); }
  });
}
document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', ()=> setTimeout(customsExtras, 0)));
(function initCustoms(){
  customsExtras();
  let item = null;
  if(location.hash.startsWith('#d=')){
    try{ item = decodeURIComponent(escape(atob(location.hash.slice(3)))); }catch(e){}
  }
  if(!item){ try{ item = localStorage.getItem('amir-declared'); }catch(e){} }
  if(item){
    renderCert(item);
    if(location.hash.startsWith('#d=')) setTimeout(()=> document.getElementById('cert').scrollIntoView({block:'center'}), 400);
  }
})();

// ---- Orbit 3D v2: crafted planets around the portrait ----
(function(){
  const wrap = document.getElementById('orbit3d');
  const cv = document.getElementById('orbitCanvas');
  if(!wrap || !cv || !cv.getContext) return;
  const fbEl = document.getElementById('coreFallback');
  const PORTRAIT = fbEl ? fbEl.getAttribute('src') : '';
  const img = new Image();
  img.src = PORTRAIT;
  const fallback = document.getElementById('coreFallback');
  if(fallback) fallback.style.display = 'none';
  const caption = document.getElementById('orbitCaption');
  const planets = [
    {target:'#author', key:'w_author', color:'#9a7bff', r:13},
    {target:'#operator', key:'w_operator', color:'#d4af37', r:15, ring:true, bands:true},
    {target:'#creator', key:'w_creator', color:'#c96f4a', r:12},
    {target:'#companion', key:'w_companion', color:'#3f9d63', r:14, moon:true}
  ];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const stars = Array.from({length: 90}, (_, i) => ({x: (i * 37.7) % 1, y: (i * 53.3) % 1, s: (i % 3) * 0.5 + 0.4, p: i * 1.7}));
  let hover = -1;
  function hx(hex, f){
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, bl = n & 255;
    if(f >= 0){ r += (255 - r) * f; g += (255 - g) * f; bl += (255 - bl) * f; }
    else { r *= 1 + f; g *= 1 + f; bl *= 1 + f; }
    return 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(bl) + ')';
  }
  function drawPlanet(ctx, x, y, p, now, isHover){
    const r = p.r * (isHover ? 1.18 : 1);
    if(p.ring){ // back half of the ring
      ctx.save(); ctx.translate(x, y); ctx.rotate(-0.32); ctx.scale(1, 0.36);
      ctx.beginPath(); ctx.arc(0, 0, r * 1.9, Math.PI, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(240,217,140,.55)'; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
    }
    ctx.save();
    ctx.shadowColor = p.color; ctx.shadowBlur = isHover ? 26 : 16;
    const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.1, x, y, r * 1.05);
    g.addColorStop(0, hx(p.color, 0.75)); g.addColorStop(0.25, hx(p.color, 0.25));
    g.addColorStop(0.6, p.color); g.addColorStop(0.85, hx(p.color, -0.45)); g.addColorStop(1, '#05070d');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.29); ctx.fill();
    ctx.restore();
    if(p.bands){
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.29); ctx.clip();
      ctx.globalAlpha = 0.10; ctx.fillStyle = '#ffffff';
      [-0.45, 0.05, 0.5].forEach((o, i) => { ctx.beginPath(); ctx.ellipse(x, y + r * o, r * 1.05, r * 0.16, 0, 0, 6.29); ctx.fill(); });
      ctx.globalAlpha = 0.12; ctx.fillStyle = '#000000';
      [-0.2, 0.28].forEach(o => { ctx.beginPath(); ctx.ellipse(x, y + r * o, r * 1.05, r * 0.13, 0, 0, 6.29); ctx.fill(); });
      ctx.restore();
    }
    // terminator shade
    const t = ctx.createRadialGradient(x + r * 0.55, y + r * 0.6, r * 0.2, x, y, r * 1.25);
    t.addColorStop(0, 'rgba(3,5,10,0)'); t.addColorStop(1, 'rgba(3,5,10,.5)');
    ctx.fillStyle = t; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.29); ctx.fill();
    if(p.ring){ // front half of the ring
      ctx.save(); ctx.translate(x, y); ctx.rotate(-0.32); ctx.scale(1, 0.36);
      ctx.beginPath(); ctx.arc(0, 0, r * 1.9, 0, Math.PI);
      ctx.strokeStyle = 'rgba(240,217,140,.9)'; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
    }
    if(p.moon){
      const ma = now * 0.0016 + 2, mx = x + Math.cos(ma) * r * 1.85, my = y + Math.sin(ma) * r * 0.85;
      ctx.fillStyle = '#cfd6e4'; ctx.beginPath(); ctx.arc(mx, my, 3, 0, 6.29); ctx.fill();
      ctx.fillStyle = 'rgba(3,5,10,.35)'; ctx.beginPath(); ctx.arc(mx + 1.2, my + 1, 3, 0, 6.29); ctx.fill();
    }
  }
  function draw(now){
    const W = wrap.clientWidth, H = wrap.clientHeight;
    if(cv.width !== Math.round(W * dpr)){ cv.width = W * dpr; cv.height = H * dpr; }
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.385, Rp = R * 0.94;
    // nebula wash
    [['rgba(122,90,248,.07)', cx - R, cy - R * 0.6], ['rgba(212,175,55,.05)', cx + R, cy + R * 0.7]].forEach(([c, x, y]) => {
      const ng = ctx.createRadialGradient(x, y, 0, x, y, R * 1.5);
      ng.addColorStop(0, c); ng.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = ng; ctx.fillRect(0, 0, W, H);
    });
    // stars with a gentle twinkle
    stars.forEach(s => {
      ctx.globalAlpha = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(now * 0.001 + s.p));
      ctx.fillStyle = '#dfe6ff';
      ctx.fillRect(s.x * W, s.y * H, s.s, s.s);
    });
    ctx.globalAlpha = 1;
    // orbit path
    ctx.strokeStyle = 'rgba(212,175,55,.20)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 0.36, -0.42, 0, 6.29); ctx.stroke();
    // planet positions
    const pos = planets.map((p, i) => {
      const a = now * 0.00016 + i * (Math.PI / 2) + 0.6;
      const lx = Math.cos(a) * R, lz = Math.sin(a) * R;
      const x = cx + lx * Math.cos(-0.42) - lz * 0.36 * Math.sin(-0.42);
      const y = cy + lx * Math.sin(-0.42) + lz * 0.36 * Math.cos(-0.42);
      return {p, x, y, z: lz};
    });
    pos.filter(o => o.z < 0).forEach(o => drawPlanet(ctx, o.x, o.y, o.p, now, planets.indexOf(o.p) === hover));
    // portrait core
    if(img.complete && img.naturalWidth){
      ctx.save();
      ctx.shadowColor = 'rgba(212,175,55,.45)'; ctx.shadowBlur = 34;
      ctx.beginPath(); ctx.arc(cx, cy, Rp, 0, 6.29);
      ctx.fillStyle = '#0a1120'; ctx.fill();
      ctx.clip();
      const iw = img.naturalWidth, ih = img.naturalHeight, s = Math.max(Rp * 2 / iw, Rp * 2 / ih);
      ctx.drawImage(img, cx - iw * s / 2, cy - ih * s / 2, iw * s, ih * s);
      ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, Rp, 0, 6.29);
      ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, Rp + 6, 0, 6.29);
      ctx.strokeStyle = 'rgba(212,175,55,.28)'; ctx.lineWidth = 1; ctx.stroke();
    }
    pos.filter(o => o.z >= 0).forEach(o => drawPlanet(ctx, o.x, o.y, o.p, now, planets.indexOf(o.p) === hover));
    if(!reduced) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  function nearest(e){
    const r = cv.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    const cx = r.width / 2, cy = r.height / 2, R = Math.min(r.width, r.height) * 0.385;
    let best = -1, bd = 1e9;
    planets.forEach((p, i) => {
      const a = performance.now() * 0.00016 + i * (Math.PI / 2) + 0.6;
      const lx = Math.cos(a) * R, lz = Math.sin(a) * R;
      const x = cx + lx * Math.cos(-0.42) - lz * 0.36 * Math.sin(-0.42);
      const y = cy + lx * Math.sin(-0.42) + lz * 0.36 * Math.cos(-0.42);
      const d = Math.hypot(mx - x, my - y);
      if(d < bd){ bd = d; best = i; }
    });
    return bd <= 30 ? best : -1;
  }
  function setCaption(){
    if(!caption) return;
    const d = curDict();
    caption.textContent = hover >= 0 ? (d[planets[hover].key] || '') : (d.orbit_hint || '');
  }
  cv.addEventListener('pointermove', e => { const n = nearest(e); if(n !== hover){ hover = n; cv.style.cursor = n >= 0 ? 'pointer' : 'default'; setCaption(); } });
  cv.addEventListener('pointerleave', () => { hover = -1; setCaption(); });
  cv.addEventListener('click', e => {
    const n = nearest(e);
    if(n >= 0){ const el = document.querySelector(planets[n].target); if(el) el.scrollIntoView({behavior: reduced ? 'auto' : 'smooth'}); }
  });
  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => setTimeout(setCaption, 0)));
})();

// ---- The Travelling Post ----
(function(){
  const btn = document.getElementById('post-btn');
  if(!btn) return;
  const ICONS = {
    air: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="1.6"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>',
    sea: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="1.6"><path d="M3 17h18l-2 4H5l-2-4z"/><path d="M12 17V5"/><path d="M12 5l6 6h-6"/></svg>'
  };
  function chipGroup(id, attr){
    const box = document.getElementById(id);
    let val = box.querySelector('.chip.active').dataset[attr];
    box.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
      box.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
      ch.classList.add('active'); val = ch.dataset[attr];
    }));
    return () => val;
  }
  const getCat = chipGroup('post-cats', 'cat');
  const getWay = chipGroup('post-ways', 'way');
  function postExtras(){
    const d = curDict();
    const n = document.getElementById('post-name'), e = document.getElementById('post-email'), m = document.getElementById('post-msg');
    if(n && d.post_name) n.placeholder = d.post_name;
    if(e && d.post_email) e.placeholder = d.post_email;
    if(m && d.post_msg_ph) m.placeholder = d.post_msg_ph;
  }
  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => setTimeout(postExtras, 0)));
  postExtras();
  btn.addEventListener('click', () => {
    const d = curDict();
    const name = document.getElementById('post-name').value.trim();
    const email = document.getElementById('post-email').value.trim();
    const msg = document.getElementById('post-msg').value.trim();
    if(!msg){ document.getElementById('post-msg').focus(); return; }
    const cat = getCat(), way = getWay();
    const hx = hashStr(msg + name + Date.now());
    const no = 'TP-' + hx.toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
    const subject = (d['subj_' + cat] || 'Contact') + ' · ' + no;
    const body = msg + '\n\n— ' + (name || 'A visitor') + (email ? ' (' + email + ')' : '') + '\n— Via the Travelling Post · amiramin60.github.io · Parcel ' + no + ' · ' + (way === 'air' ? 'By air' : 'By sea');
    document.getElementById('post-deliver').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=amiramin60@gmail.com&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    document.getElementById('post-mailto').href = 'mailto:amiramin60@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const track = document.getElementById('route-track');
    const icon = document.getElementById('route-icon');
    track.hidden = false;
    icon.innerHTML = ICONS[way];
    document.getElementById('post-done').hidden = true;
    btn.disabled = true;
    const anim = icon.animate([{left: '0%'}, {left: 'calc(100% - 40px)'}], {duration: way === 'air' ? 1300 : 2800, easing: 'ease-in-out', fill: 'forwards'});
    anim.onfinish = () => {
      btn.disabled = false;
      const st = document.getElementById('post-status');
      st.textContent = (d.post_sent || '').replace('{n}', no).replace('{way}', way === 'air' ? (d.way_air_word || 'by air') : (d.way_sea_word || 'by sea'));
      document.getElementById('post-done').hidden = false;
    };
  });
})();

// ---- EYNUR, The Living Guide (verified answers only) ----
(function(){
  const log = document.getElementById('guideLog');
  if(!log) return;
  const worldsBox = document.getElementById('guideWorlds');
  const chipsBox = document.getElementById('guideChips');
  const WORLDS = [
    {id:'author', color:'#b48ce0', key:'w_author'},
    {id:'operator', color:'#d4af37', key:'w_operator'},
    {id:'creator', color:'#e07a5f', key:'w_creator'},
    {id:'companion', color:'#7bc47f', key:'w_companion'},
    {id:'contact', color:'#f0d98c', key:'guide_contact'}
  ];
  const QA = [
    {w:'author', go:'#author',
     q:{en:"What is Zaman al-Abeed?", es:"¿Qué es Zaman al-Abeed?", ar:"إيه هي رواية «زمن العبيد»؟"},
     a:{en:"Zaman al-Abeed («The Age of Slaves») is Amir's Arabic dark-fantasy novel, published by Dar El-Reda in 2025 — about 200 pages, and the heart of the Author chapter.",
        es:"Zaman al-Abeed («La Era de los Esclavos») es la novela árabe de fantasía oscura de Amir, publicada por Dar El-Reda en 2025: unas 200 páginas y el corazón del capítulo del Autor.",
        ar:"«زمن العبيد» هي رواية أمير العربية في الفانتازيا المظلمة، نشرتها دار الرضا سنة ٢٠٢٥ — حوالي ٢٠٠ صفحة، وهي قلب فصل المؤلف."}},
    {w:'author', go:'https://facebook.com/61583413870864',
     q:{en:"Where can I get or follow the novel?", es:"¿Dónde puedo conseguir o seguir la novela?", ar:"أجيب الرواية منين أو أتابعها إزاي؟"},
     a:{en:"Follow the novel's Facebook page for news and availability — and for a direct question, send a Travelling Parcel from this page; it lands in Amir's Gmail.",
        es:"Sigue la página de Facebook de la novela para novedades y disponibilidad; y para una pregunta directa, envía un Paquete Viajero desde esta página: llega a su Gmail.",
        ar:"تابع صفحة الرواية على فيسبوك للأخبار والتوفر — ولو عندك سؤال مباشر، ابعت طردًا مسافرًا من الصفحة دي وهيوصل على جيميل أمير."}},
    {w:'author', go:'https://youtube.com/@MR.L1993',
     q:{en:"Is there a manga or Spanish version?", es:"¿Hay versión en manga o en español?", ar:"فيه نسخة مانجا أو إسباني؟"},
     a:{en:"Both are in motion: MR. L retells the novel in Spanish, episode by episode (Episode 3, «La Espada Azul», is out), and a manga adaptation is in development.",
        es:"Ambas están en marcha: MR. L narra la novela en español, episodio a episodio (el Episodio 3, «La Espada Azul», ya salió), y una adaptación al manga está en desarrollo.",
        ar:"الاتنين شغالين: قناة MR. L بتحكي الرواية بالإسباني حلقة بحلقة (الحلقة ٣ «السيف الأزرق» نزلت)، وفيه نسخة مانجا قيد التطوير."}},
    {w:'operator', go:'#operator',
     q:{en:"What does Amir do at Unival?", es:"¿Qué hace Amir en Unival?", ar:"أمير بيعمل إيه في Unival؟"},
     a:{en:"He is a Logistics Operations Coordinator: he tracks shipments from port to warehouse, coordinates the warehouse, suppliers and the finance team, keeps Odoo records and reports in order, and negotiates to cut demurrage and detention fees.",
        es:"Es Coordinador de Operaciones Logísticas: sigue los envíos del puerto al almacén, coordina el almacén, los proveedores y el equipo de finanzas, mantiene en orden los registros e informes en Odoo, y negocia para reducir los gastos de demora y detención.",
        ar:"هو منسق عمليات لوجستية: بيتابع الشحنات من الميناء للمخزن، وينسق بين المخزن والموردين وفريق المالية، ويحافظ على سجلات وتقارير Odoo مرتبة، ويتفاوض على تقليل غرامات التأخير واحتجاز الحاويات."}},
    {w:'operator', go:'#operator',
     q:{en:"What is his career path?", es:"¿Cuál es su trayectoria profesional?", ar:"إيه مسار أمير المهني؟"},
     a:{en:"Customer service at Vodafone (2017–2020), property and project management at Edara/SODIC (2022–2024), then Unival — operations and delivery coordination in 2024, logistics from 2025. Underneath it all, a law degree from Ain Shams University.",
        es:"Atención al cliente en Vodafone (2017–2020), gestión de propiedades y proyectos en Edara/SODIC (2022–2024), y luego Unival: coordinación de operaciones y entregas en 2024, logística desde 2025. Y debajo de todo, una licenciatura en Derecho por la Universidad Ain Shams.",
        ar:"خدمة عملاء في فودافون (٢٠١٧–٢٠٢٠)، ثم إدارة عقارات ومشاريع في إدارا/سوديك (٢٠٢٢–٢٠٢٤)، ثم Unival — تنسيق عمليات وتسليمات في ٢٠٢٤، ولوجستيات من ٢٠٢٥. وتحت كل ده، ليسانس حقوق من جامعة عين شمس."}},
    {w:'operator', go:'cv.pdf',
     q:{en:"Which tools does he work with?", es:"¿Qué herramientas utiliza?", ar:"بيشتغل بأدوات إيه؟"},
     a:{en:"Odoo ERP, Salesforce CRM, advanced Excel, and the Nafeza customs system — the daily toolkit of his logistics work. His full CV is one tap away.",
        es:"Odoo ERP, Salesforce CRM, Excel avanzado y el sistema aduanero Nafeza: las herramientas diarias de su trabajo logístico. Su CV completo está a un toque.",
        ar:"Odoo ERP وSalesforce CRM وإكسل متقدم ومنظومة نافذة الجمركية — أدوات شغله اليومية في اللوجستيات. والسيرة الذاتية الكاملة على بعد ضغطة."}},
    {w:'creator', go:'https://youtube.com/@lucero6832',
     q:{en:"What is LuCeRo?", es:"¿Qué es LuCeRo?", ar:"إيه قناة LuCeRo؟"},
     a:{en:"LuCeRo is Amir's YouTube channel about countries and the curiosities of the world — always real moving footage, never still slideshows. Start with the newest story: the Iberian lynx's return from the edge of extinction.",
        es:"LuCeRo es el canal de YouTube de Amir sobre países y curiosidades del mundo, siempre con imágenes reales en movimiento, nunca presentaciones de fotos. Empieza por la historia más reciente: el regreso del lince ibérico desde el borde de la extinción.",
        ar:"LuCeRo هي قناة أمير على يوتيوب عن دول العالم وغرائبه — دائمًا لقطات متحركة حقيقية، مش صور ثابتة. ابدأ بأحدث حكاية: عودة الوشق الإيبيري من حافة الانقراض."}},
    {w:'creator', go:'https://youtube.com/@MR.L1993',
     q:{en:"What is MR. L?", es:"¿Qué es MR. L?", ar:"إيه قناة MR. L؟"},
     a:{en:"MR. L tells Amir's novel in Spanish, one episode at a time — «La Era de los Esclavos». Episode 3, «La Espada Azul», is already out.",
        es:"MR. L narra la novela de Amir en español, un episodio cada vez: «La Era de los Esclavos». El Episodio 3, «La Espada Azul», ya está publicado.",
        ar:"MR. L بتحكي رواية أمير بالإسباني، حلقة بحلقة — «La Era de los Esclavos». والحلقة ٣ «La Espada Azul» نزلت بالفعل."}},
    {w:'creator', go:'#creator',
     q:{en:"What about the children's books?", es:"¿Y los libros infantiles?", ar:"وكتب الأطفال أخبارها إيه؟"},
     a:{en:"Illustrated children's books are in production for Amazon KDP, with a fixed little cast of characters being built across the series. Releases will be announced on this page first.",
        es:"Los libros infantiles ilustrados están en producción para Amazon KDP, con un pequeño elenco fijo de personajes que se construye a lo largo de la serie. Los lanzamientos se anunciarán primero en esta página.",
        ar:"كتب الأطفال المصورة قيد الإنتاج لأمازون KDP، وفيه مجموعة شخصيات ثابتة صغيرة بتتبني عبر السلسلة. والإصدارات هتتعلن على الصفحة دي أولًا."}},
    {w:'companion', go:'https://dalil-kelab.blogspot.com/',
     q:{en:"What is the dog-care blog?", es:"¿Qué es el blog de cuidado de perros?", ar:"إيه مدونة تربية الكلاب؟"},
     a:{en:"«Dalil Al-Kelab» is Amir's Arabic dog-care guide: practical, source-based articles — house-training, care, everyday life with dogs — drawn from veterinary and welfare sources and his own years of raising dogs.",
        es:"«Dalil Al-Kelab» es la guía árabe de Amir sobre el cuidado de perros: artículos prácticos y basados en fuentes — educación en casa, cuidados, la vida diaria con perros — de fuentes veterinarias y de bienestar animal y de sus propios años criando perros.",
        ar:"«دليل تربية الكلاب» هو دليل أمير العربي للعناية بالكلاب: مقالات عملية مبنية على مصادر — التدريب على البيت، والرعاية، والحياة اليومية مع الكلاب — من مصادر بيطرية ومنظمات رعاية الحيوان ومن سنين خبرته هو في تربية الكلاب."}},
    {w:'companion', go:'#post',
     q:{en:"Can Amir help me train my dog?", es:"¿Puede Amir ayudarme a adiestrar a mi perro?", ar:"ممكن أمير يساعدني أدرب كلبي؟"},
     a:{en:"Start with the blog's step-by-step guides — they answer most training questions. For your specific case, send a Travelling Parcel (choose «Dog training») and Amir will read it himself. One honest note: the blog is guidance, not a vet — health problems belong to a veterinarian.",
        es:"Empieza por las guías paso a paso del blog: responden la mayoría de las dudas de adiestramiento. Para tu caso concreto, envía un Paquete Viajero (elige «Adiestramiento de perros») y Amir lo leerá personalmente. Una nota honesta: el blog es orientación, no un veterinario; los problemas de salud son para un veterinario.",
        ar:"ابدأ بأدلة المدونة خطوة بخطوة — بتجاوب على أغلب أسئلة التدريب. ولو حالتك خاصة، ابعت طردًا مسافرًا (اختار «تدريب الكلاب») وأمير هيقراه بنفسه. وملحوظة بأمانة: المدونة إرشاد مش طبيب بيطري — المشاكل الصحية مكانها عند الدكتور البيطري."}},
    {w:'companion', go:'https://amiramin60.github.io/dog3d/',
     q:{en:"What is the Dog in 3D?", es:"¿Qué es el Perro en 3D?", ar:"إيه «الكلب ثلاثي الأبعاد»؟"},
     a:{en:"An interactive 3D experience that grew out of the dog-care project — step in, look around, and meet the dog. It opens full-screen and is best enjoyed on a larger screen.",
        es:"Una experiencia interactiva en 3D que nació del proyecto de cuidado de perros: entra, mira a tu alrededor y conoce al perro. Se abre a pantalla completa y se disfruta mejor en una pantalla grande.",
        ar:"تجربة تفاعلية ثلاثية الأبعاد طلعت من مشروع العناية بالكلاب — ادخل، بص حواليك، وقابل الكلب. بتفتح بملء الشاشة وأحلى على شاشة كبيرة."}},
    {w:'contact', go:'#post',
     q:{en:"How do I reach Amir?", es:"¿Cómo puedo contactar a Amir?", ar:"أوصل لأمير إزاي؟"},
     a:{en:"The Travelling Post on this page is the nicest way: pick a topic, choose air or sea, and your parcel lands in his Gmail. Or simply email amiramin60@gmail.com.",
        es:"El Correo Viajero de esta página es la forma más bonita: elige un tema, elige aire o mar, y tu paquete llega a su Gmail. O escríbele directamente a amiramin60@gmail.com.",
        ar:"البريد المسافر في الصفحة دي هو أحلى طريقة: اختار الموضوع، واختار طيارة ولا مركب، وطردك هيوصل على جيميله. أو ابعتله مباشرة على amiramin60@gmail.com."}},
    {w:'contact', go:'cv.pdf',
     q:{en:"Is Amir open to work or collaborations?", es:"¿Amir está abierto a trabajo o colaboraciones?", ar:"أمير متاح لشغل أو تعاون؟"},
     a:{en:"Yes — for professional opportunities and collaborations, his CV is on this page, and the fastest route is email or a Travelling Parcel.",
        es:"Sí: para oportunidades profesionales y colaboraciones, su CV está en esta página, y la vía más rápida es el correo o un Paquete Viajero.",
        ar:"أيوه — للفرص المهنية والتعاون، سيرته الذاتية موجودة على الصفحة دي، وأسرع طريق هو الإيميل أو طرد مسافر."}},
    {w:'contact', go:'#post',
     q:{en:"Who is EYNUR?", es:"¿Quién es EYNUR?", ar:"مين إينور؟"},
     a:{en:"I am EYNUR — Amir's assistant and the guide of this page. My answers here are pre-written and verified; for anything beyond them, a Travelling Parcel reaches Amir directly.",
        es:"Soy EYNUR, la asistente de Amir y la guía de esta página. Mis respuestas aquí están preescritas y verificadas; para cualquier cosa más allá, un Paquete Viajero llega directamente a Amir.",
        ar:"أنا إينور — مساعدة أمير ودليل الصفحة دي. إجاباتي هنا مكتوبة مسبقًا وموثقة؛ وأي حاجة براها، الطرد المسافر بيوصله مباشرة."}}
  ];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = () => document.documentElement.lang || 'en';
  let activeWorld = 'author';
  let orbColor = WORLDS[0].color, orbTarget = orbColor, typing = false, typeTimer = null;

  // mini orbital orb
  const orb = document.getElementById('orbCanvas');
  if(orb && orb.getContext){
    const octx = orb.getContext('2d');
    const S = 54, C = S / 2;
    function hexRgb(hex){ return [parseInt(hex.slice(1,3),16), parseInt(hex.slice(3,5),16), parseInt(hex.slice(5,7),16)]; }
    function lerpColor(a, b, t){ const A = hexRgb(a), B = hexRgb(b); return 'rgb(' + A.map((v,i)=>Math.round(v + (B[i]-v)*t)).join(',') + ')'; }
    let cur = orbColor;
    function drawOrb(now){
      cur = lerpColor(cur.startsWith('#') ? cur : '#b48ce0', orbTarget, 0.06);
      const col = cur.startsWith('rgb') ? cur : orbTarget;
      octx.clearRect(0, 0, S, S);
      const pulse = typing ? 1 + 0.07 * Math.sin(now * 0.012) : 1;
      const r = 13 * pulse;
      const g = octx.createRadialGradient(C - 4, C - 4, 2, C, C, r);
      g.addColorStop(0, '#ffffff'); g.addColorStop(0.3, col); g.addColorStop(1, 'rgba(6,11,24,0.9)');
      octx.fillStyle = g; octx.beginPath(); octx.arc(C, C, r, 0, 6.29); octx.fill();
      octx.strokeStyle = col; octx.globalAlpha = 0.75; octx.lineWidth = 1.4;
      for(let k = 0; k < 2; k++){
        octx.save(); octx.translate(C, C); octx.rotate(now * 0.0006 * (k ? -1 : 1) + k * 1.1);
        octx.beginPath(); octx.ellipse(0, 0, 23, 8.5, 0, 0, 6.29); octx.stroke(); octx.restore();
      }
      octx.globalAlpha = 1;
      if(!reduced) requestAnimationFrame(drawOrb);
    }
    requestAnimationFrame(drawOrb);
  }

  function renderWorlds(){
    const d = curDict();
    worldsBox.innerHTML = '';
    WORLDS.forEach(w => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'gworld' + (w.id === activeWorld ? ' active' : '');
      b.innerHTML = '<i style="--pc:' + w.color + '"></i>' + (d[w.key] || w.id);
      b.addEventListener('click', () => selectWorld(w.id));
      worldsBox.appendChild(b);
    });
  }
  function renderChips(){
    chipsBox.innerHTML = '';
    QA.filter(x => x.w === activeWorld).forEach(item => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip gchip';
      b.textContent = item.q[lang()] || item.q.en;
      b.addEventListener('click', () => ask(item));
      chipsBox.appendChild(b);
    });
  }
  function selectWorld(id){
    activeWorld = id;
    const w = WORLDS.find(x => x.id === id);
    if(w) orbTarget = w.color;
    renderWorlds(); renderChips();
  }
  function bubble(cls, text){
    const div = document.createElement('div');
    div.className = 'gmsg ' + cls;
    div.textContent = text;
    log.appendChild(div);
    return div;
  }
  function ask(item){
    const L = lang();
    bubble('gmsg-user', item.q[L] || item.q.en);
    const bot = bubble('gmsg-bot', '');
    const full = item.a[L] || item.a.en;
    if(typeTimer) clearInterval(typeTimer);
    if(reduced){ bot.textContent = full; addGo(bot, item); return; }
    typing = true;
    let i = 0;
    typeTimer = setInterval(() => {
      i += 3;
      bot.textContent = full.slice(0, i);
      if(i >= full.length){ clearInterval(typeTimer); typing = false; addGo(bot, item); }
    }, 12);
    bot.addEventListener('click', () => { if(typing){ clearInterval(typeTimer); typing = false; bot.textContent = full; addGo(bot, item); } }, {once: true});
  }
  function addGo(bot, item){
    if(!item.go || bot.querySelector('.ggo')) return;
    const d = curDict();
    const a = document.createElement('a');
    a.className = 'ggo';
    a.textContent = d.guide_go || 'Take me there';
    if(item.go.startsWith('#')){ a.href = item.go; a.addEventListener('click', e => { e.preventDefault(); const el = document.querySelector(item.go); if(el) el.scrollIntoView({behavior: reduced ? 'auto' : 'smooth'}); }); }
    else { a.href = item.go; a.target = '_blank'; a.rel = 'noopener'; }
    bot.appendChild(document.createElement('br'));
    bot.appendChild(a);
  }
  // context awareness: pre-select the chapter the visitor is reading
  let lastWorld = null;
  if('IntersectionObserver' in window){
    const map = {author:'author', operator:'operator', creator:'creator', companion:'companion', post:'contact'};
    const cio = new IntersectionObserver(es => { es.forEach(e => { if(e.isIntersecting && map[e.target.id]) lastWorld = map[e.target.id]; }); }, {threshold: 0.4});
    Object.keys(map).forEach(id => { const el = document.getElementById(id); if(el) cio.observe(el); });
  }
  let touched = false;
  worldsBox.addEventListener('pointerdown', () => { touched = true; }, {once: true});
  setTimeout(() => { if(!touched && lastWorld) selectWorld(lastWorld); }, 2500);
  document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => setTimeout(() => { renderWorlds(); renderChips(); }, 0)));
  selectWorld('author');
})();
