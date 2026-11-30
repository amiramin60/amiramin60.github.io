// Amir Amin — Four Worlds. i18n + reveal animations.
const I18N = {
en: {
  hero_manifest:"MANIFEST Nº 001 — CARGO: ONE LIFE — STATUS: IN TRANSIT",
  w_author:"The Author", w_operator:"The Operator", w_creator:"The Creator", w_companion:"The Companion",
  hero_line:"Some lives cannot be contained in a single story.",
  hero_sub:"Novelist · Logistics Coordinator · Creator · Dog-Care Writer",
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
  job2_text:"2022 – 2024. Assistant project manager and office coordinator (EDNC project, 2023–2024), and engineering department administration (Villette project, 2022–2023).",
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
  hero_line:"Algunas vidas no caben en una sola historia.",
  hero_sub:"Novelista · Coordinador de Logística · Creador · Escritor sobre Perros",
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
  job2_text:"2022 – 2024. Asistente de gestión de proyectos y coordinador de oficina (proyecto EDNC, 2023–2024), y administración del departamento de ingeniería (proyecto Villette, 2022–2023).",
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
  revisions_text:"REVISIONES DEL MANIFIESTO — 30 NOV 2026: reconstruido como Cuatro Mundos · cadena de custodia completada · notas de campo añadidas · se abrió la Mesa de Aduanas. Esta página sigue en movimiento.",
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
  hero_line:"في حيوات ما تتسعش لحكاية واحدة.",
  hero_sub:"روائي · منسق لوجستيات · صانع محتوى · كاتب في تربية الكلاب",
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
  job2_text:"٢٠٢٢ – ٢٠٢٤. مساعد مدير مشروع ومنسق مكتب (مشروع EDNC، ٢٠٢٣–٢٠٢٤)، وإدارة قسم الهندسة (مشروع Villette، ٢٠٢٢–٢٠٢٣).",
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
  revisions_text:"مراجعات البيان — ٣٠ نوفمبر ٢٠٢٦: أُعيد البناء كأربعة عوالم · اكتملت سلسلة الحيازة · أُضيفت ملاحظات ميدانية · افتُتح مكتب الجمارك. هذه الصفحة ما زالت تتحرك.",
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
