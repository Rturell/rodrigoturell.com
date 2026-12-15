import type en from "./en";

export default {
  locale: "es-UY",
  meta: {
    title: "Rodrigo Turell · Full Stack Developer",
    description: "Desarrollador full stack de Montevideo, Uruguay. Cinco años diseñando y desarrollando soluciones en NetSuite y Shopify, con experiencia previa en publicidad y diseño.",
  },
  nav: { about: "sobre mí", work: "qué hago", experience: "experiencia", projects: "proyectos", contact: "contacto" },
  hero: {
    role: "Full Stack Developer",
    lead: "Hace cinco años que diseño y desarrollo soluciones en NetSuite y Shopify: tiendas online, integraciones y los scripts que mantienen funcionando un negocio por detrás.",
    primary: "Ver qué hago",
    secondary: "Escribime",
    codeComment: "// en resumen",
  },
  about: {
    title: "sobre mí",
    body: [
      "Soy desarrollador full stack en Montevideo. En UnlockCommerce diseño y construyo soluciones de e-commerce sobre NetSuite y Shopify, desde la tienda que ve el cliente hasta los procesos que la sostienen por detrás.",
      "Llegué al código desde la publicidad, después de años como redactor y diseñador. Visto desde hoy, parece que ya me estaba preparando: programar, al final, es entender bien el problema y comunicar bien la solución.",
      "Estudié Ciencias de la Comunicación, me formé como full stack en Hack Academy y nunca dejé de aprender. Lo más reciente: CS50 de Harvard y la certificación de desarrollo de Shopify.",
    ],
    stackTitle: "Con qué trabajo",
    stack: { commerce: "Commerce", frontend: "Front end", backend: "Back end y datos", tools: "Herramientas" },
  },
  work: {
    title: "qué hago",
    lead: "La mayoría de mis trabajos para clientes son confidenciales, así que acá está el tipo de problemas que resuelvo, sin nombres.",
    cases: {
      suitescript: { label: "NetSuite", title: "Automatizar el back office con SuiteScript", text: "Scripts de eventos, programados y map/reduce, y Suitelets que automatizan pedidos, inventario y despachos, para que los equipos dejen de hacer a mano lo que NetSuite puede hacer solo." },
      suitecommerce: { label: "SuiteCommerce", title: "Tiendas B2B y B2C sobre NetSuite", text: "Temas y extensiones para tiendas SuiteCommerce: pasos de checkout a medida, precios por cliente y funciones de cuenta, todo con datos de NetSuite en vivo." },
      shopify: { label: "Shopify", title: "Temas de Shopify a medida", text: "Temas y secciones Online Store 2.0 en Liquid que los comercios pueden editar solos desde el editor de temas, rápidos y accesibles." },
      shopifyApps: { label: "Shopify", title: "Apps de Shopify a medida", text: "Apps a medida sobre la Admin API de Shopify y sus extensiones: extensiones del admin y del checkout, automatizaciones y herramientas pensadas para cómo funciona cada tienda." },
      integrations: { label: "Integraciones", title: "Shopify y NetSuite, sincronizados", text: "Pedidos, stock, precios y clientes sincronizados entre la tienda y el ERP, para que los dos lados digan siempre lo mismo." },
    },
  },
  experience: {
    title: "experiencia",
    present: "Actualidad",
    items: {
      ucFull: { role: "Full Stack Developer", text: "Diseño y desarrollo de soluciones en NetSuite, SuiteCommerce y Shopify, desde la tienda hasta los scripts y las integraciones de atrás." },
      ucUi: { role: "Web UI Developer", text: "Front end de tiendas SuiteCommerce y Shopify." },
      freelanceDev: { role: "Desarrollador y diseñador front end", text: "Diseño y desarrollo de sitios para pequeñas empresas y organizaciones." },
      freelanceCopy: { role: "Redactor y diseñador gráfico", text: "Textos, identidad y diseño para marcas y agencias." },
      escenario: { role: "Redactor creativo", text: "Campañas para televisión, radio, gráfica y digital." },
      vaca: { role: "Redactor creativo y diseñador gráfico", text: "Ideas, textos y diseño para campañas publicitarias." },
    },
    credential: "Credencial",
    educationTitle: "Formación y certificaciones",
    education: {
      shopifyDev: "Certificación oficial de Shopify para desarrolladores.",
      cs50: "Introducción a las Ciencias de la Computación: C, Python, SQL, algoritmos y estructuras de datos.",
      coderhouse: "Cursos de JavaScript y React.",
      hack: "Bootcamp de desarrollo full stack: front end, PHP, Laravel y MySQL.",
      udelar: "Licenciatura en Ciencias de la Comunicación.",
    },
  },
  projects: {
    title: "proyectos personales",
    lead: "Cosas que hago para mí, para probar herramientas nuevas y resolver problemas propios.",
    items: {
      tickets: { name: "Álbum de Entradas", text: "Un álbum digital para guardar las entradas de cada show al que fuiste y compartirlas con tus amigos. Con login, subida de fotos y una base Postgres detrás." },
      lights: { name: "Luces de casa", text: "Un panel local para controlar las lamparitas inteligentes de casa con su API UDP, con escenas, ambientes y atajos para el iPhone." },
    },
    live: "Ver sitio",
    code: "Código",
    private: "Repo privado",
  },
  earlier: {
    title: "trabajos anteriores",
    lead: "Donde empezó todo: temas de WordPress, sitios estáticos y mis primeras apps.",
    items: {
      capitulo: "Tema de WordPress a medida para el sitio institucional de Capítulo Uruguay. Me encargué de la maquetación y el desarrollo.",
      idas: "Proyecto de extensión de la Universidad de la República y FADU con la organización Idas y Vueltas. Estudiantes de diseño hicieron el UX y UI; yo desarrollé el sitio en WordPress.",
      blacksmoke: "Mi primer proyecto freelance: diseño y desarrollo del sitio de la banda uruguaya de hard rock Black Smoke. Después lo rehice en Svelte, React y Astro para aprender cada uno.",
      autovip: "Sitio en Laravel con registro de usuarios, login y administrador de contenidos. Proyecto final del bootcamp de Hack Academy.",
      movies: "Buscador de películas con la API de OMDb. Ahí aprendí a disfrutar de consumir APIs.",
    },
  },
  contact: {
    title: "contacto",
    heading: "Hagamos algo juntos.",
    text: "¿Tenés un proyecto en NetSuite o Shopify, o algo para la web? Escribime.",
    button: "Mandame un mail",
  },
  footer: { built: "Hecho con Astro, publicado en Vercel." },
  langLabel: "Idioma",
  menuLabel: "Principal",
} satisfies typeof en;
