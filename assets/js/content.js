/* =====================================================================
   VBR — PËRMBAJTJA E WEBFAQES
   ---------------------------------------------------------------------
   Ky është i vetmi skedar që duhet ndryshuar për të përditësuar
   përmbajtjen. Dizajni nuk prek gjë këtu.

   • Për të shtuar një aktivitet: kopjo një objekt te `activities`,
     ndrysho fushat dhe vendos `sample: false`.
   • Fotografitë: vendosi në assets/img/ dhe shkruaj rrugën te `cover`
     ose `photos`, p.sh. "assets/img/aktivitete/punetoria-1.jpg".
   • `null` ose "" do të thotë: informacioni nuk është dhënë ende.
     Faqja e shfaq këtë qartë dhe nuk shpik asgjë.
   • Kur e mbushni përmbajtjen reale, vendosni
     settings.showSamples = false që të fshihen shembujt.
   ===================================================================== */

window.VBR_CONTENT = {

  settings: {
    // Shfaq hyrjet shembull (aktivitete, projekte, galeri) të shënuara "Shembull".
    showSamples: true,
    // Shfaq shenjën "Tekst i përkohshëm" te tekstet që presin versionin zyrtar.
    markTemporary: true,
    // Integrimi i formularëve. Kur webfaqja hostohet në domenin tuaj,
    // vendosni këtu adresën e shërbimit (p.sh. Formspree ose backend-i juaj):
    //   formEndpoint: "https://formspree.io/f/XXXXXXX"
    // Formulari dërgon JSON me metodën POST. Pa adresë, brenda Claude
    // përdoret databaza e artifact-it; jashtë saj formulari tregon
    // qartë se nuk është lidhur ende dhe nuk pretendon se është dërguar.
    formEndpoint: "",
    siteUrl: ""
  },

  org: {
    name: "Vizioni i Bashkuar Rinor",
    short: "VBR",
    type: "Organizatë joqeveritare rinore",
    tagline: "Së bashku për një të ardhme më të mirë",
    footerLine: "Vizioni i Bashkuar Rinor punon për fuqizimin e të rinjve dhe për një shoqëri ku idetë, bashkëpunimi dhe angazhimi shndërrohen në veprim.",
    // Plotësoni me të dhënat zyrtare. Lëreni "" nëse nuk ekziston.
    email: "",
    phone: "",
    address: "",
    city: "",
    hours: "",
    mapUrl: "",
    social: {
      facebook: "",
      instagram: "",
      linkedin: "",
      youtube: "",
      tiktok: ""
    }
  },

  hero: {
    label: "Organizatë joqeveritare rinore",
    title: ["Të bashkuar në vizion.", "Të fuqishëm në ndryshim."],
    text: "Vizioni i Bashkuar Rinor punon për të krijuar mundësi, për të fuqizuar të rinjtë dhe për të ndërtuar një të ardhme ku idetë, bashkëpunimi dhe angazhimi shndërrohen në veprim.",
    textTemporary: true
  },

  about: {
    title: "Një vizion i përbashkët. Një e ardhme me më shumë mundësi.",
    intro: "VBR është organizatë joqeveritare që punon me të rinjtë dhe për të rinjtë: krijon hapësira për të mësuar, për të bashkëpunuar dhe për të marrë pjesë aktive në jetën e komunitetit.",
    pillars: [
      { id: "kush-jemi", label: "Kush jemi?", temporary: true,
        text: "Vizioni i Bashkuar Rinor është organizatë joqeveritare rinore. Ne bashkojmë të rinj me interesa, prejardhje dhe aftësi të ndryshme rreth një qëllimi të përbashkët: të kontribuojmë për një shoqëri më të hapur, më të drejtë dhe më të angazhuar." },
      { id: "misioni", label: "Misioni ynë", temporary: true,
        text: "Të krijojmë mundësi që të rinjtë të zhvillojnë aftësitë e tyre, të shprehin idetë dhe të angazhohen në mënyrë aktive për ndryshime pozitive në komunitet dhe në shoqëri." },
      { id: "vizioni", label: "Vizioni ynë", temporary: true,
        text: "Një shoqëri ku çdo i ri dhe e re ka hapësirë, zë dhe mbështetje për të ndërtuar të ardhmen e vet dhe të komunitetit të cilit i përket." },
      { id: "vlerat", label: "Vlerat tona", temporary: true,
        text: "Vlerat që udhëheqin punën tonë të përditshme:",
        list: [
          ["Bashkëpunimi", "Besojmë se idetë e mëdha lindin kur njerëzit punojnë së bashku."],
          ["Përfshirja", "Çdo i ri duhet të ketë mundësi të barabartë për të marrë pjesë."],
          ["Integriteti", "Veprojmë me transparencë, ndershmëri dhe përgjegjësi."],
          ["Iniciativa", "Inkurajojmë të rinjtë të marrin hapin e parë drejt ndryshimit."]
        ] },
      { id: "qasja", label: "Qasja jonë", temporary: true,
        text: "Punojmë përmes aktiviteteve praktike, partneriteteve dhe pjesëmarrjes së drejtpërdrejtë të të rinjve në çdo fazë, nga ideja deri te zbatimi dhe vlerësimi i rezultateve." }
    ],
    // Fotografi reale nga aktivitetet (opsionale). Shembull:
    // { src: "assets/img/rreth-nesh/ekipi.jpg", alt: "Përshkrim i fotografisë" }
    photos: []
  },

  // value: numri zyrtar (p.sh. 250). null = ende i papublikuar.
  stats: [
    { label: "Të rinj të përfshirë", value: null, suffix: "+" },
    { label: "Aktivitete të realizuara", value: null, suffix: "" },
    { label: "Projekte të zhvilluara", value: null, suffix: "" },
    { label: "Partneritete të krijuara", value: null, suffix: "" }
  ],

  /* -------------------------------------------------------------------
     AKTIVITETET
     slug: vetëm shkronja të vogla, numra dhe viza (përdoret në adresë)
     date: "VVVV-MM-DD" ose null
     photos: [{ src, alt }]  •  results: [] (vetëm rezultate të dokumentuara)
     ------------------------------------------------------------------- */
  activities: [
    {
      sample: true,
      slug: "aktiviteti-shembull-1",
      title: "Titulli i aktivitetit",
      category: "Punëtori",
      date: null,
      location: null,
      excerpt: "Një fjali e shkurtër që e përmbledh aktivitetin dhe i tregon vizitorit pse ia vlen ta lexojë.",
      description: "Këtu shkruhet përshkrimi i plotë i aktivitetit: çfarë u organizua, kush mori pjesë, si u zhvillua dhe çfarë e bëri të veçantë. Teksti mund të ketë disa paragrafë.",
      goal: "Qëllimi i aktivitetit: çfarë synonte të arrinte dhe për kë.",
      results: [],
      cover: null,
      photos: []
    },
    {
      sample: true,
      slug: "aktiviteti-shembull-2",
      title: "Titulli i aktivitetit të dytë",
      category: "Trajnim",
      date: null,
      location: null,
      excerpt: "Përmbledhja e aktivitetit të dytë. Mbajeni të shkurtër dhe konkrete.",
      description: "Përshkrimi i plotë i aktivitetit.",
      goal: "Qëllimi i aktivitetit.",
      results: [],
      cover: null,
      photos: []
    },
    {
      sample: true,
      slug: "aktiviteti-shembull-3",
      title: "Titulli i aktivitetit të tretë",
      category: "Takim komunitar",
      date: null,
      location: null,
      excerpt: "Përmbledhja e aktivitetit të tretë.",
      description: "Përshkrimi i plotë i aktivitetit.",
      goal: "Qëllimi i aktivitetit.",
      results: [],
      cover: null,
      photos: []
    }
  ],

  /* -------------------------------------------------------------------
     PROJEKTET
     status: "Në zbatim" | "Përfunduar" | "Në përgatitje"
     partners: ["Emri i partnerit"]  •  results: vetëm të dokumentuara
     ------------------------------------------------------------------- */
  projects: [
    {
      sample: true,
      slug: "projekti-shembull-1",
      title: "Emri i projektit",
      status: "Në zbatim",
      period: null,
      excerpt: "Përshkrim i shkurtër i projektit në një ose dy fjali.",
      description: "Përshkrimi i plotë i projektit: konteksti, problemi që adreson, aktivitetet kryesore dhe mënyra si përfshihen të rinjtë.",
      goal: "Qëllimi i projektit.",
      partners: [],
      results: [],
      cover: null,
      photos: []
    },
    {
      sample: true,
      slug: "projekti-shembull-2",
      title: "Emri i projektit të dytë",
      status: "Në përgatitje",
      period: null,
      excerpt: "Përshkrim i shkurtër i projektit.",
      description: "Përshkrimi i plotë i projektit.",
      goal: "Qëllimi i projektit.",
      partners: [],
      results: [],
      cover: null,
      photos: []
    },
    {
      sample: true,
      slug: "projekti-shembull-3",
      title: "Emri i projektit të tretë",
      status: "Përfunduar",
      period: null,
      excerpt: "Përshkrim i shkurtër i projektit.",
      description: "Përshkrimi i plotë i projektit.",
      goal: "Qëllimi i projektit.",
      partners: [],
      results: [],
      cover: null,
      photos: []
    }
  ],

  /* -------------------------------------------------------------------
     GALERIA
     type: "image" | "video"
     src: rruga e fotografisë ose videos (mp4)  •  poster: për video
     ratio: raporti gjerësi/lartësi (p.sh. 1.5 për horizontale, 0.75 vertikale)
     ------------------------------------------------------------------- */
  gallery: [
    { sample: true, type: "image", src: null, ratio: 1.5,  caption: "Fotografi nga aktivitetet e VBR" },
    { sample: true, type: "image", src: null, ratio: 0.8,  caption: "Fotografi nga aktivitetet e VBR" },
    { sample: true, type: "video", src: null, ratio: 1.78, caption: "Video nga aktivitetet e VBR" },
    { sample: true, type: "image", src: null, ratio: 1,    caption: "Fotografi nga aktivitetet e VBR" },
    { sample: true, type: "image", src: null, ratio: 0.75, caption: "Fotografi nga aktivitetet e VBR" },
    { sample: true, type: "image", src: null, ratio: 1.33, caption: "Fotografi nga aktivitetet e VBR" },
    { sample: true, type: "image", src: null, ratio: 1.6,  caption: "Fotografi nga aktivitetet e VBR" },
    { sample: true, type: "image", src: null, ratio: 0.9,  caption: "Fotografi nga aktivitetet e VBR" },
    { sample: true, type: "image", src: null, ratio: 1.2,  caption: "Fotografi nga aktivitetet e VBR" }
  ],

  /* -------------------------------------------------------------------
     PARTNERËT  •  { name, logo: "assets/img/partneret/emri.svg", url }
     ------------------------------------------------------------------- */
  partners: []
};
