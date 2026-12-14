(() => {
  const STORAGE_KEY = "nuit_scent_ai_wizard_v3";
  const ENDPOINT_URL = "/api/nuit-scent-ai";
  const AVATAR_IMAGE_URL = "img/avatar-nuit.png";

  const CATALOGO_REAL_NUIT = [
    {
      id: 37,
      nombre: "IMAGINATION",
      descripcion:
        "Imagination de Louis Vuitton es una fragancia masculina cítrica aromática lanzada en 2021 y creada por el perfumista Jacques Cavallier Belletrud. Combina cítricos luminosos con notas especiadas de jengibre y canela, sobre un fondo sofisticado de té negro, ambroxan, maderas e incienso. Un aroma fresco, elegante y moderno, ideal para quienes buscan transmitir distinción y confianza.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Cítricos", "Té negro", "Jengibre", "Ambroxan"],
      imagen: "img/p_1792201126_9f67747f.jpg",
      agotado: false
    },
    {
      id: 36,
      nombre: "COCO MADMOISELLE",
      descripcion:
        "Coco Mademoiselle de Chanel es una fragancia femenina oriental floral lanzada en 2001 y creada por el perfumista Jacques Polge. Combina la frescura cítrica de la naranja, la mandarina y la bergamota con un corazón floral elegante y un fondo cálido de pachulí, vainilla y almizcle blanco. Sofisticada, sensual y moderna, es ideal para mujeres que desean transmitir elegancia y personalidad.",
      categoria: "Diseñador",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Naranja", "Bergamota", "Pachulí", "Vainilla"],
      imagen: "img/p_1791852894_4aaa47aa.png",
      agotado: false
    },
    {
      id: 35,
      nombre: "ISSEY MIYAKE",
      descripcion:
        "L’Eau d’Issey Pour Homme de Issey Miyake es una fragancia masculina amaderada acuática lanzada en 1994 y creada por el perfumista Jacques Cavallier Belletrud. Combina la frescura cítrica del yuzu y el limón con matices aromáticos, especiados y florales, sobre un fondo elegante de maderas, vetiver, almizcle y ámbar. Un aroma fresco, sofisticado y atemporal, ideal para quienes buscan distinción y versatilidad.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Yuzu", "Limón", "Vetiver", "Maderas"],
      imagen: "img/p_1791852718_4896cec2.png",
      agotado: false
    },
    {
      id: 34,
      nombre: "STARWALKER",
      descripcion:
        "Starwalker de Montblanc es una fragancia masculina amaderada especiada lanzada en 2005 y creada por el perfumista Michel Almairac. Combina la frescura cítrica de la bergamota y la mandarina con notas limpias de bambú, almizcle blanco y maderas elegantes. Su fondo especiado y ambarado aporta calidez y personalidad, ideal para hombres que buscan un aroma fresco, discreto y sofisticado.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Bergamota", "Mandarina", "Bambú", "Almizcle blanco"],
      imagen: "img/p_1791852500_67566982.png",
      agotado: false
    },
    {
      id: 33,
      nombre: "GOOD GIRL",
      descripcion:
        "Good Girl de Carolina Herrera es una fragancia femenina oriental floral lanzada en 2016 que combina la intensidad del café y la almendra con un corazón de flores blancas y un fondo cálido de vainilla, cacao y haba tonka. Sensual, elegante y sofisticada, es ideal para mujeres que desean destacar con un aroma envolvente y cautivador.",
      categoria: "Diseñador",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Café", "Almendra", "Flores blancas", "Vainilla"],
      imagen: "img/p_1791852313_433f993c.png",
      agotado: false
    },
    {
      id: 32,
      nombre: "CLOUD ARIANA",
      descripcion:
        "Cloud de Ariana Grande es una fragancia femenina lanzada en 2018 que combina notas frutales y aromáticas con un corazón cremoso de coco, crema batida, praliné y orquídea de vainilla. Su fondo de almizcle y maderas aporta calidez y suavidad, creando un aroma dulce, acogedor y moderno, ideal para quienes buscan una esencia delicada y envolvente.",
      categoria: "Diseñador",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Coco", "Praliné", "Vainilla", "Almizcle"],
      imagen: "img/p_1791852106_ebc34f3a.png",
      agotado: false
    },
    {
      id: 31,
      nombre: "INVICTUS ELIXIR",
      descripcion:
        "Invictus Elixir de Rabanne es una fragancia masculina intensa y sofisticada que combina un acorde mineral salado con la frescura aromática del ciprés y la dulzura envolvente del caviar de vainilla. Su perfil contrastante crea un aroma moderno, cálido y seductor, ideal para quienes buscan destacar con carácter y personalidad.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Acorde mineral", "Ciprés", "Vainilla"],
      imagen: "img/p_1791851880_2ac251e2.png",
      agotado: false
    },
    {
      id: 30,
      nombre: "VALENTINO INTENSE",
      descripcion:
        "Valentino Uomo Born in Roma Intense de Valentino es una fragancia masculina lanzada en 2023 que combina la dulzura envolvente de la vainilla con la elegancia aromática de la lavanda y el carácter terroso del vetiver. Una esencia intensa, sensual y sofisticada, ideal para hombres que buscan destacar con un aroma moderno y cautivador.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Vainilla", "Lavanda", "Vetiver"],
      imagen: "img/p_1791851636_dccd2ffa.png",
      agotado: true
    },
    {
      id: 29,
      nombre: "ONE MILLON LUCKY",
      descripcion:
        "One Million Lucky de Rabanne es una fragancia masculina lanzada en 2018 que combina notas frutales y frescas con acordes dulces de avellana y miel, sobre una base amaderada y terrosa. Creada por la perfumista Natalie Gracia-Cetto, ofrece un aroma moderno, seductor y distintivo, ideal para hombres que desean destacar con estilo y personalidad.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Avellana", "Miel", "Maderas", "Notas frutales"],
      imagen: "img/p_1791851282_e06c4ab7.png",
      agotado: false
    },
    {
      id: 28,
      nombre: "LA BOMBA",
      descripcion:
        "La Bomba de Carolina Herrera es una fragancia oriental floral lanzada en 2025 que celebra la feminidad, la sensualidad y la energía. Su combinación de frutas tropicales, flores exuberantes y un fondo cálido de vainilla, pachulí y haba tonka crea un aroma llamativo, sofisticado y envolvente, ideal para mujeres que desean destacar con confianza y personalidad.",
      categoria: "Diseñador",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Frutas tropicales", "Flores", "Vainilla", "Pachulí"],
      imagen: "img/p_1791851040_ccef4740.png",
      agotado: false
    },
    {
      id: 26,
      nombre: "CLUB DE NUIT PRECIEUX",
      descripcion:
        "Club de Nuit Precieux I de Armaf es una fragancia unisex oriental amaderada lanzada en 2024. Combina notas frutales y cítricas de piña, limón y pera con acordes especiados, un corazón elegante de maderas y musgo de roble, y un fondo cálido de ámbar, cuero, vainilla y almizcle blanco. Una esencia sofisticada, intensa y envolvente para quienes desean destacar con personalidad.",
      categoria: "Árabes",
      genero: "unisex",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Piña", "Limón", "Pera", "Ámbar", "Maderas"],
      imagen: "img/p_1791850509_b7df921a.png",
      agotado: false
    },
    {
      id: 25,
      nombre: "ALLURE HOME SPORT",
      descripcion:
        "Allure Homme Sport de Chanel es una fragancia masculina Amaderada Especiada, fresca y elegante, que combina cítricos y notas marinas con pimienta, cedro, vainilla y haba tonka.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Cítricos", "Notas marinas", "Cedro", "Vainilla"],
      imagen: "img/p_1790467909_d80d4f1a.png",
      agotado: true
    },
    {
      id: 24,
      nombre: "THANK U NEXT",
      descripcion:
        "Thank U, Next de Ariana Grande es una fragancia femenina Floral Frutal Gourmand, dulce y cremosa, que combina frambuesa y pera con coco, rosa, macarrones dulces y almizcle.",
      categoria: "Diseñador",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Frambuesa", "Pera", "Coco", "Rosa", "Vainilla"],
      imagen: "img/p_1790467490_bf40d78a.png",
      agotado: false
    },
    {
      id: 23,
      nombre: "YUM BOUJEE MARCHMALLOW| 81",
      descripcion:
        "Yum Boujee Marshmallow | 81 de Kayali es una fragancia femenina Floral Frutal Gourmand, dulce y cremosa, con una deliciosa combinación de frutos rojos, malvavisco, vainilla y crema batida.",
      categoria: "Nicho",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Frutos rojos", "Malvavisco", "Vainilla", "Crema batida"],
      imagen: "img/p_1790466940_3b141129.png",
      agotado: false
    },
    {
      id: 21,
      nombre: "BERRY ON TOP",
      descripcion:
        "Berry On Top de Lattafa es una fragancia femenina Floral Frutal Gourmand, dulce y cremosa, con un delicioso protagonismo de fresa, mermelada y vainilla.",
      categoria: "Árabes",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Fresa", "Mermelada", "Vainilla"],
      imagen: "img/p_1790466254_835e9c97.png",
      agotado: true
    },
    {
      id: 20,
      nombre: "SUMMER HAMMER",
      descripcion:
        "Summer Hammer de Lorenzo Pazzaglia es una fragancia unisex tropical, fresca y vibrante que combina mango, piña, coco y ron blanco con un corazón cremoso de leche de coco y notas marinas. Un perfume exótico, alegre y de gran presencia.",
      categoria: "Nicho",
      genero: "unisex",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Mango", "Piña", "Coco", "Notas marinas"],
      imagen: "img/p_1786288619_90096762.jpg",
      agotado: true
    },
    {
      id: 19,
      nombre: "9 PM NIGHT OUT",
      descripcion:
        "9 PM Night Out de Afnan es una fragancia intensa, moderna y seductora, con una combinación de frutas frescas, notas aromáticas y un fondo cálido de vainilla, ámbar y maderas. Ideal para destacar durante la noche.",
      categoria: "Árabes",
      genero: "unisex",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Frutas frescas", "Vainilla", "Ámbar", "Maderas"],
      imagen: "img/p_1786288385_4cdefd6e.jpg",
      agotado: false
    },
    {
      id: 18,
      nombre: "OLYMPÉA",
      descripcion:
        "Olympéa de Rabanne es una fragancia femenina oriental floral que combina la frescura del jazmín de agua y la mandarina verde con una sensual mezcla de vainilla y sal. Su fondo de ámbar gris, madera de cachemira y sándalo aporta calidez, elegancia y una estela sofisticada.",
      categoria: "Diseñador",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Jazmín de agua", "Mandarina verde", "Vainilla", "Sándalo"],
      imagen: "img/p_1786288013_958ed8f1.jpg",
      agotado: false
    },
    {
      id: 17,
      nombre: "MALEKA",
      descripcion:
        "Maleka de Armaf es una fragancia elegante y luminosa que combina la jugosidad del lichi con la suavidad empolvada del lirio y un fondo cremoso de praliné y sándalo. Un perfume moderno, sofisticado y versátil que destaca por su feminidad refinada y excelente rendimiento.",
      categoria: "Árabes",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Lichi", "Lirio", "Praliné", "Sándalo"],
      imagen: "img/p_1786286548_55c1d6ff.png",
      agotado: false
    },
    {
      id: 16,
      nombre: "OUD MARACUJA",
      descripcion:
        "Oud Maracujá de Maison Crivelli es una fragancia de nicho extraordinaria que fusiona la intensidad del oud con la frescura exótica del maracuyá. Un perfume sofisticado, potente y profundamente adictivo que redefine el lujo contemporáneo.",
      categoria: "Nicho",
      genero: "unisex",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Oud", "Maracuyá"],
      imagen: "img/p_1786675731_e446a861.png",
      agotado: false
    },
    {
      id: 15,
      nombre: "NITRO RED",
      descripcion:
        "Nitro Red de Dumont Paris es una fragancia moderna, fresca y extremadamente adictiva que destaca por su inconfundible acorde de sandía, combinado con notas frutales, maderas y ámbar. Un perfume versátil con excelente rendimiento que ha conquistado a los amantes de la perfumería por su aroma único y llamativo.",
      categoria: "Árabes",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Sandía", "Notas frutales", "Maderas", "Ámbar"],
      imagen: "img/p_1786286850_addfe6c8.png",
      agotado: false
    },
    {
      id: 14,
      nombre: "AVENTUS",
      descripcion:
        "Aventus de Creed es una de las fragancias de nicho más icónicas del mundo. Su combinación de piña jugosa, maderas ahumadas y almizcle crea un aroma elegante, masculino y sofisticado, reconocido por su excelente rendimiento y su carácter exclusivo.",
      categoria: "Nicho",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Piña", "Maderas ahumadas", "Almizcle"],
      imagen: "img/p_1785945107_961e7c83.png",
      agotado: false
    },
    {
      id: 13,
      nombre: "EMIR KORBAJ",
      descripcion:
        "Emir de Korbaj es una fragancia unisex fresca y sofisticada que combina cítricos mediterráneos, un corazón afrutado y una base cálida de vainilla, almizcle blanco y ámbar. Un aroma limpio, elegante y versátil para acompañarte en cualquier ocasión.",
      categoria: "Nicho",
      genero: "unisex",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Cítricos mediterráneos", "Frutal", "Vainilla", "Ámbar"],
      imagen: "img/p_1785943777_1533b39d.jpg",
      agotado: false
    },
    {
      id: 12,
      nombre: "KHAMRAH QAWA",
      descripcion:
        "Khamrah Qahwa de Lattafa es una fragancia árabe intensa y sofisticada que combina café recién preparado, especias cálidas, vainilla cremosa y maderas orientales. Un perfume envolvente y adictivo con una excelente duración y una estela inolvidable.",
      categoria: "Árabes",
      genero: "unisex",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Café", "Especias cálidas", "Vainilla", "Maderas orientales"],
      imagen: "img/p_1786676094_e60455fb.png",
      agotado: false
    },
    {
      id: 11,
      nombre: "ALTHAÏR DE MARLY",
      descripcion:
        "Althaïr de Parfums de Marly es una fragancia de lujo que reinventa la vainilla con una elegancia excepcional. Su mezcla de especias cálidas, vainilla bourbon cremosa y maderas nobles crea un aroma sofisticado, envolvente y altamente adictivo, ideal para quienes buscan exclusividad y distinción.",
      categoria: "Nicho",
      genero: "unisex",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Vainilla bourbon", "Especias cálidas", "Maderas nobles"],
      imagen: "img/p_1786676164_42042310.png",
      agotado: false
    },
    {
      id: 10,
      nombre: "SOLO",
      descripcion:
        "Fragancia masculina elegante y versátil que combina frescura cítrica con un corazón aromático y un fondo amaderado. Ideal para hombres que buscan un aroma sofisticado para el día a día.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Frescura cítrica", "Aromático", "Amaderado"],
      imagen: "img/p_1786287456_11f247d9.png",
      agotado: false
    },
    {
      id: 9,
      nombre: "YARA ELIXIR",
      descripcion:
        "Una fragancia árabe femenina, dulce y sofisticada que envuelve con acordes frutales, flores delicadas y una cremosa base de vainilla y ámbar, dejando una estela elegante y adictiva.",
      categoria: "Árabes",
      genero: "mujer",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Frutal", "Flores delicadas", "Vainilla", "Ámbar"],
      imagen: "img/p_1785942533_4e328588.jpg",
      agotado: false
    },
    {
      id: 8,
      nombre: "SAUVAGE DIOR",
      descripcion:
        "Una fragancia fresca, sofisticada y magnética que combina cítricos vibrantes con maderas elegantes para proyectar seguridad, carácter y distinción durante todo el día.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Cítricos vibrantes", "Maderas elegantes"],
      imagen: "img/p_1785944839_48da0de6.jpg",
      agotado: false
    },
    {
      id: 7,
      nombre: "SILVER MOUNTAIN WATER",
      descripcion:
        "Una fragancia fresca, limpia y refinada que combina cítricos luminosos, té verde y almizcles suaves para ofrecer una sensación de elegancia natural y exclusividad.",
      categoria: "Nicho",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Cítricos luminosos", "Té verde", "Almizcles suaves"],
      imagen: "img/p_1786676740_b84c7b36.png",
      agotado: false
    },
    {
      id: 5,
      nombre: "CLUB DE NUIT INTENSE MAN",
      descripcion:
        "Una fragancia intensa, elegante y extremadamente masculina que combina cítricos vibrantes, frutas frescas y maderas ahumadas para ofrecer una presencia poderosa y sofisticada.",
      categoria: "Diseñador",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Cítricos vibrantes", "Frutas frescas", "Maderas ahumadas"],
      imagen: "img/p_1785942364_16dd24ef.jpg",
      agotado: false
    },
    {
      id: 4,
      nombre: "MANDARIN SKY",
      descripcion:
        "Armaf Odyssey Mandarin Sky es un perfume masculino vibrante y seductor que fusiona la frescura chispeante de la mandarina con la calidez adictiva del caramelo y el haba tonka.",
      categoria: "Árabes",
      genero: "hombre",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Mandarina", "Caramelo", "Haba tonka"],
      imagen: "img/p_1786287238_8008ad93.png",
      agotado: false
    },
    {
      id: 3,
      nombre: "XERJOFF NAXOS",
      descripcion: "Ícono nicho de la perfumería italiana.",
      categoria: "Nicho",
      genero: "unisex",
      precio: 35000,
      tallas: [{ ml: "50", precio: 35000, stock: null }],
      acordes: ["Miel", "Lavanda", "Tabaco"],
      imagen: "img/p_1786676923_8c41c369.png",
      agotado: true
    }
  ];

  const WIZARD_STEPS = [
    {
      key: "genero",
      multi: false,
      question: "Estás buscando un perfume...",
      hint: "Selecciona una opción para continuar",
      options: [
        { value: "Masculino", label: "Masculino", desc: "", icon: "👨🏻" },
        { value: "Femenino", label: "Femenino", desc: "", icon: "👩🏻" },
        { value: "Unisex", label: "Unisex", desc: "", icon: "🚻" }
      ]
    },
    {
      key: "familias",
      multi: true,
      question: "¿Qué tipo de perfume buscas?",
      hint: "Puedes seleccionar varios",
      options: [
        { value: "Cítrico", label: "Cítrico", desc: "Bergamota, limón, naranja...", icon: "🍋" },
        { value: "Aromático", label: "Aromático", desc: "Salvia, romero, lavanda...", icon: "🌿" },
        { value: "Ámbar", label: "Ámbar", desc: "Envolvente, dulce y resinoso", icon: "🧡" },
        { value: "Especiado", label: "Especiado", desc: "Canela, café, anís...", icon: "☕" },
        { value: "Acuático/marino", label: "Acuático/marino", desc: "Brisa marina, fresco y limpio", icon: "🌊" },
        { value: "Floral", label: "Floral", desc: "Rosa, jazmín, lirio...", icon: "🌷" },
        { value: "Amaderado", label: "Amaderado", desc: "Sándalo, oud, vetiver...", icon: "🪵" },
        { value: "Violeta", label: "Violeta", desc: "Lavanda, violetas...", icon: "🟪" },
        { value: "Atalcado", label: "Atalcado", desc: "Suave, empolvado y elegante", icon: "🤍" },
        { value: "Tabaco", label: "Tabaco", desc: "Hoja de tabaco cálida", icon: "🍂" },
        { value: "Terroso", label: "Terroso", desc: "Profundo, húmedo y natural", icon: "🌧️" },
        { value: "Pachulí", label: "Pachulí", desc: "Terroso, húmedo y exótico", icon: "🌱" },
        { value: "Orientales / árabes", label: "Orientales / árabes", desc: "Ámbar, especias, resinas...", icon: "🪔" },
        { value: "Dulce", label: "Dulce", desc: "Miel, chocolate, praliné...", icon: "🍯" },
        { value: "Almizclado", label: "Almizclado", desc: "Limpio, suave, sensual...", icon: "🐚" },
        { value: "Cuero", label: "Cuero", desc: "Ahumado, seco, carácter", icon: "🐎" },
        { value: "Animálico", label: "Animálico", desc: "Salvaje, sensual, instintivo...", icon: "🦊" },
        { value: "Frutal", label: "Frutal", desc: "Mango, piña, melocotón...", icon: "🍑" }
      ]
    },
    {
      key: "intensidad",
      multi: false,
      question: "¿Cómo te gustaría que fuera la intensidad del perfume?",
      hint: "Elige una opción",
      options: [
        { value: "Baja", label: "Baja", desc: "Discreta y cercana", icon: "✨" },
        { value: "Media", label: "Media", desc: "Equilibrada y presente", icon: "💫" },
        { value: "Fuerte", label: "Fuerte", desc: "Notoria con buena estela", icon: "🔥" },
        { value: "Muy fuerte", label: "Muy fuerte", desc: "Intensa y de alto impacto", icon: "👑" },
        { value: "Me da igual", label: "Me da igual", desc: "Sorpréndeme según el aroma", icon: "🎯" }
      ]
    },
    {
      key: "estacion",
      multi: false,
      question: "¿Para alguna estación en concreto?",
      hint: "Selecciona el clima o temporada",
      options: [
        { value: "Entretiempo", label: "Entretiempo", desc: "Primavera y otoño", icon: "💐" },
        { value: "Verano", label: "Verano", desc: "Días cálidos y soleados", icon: "☀️" },
        { value: "Invierno", label: "Invierno", desc: "Climas frescos o fríos", icon: "❄️" },
        { value: "Polivalente", label: "Polivalente", desc: "Todo el año sin límites", icon: "💯" }
      ]
    },
    {
      key: "momentoDia",
      multi: false,
      question: "¿Para día/noche?",
      hint: "Último paso para elegir tu perfume ideal",
      options: [
        { value: "Día", label: "Día", desc: "Oficina, trabajo, diario...", icon: "☀️" },
        { value: "Noche", label: "Noche", desc: "Salidas, reuniones importantes...", icon: "🌙" },
        { value: "Indiferente/ambos", label: "Indiferente/ambos", desc: "Día y noche", icon: "🔄" }
      ]
    }
  ];

  function formatMoneyCOP(amount) {
    const n = Number(amount || 0);
    return "$ " + n.toLocaleString("es-CO");
  }

  function normalizeGenderChoice(rawVal) {
    const g = String(rawVal || "").trim().toLowerCase();
    if (g.includes("masc") || g.includes("hombre") || g === "m") return "hombre";
    if (g.includes("fem") || g.includes("mujer") || g === "f") return "mujer";
    if (g.includes("unisex")) return "unisex";
    return "";
  }

  function extractNotesFromDescription(desc) {
    const d = String(desc || "").toLowerCase();
    const candidates = [
      ["cítricos", "Cítricos"],
      ["bergamota", "Bergamota"],
      ["limón", "Limón"],
      ["mandarina", "Mandarina"],
      ["naranja", "Naranja"],
      ["yuzu", "Yuzu"],
      ["té verde", "Té verde"],
      ["té negro", "Té negro"],
      ["jengibre", "Jengibre"],
      ["canela", "Canela"],
      ["vainilla", "Vainilla"],
      ["ámbar", "Ámbar"],
      ["oud", "Oud"],
      ["maderas", "Maderas"],
      ["vetiver", "Vetiver"],
      ["sándalo", "Sándalo"],
      ["pachulí", "Pachulí"],
      ["almizcle", "Almizcle"],
      ["coco", "Coco"],
      ["piña", "Piña"],
      ["mango", "Mango"],
      ["maracuyá", "Maracuyá"],
      ["café", "Café"],
      ["lavanda", "Lavanda"]
    ];
    return candidates.filter(([k]) => d.includes(k)).map(([, label]) => label).slice(0, 4);
  }

  function normalizeCatalogItems(rawList) {
    if (!Array.isArray(rawList)) return [];
    return rawList.map((p, idx) => {
      const presentations =
        Array.isArray(p.tallas) && p.tallas.length
          ? p.tallas.map((t) => ({
              ml: /ml$/i.test(String(t.ml || "").trim())
                ? String(t.ml).trim()
                : `${String(t.ml || "50").trim()} ml`,
              precio: Number(t.precio ?? p.precio ?? 35000)
            }))
          : Array.isArray(p.presentaciones) && p.presentaciones.length
            ? p.presentaciones
            : [{ ml: "50 ml", precio: Number(p.precio ?? p.precioBase ?? 35000) }];

      const basePrice = Number(presentations[0]?.precio ?? p.precio ?? p.precioBase ?? 35000);
      const explicitNotes = Array.isArray(p.acordes) ? p.acordes.filter(Boolean) : [];
      const notes = explicitNotes.length
        ? explicitNotes
        : extractNotesFromDescription(p.descripcion);

      return {
        id: String(p.id ?? p.nombre ?? idx + 1),
        nombre: String(p.nombre || "Fragancia").trim(),
        categoria: String(p.categoria || "Perfumería").trim(),
        genero: normalizeGenderChoice(p.genero) || "unisex",
        agotado: Boolean(p.agotado),
        precioBase: basePrice,
        presentaciones: presentations,
        acordes: notes,
        descripcion: String(p.descripcion || "").trim(),
        imagen: String(p.imagen || p.imagen_acordes || "img/logo8.png").trim()
      };
    });
  }

  async function loadLiveCatalog() {
    const paths = [
      `productos.json?v=${Date.now()}`,
      `./productos.json?v=${Date.now()}`,
      `/productos.json?v=${Date.now()}`
    ];

    for (const url of paths) {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data)
            ? data
            : Array.isArray(data?.productos)
              ? data.productos
              : Array.isArray(data?.items)
                ? data.items
                : [];
          if (list.length) return normalizeCatalogItems(list);
        }
      } catch (_) {}
    }

    if (Array.isArray(window.PRODUCTOS_RESPALDO) && window.PRODUCTOS_RESPALDO.length) {
      return normalizeCatalogItems(window.PRODUCTOS_RESPALDO);
    }

    return normalizeCatalogItems(CATALOGO_REAL_NUIT);
  }

  function scoreSingleRecommendation(catalog, answers, extraNote = "", excludeIds = []) {
    const allAvailable = catalog.filter((item) => !item.agotado);
    const filteredExcl = allAvailable.filter((item) => !excludeIds.includes(String(item.id)));
    const sourceList = filteredExcl.length ? filteredExcl : allAvailable;

    if (!sourceList.length) return [];

    const chosenGender = normalizeGenderChoice(answers.genero || extraNote);

    let pool = sourceList;
    if (chosenGender === "hombre" || chosenGender === "mujer") {
      const exact = sourceList.filter((item) => item.genero === chosenGender);
      const unisex = sourceList.filter((item) => item.genero === "unisex");
      if (exact.length >= 1) {
        pool = exact;
      } else if (unisex.length >= 1) {
        pool = unisex;
      }
    } else if (chosenGender === "unisex") {
      const unisex = sourceList.filter((item) => item.genero === "unisex");
      if (unisex.length >= 1) pool = unisex;
    }

    const families = Array.isArray(answers.familias) ? answers.familias : [];
    const tokens = [
      ...families,
      answers.intensidad,
      answers.estacion,
      answers.momentoDia,
      extraNote
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .split(/[\s,·.;:/()]+/)
      .filter((w) => w.length >= 3);

    const scored = pool.map((item) => {
      const haystack = [
        item.nombre,
        item.categoria,
        item.genero,
        item.descripcion,
        ...(item.acordes || [])
      ]
        .join(" ")
        .toLowerCase();

      let score = 0;
      if (chosenGender && item.genero === chosenGender) score += 8;
      else if ((chosenGender === "hombre" || chosenGender === "mujer") && item.genero === "unisex") {
        score += 2;
      }

      for (const tk of tokens) {
        if (haystack.includes(tk)) score += 3;
      }

      if (tokens.some((t) => ["árabe", "arabe", "orientales", "oud", "ámbar", "ambar"].includes(t))) {
        if (
          item.categoria.toLowerCase().includes("árabe") ||
          haystack.includes("oud") ||
          haystack.includes("ámbar") ||
          haystack.includes("oriental")
        ) {
          score += 4;
        }
      }
      if (
        tokens.some((t) =>
          ["cítrico", "citrico", "verano", "día", "dia", "acuático", "marino", "fresco"].includes(t)
        )
      ) {
        if (
          haystack.includes("cítric") ||
          haystack.includes("bergam") ||
          haystack.includes("fresc") ||
          haystack.includes("té") ||
          haystack.includes("mandarina") ||
          haystack.includes("limón")
        ) {
          score += 4;
        }
      }
      if (
        tokens.some((t) =>
          ["dulce", "frutal", "floral", "atalcado", "vainilla"].includes(t)
        )
      ) {
        if (
          haystack.includes("vainilla") ||
          haystack.includes("dulce") ||
          haystack.includes("frutal") ||
          haystack.includes("floral") ||
          haystack.includes("caramelo")
        ) {
          score += 4;
        }
      }

      const acordesTxt = item.acordes.length
        ? item.acordes.slice(0, 3).join(", ")
        : item.categoria;
      const famTxt = families.length ? families.join(", ") : "tu perfil";
      const motivo = `Disponible en nuestro catálogo para tu perfil (${
        answers.genero || "Unisex"
      }), estilo ${famTxt}, estación ${answers.estacion || "polivalente"} y momento ${
        answers.momentoDia || "día/noche"
      }. Notas destacadas: ${acordesTxt}.`;

      const intensidadTxt = answers.intensidad || "";
      const duracionEstimada =
        intensidadTxt.includes("Muy fuerte") || item.categoria.toLowerCase().includes("nicho")
          ? "8–12 hrs"
          : intensidadTxt.includes("Baja")
            ? "4–6 hrs"
            : "6–9 hrs";

      const proyeccionEstimada =
        intensidadTxt.includes("Muy fuerte") || intensidadTxt.includes("Fuerte")
          ? "Alta"
          : intensidadTxt.includes("Baja")
            ? "Suave a moderada"
            : "Moderada a alta";

      return {
        product: item,
        score,
        duracionEstimada,
        proyeccionEstimada,
        motivo
      };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 1);
  }

  function avatarVisualMarkup(size = 54) {
    return `
      <span class="nsai-avatar-media" style="width:${size}px;height:${size}px;">
        <img
          src="${AVATAR_IMAGE_URL}"
          alt="Asesor NUIT SCENT AI"
          class="nsai-avatar-photo"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        />
        <svg class="nsai-avatar-svg" viewBox="0 0 64 64" width="${size}" height="${size}" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="nsaiGoldGrad" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F3D97E"/>
              <stop offset="50%" stop-color="#D4AF37"/>
              <stop offset="100%" stop-color="#9E7918"/>
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="30" fill="#121216" stroke="url(#nsaiGoldGrad)" stroke-width="1.6"/>
          <path d="M14 57C15.5 46.5 22.5 42 32 42C41.5 42 48.5 46.5 50 57" fill="#1B1B22" stroke="url(#nsaiGoldGrad)" stroke-width="1.4"/>
          <path d="M22 25C22 18.8 26.4 14.5 32 14.5C37.6 14.5 42 18.8 42 25V27.5C42 33.2 37.6 37.5 32 37.5C26.4 37.5 22 33.2 22 27.5V25Z" fill="#F1D5B8"/>
          <path d="M21 25C20.5 17 25.5 11.5 33 11.5C39.5 11.5 43.5 16 43 24.5C41.2 20.5 38.5 18.5 34.5 18.5C29.5 18.5 25.5 20.2 21 25Z" fill="#0B0B0E" stroke="url(#nsaiGoldGrad)" stroke-width="1"/>
        </svg>
      </span>
    `;
  }

  class NuitScentAI {
    constructor() {
      this.catalog = normalizeCatalogItems(CATALOGO_REAL_NUIT);
      this.isOpen = false;
      this.isBusy = false;
      this.state = this.loadState();
      this.buildDOM();
      this.bindEvents();
      this.initData();
    }

    loadState() {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed.stepIndex === "number" && parsed.answers) {
            return {
              stepIndex: Math.min(Math.max(0, parsed.stepIndex), WIZARD_STEPS.length - 1),
              direction: "forward",
              answers: {
                genero: parsed.answers.genero || "",
                familias: Array.isArray(parsed.answers.familias) ? parsed.answers.familias : [],
                intensidad: parsed.answers.intensidad || "",
                estacion: parsed.answers.estacion || "",
                momentoDia: parsed.answers.momentoDia || "",
                notaLibre: parsed.answers.notaLibre || ""
              },
              completed: Boolean(parsed.completed),
              replyText: parsed.replyText || "",
              recommendations: []
            };
          }
        }
      } catch (_) {}

      return {
        stepIndex: 0,
        direction: "forward",
        answers: {
          genero: "",
          familias: [],
          intensidad: "",
          estacion: "",
          momentoDia: "",
          notaLibre: ""
        },
        completed: false,
        replyText: "",
        recommendations: []
      };
    }

    saveState() {
      try {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            stepIndex: this.state.stepIndex,
            answers: this.state.answers,
            completed: this.state.completed,
            replyText: this.state.replyText,
            recommendations: []
          })
        );
      } catch (_) {}
    }

    async initData() {
      this.catalog = await loadLiveCatalog();
      if (this.state.completed && !this.state.recommendations.length) {
        this.state.recommendations = scoreSingleRecommendation(
          this.catalog,
          this.state.answers,
          this.state.answers.notaLibre
        );
      }
      this.render(false);
    }

    buildDOM() {
      this.root = document.createElement("div");
      this.root.className = "nsai-root";
      this.root.innerHTML = `
        <div class="nsai-launcher-wrap" id="nsaiLauncher">
          <div class="nsai-welcome-bubble" id="nsaiWelcomeBubble" role="button" tabindex="0">
            <strong>NUIT SCENT AI</strong>
            Encuentra tu fragancia ideal con NUIT AI
          </div>
          <button type="button" class="nsai-avatar-btn" id="nsaiOpenBtn" aria-label="Abrir NUIT SCENT AI">
            <span class="nsai-pulse-indicator" aria-hidden="true"></span>
            ${avatarVisualMarkup(56)}
          </button>
        </div>

        <section class="nsai-window" id="nsaiWindow" aria-label="Asesor virtual NUIT SCENT AI" aria-hidden="true">
          <header class="nsai-header">
            <div class="nsai-advisor-meta">
              <div class="nsai-mini-avatar">${avatarVisualMarkup(36)}</div>
              <div class="nsai-title-group">
                <h3>NUIT SCENT AI</h3>
                <div class="nsai-status">
                  <span class="nsai-status-dot"></span>
                  <span id="nsaiStepCounter">Pregunta 1 / ${WIZARD_STEPS.length}</span>
                </div>
              </div>
            </div>
            <div class="nsai-header-actions">
              <button type="button" class="nsai-icon-btn" id="nsaiResetBtn" title="Reiniciar cuestionario" aria-label="Reiniciar cuestionario">↺</button>
              <button type="button" class="nsai-icon-btn" id="nsaiCloseBtn" title="Minimizar" aria-label="Minimizar">✕</button>
            </div>
          </header>

          <div class="nsai-progress-wrap">
            <div class="nsai-progress-track">
              <div class="nsai-progress-fill" id="nsaiProgressFill" style="width: 20%;"></div>
            </div>
            <span class="nsai-progress-pct" id="nsaiProgressPct">20%</span>
          </div>

          <div class="nsai-stage" id="nsaiStage" aria-live="polite"></div>

          <form class="nsai-form" id="nsaiForm">
            <input
              type="text"
              class="nsai-input"
              id="nsaiInput"
              placeholder="Opcional: escribe una nota o perfume que te guste..."
              autocomplete="off"
            />
            <button type="submit" class="nsai-send-btn" aria-label="Aplicar preferencia">➤</button>
          </form>
        </section>
      `;

      document.body.appendChild(this.root);

      this.launcherEl = this.root.querySelector("#nsaiLauncher");
      this.bubbleEl = this.root.querySelector("#nsaiWelcomeBubble");
      this.openBtn = this.root.querySelector("#nsaiOpenBtn");
      this.windowEl = this.root.querySelector("#nsaiWindow");
      this.closeBtn = this.root.querySelector("#nsaiCloseBtn");
      this.resetBtn = this.root.querySelector("#nsaiResetBtn");
      this.stepCounterEl = this.root.querySelector("#nsaiStepCounter");
      this.progressFillEl = this.root.querySelector("#nsaiProgressFill");
      this.progressPctEl = this.root.querySelector("#nsaiProgressPct");
      this.stageEl = this.root.querySelector("#nsaiStage");
      this.formEl = this.root.querySelector("#nsaiForm");
      this.inputEl = this.root.querySelector("#nsaiInput");
    }

    toggleWindow(open) {
      this.isOpen = typeof open === "boolean" ? open : !this.isOpen;
      this.windowEl.classList.toggle("is-open", this.isOpen);
      this.windowEl.setAttribute("aria-hidden", String(!this.isOpen));
      this.launcherEl.style.display = this.isOpen ? "none" : "flex";
      if (this.isOpen) {
        this.render(false);
      }
    }

    resetQuiz() {
      sessionStorage.removeItem(STORAGE_KEY);
      this.isBusy = false;
      this.state = {
        stepIndex: 0,
        direction: "forward",
        answers: {
          genero: "",
          familias: [],
          intensidad: "",
          estacion: "",
          momentoDia: "",
          notaLibre: ""
        },
        completed: false,
        replyText: "",
        recommendations: []
      };
      this.saveState();
      this.render(true);
    }

    focusProductInStore(productId) {
      this.toggleWindow(false);
      const target = document.querySelector(`[data-product-id="${productId}"]`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.classList.add("is-highlighted");
        setTimeout(() => target.classList.remove("is-highlighted"), 1800);
        return;
      }

      const catalogSection = document.getElementById("catalogo");
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: "smooth" });
      }
    }

    isOptionSelected(step, optValue) {
      const current = this.state.answers[step.key];
      if (step.multi) {
        return Array.isArray(current) && current.includes(optValue);
      }
      return current === optValue;
    }

    canProceedCurrentStep() {
      const step = WIZARD_STEPS[this.state.stepIndex];
      if (!step) return true;
      const val = this.state.answers[step.key];
      if (step.multi) return Array.isArray(val) && val.length > 0;
      return Boolean(String(val || "").trim());
    }

    selectOption(optValue) {
      if (this.isBusy || this.state.completed) return;
      const step = WIZARD_STEPS[this.state.stepIndex];
      if (!step) return;

      if (step.multi) {
        const list = Array.isArray(this.state.answers.familias)
          ? [...this.state.answers.familias]
          : [];
        const idx = list.indexOf(optValue);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(optValue);
        this.state.answers.familias = list;
        this.saveState();
        this.render(false);
        return;
      }

      this.state.answers[step.key] = optValue;
      this.saveState();

      if (this.state.stepIndex < WIZARD_STEPS.length - 1) {
        this.state.direction = "forward";
        this.state.stepIndex += 1;
        this.saveState();
        this.render(true);
      } else {
        this.render(false);
      }
    }

    goBack() {
      if (this.isBusy) return;
      if (this.state.completed) {
        this.state.completed = false;
        this.state.direction = "backward";
        this.state.stepIndex = WIZARD_STEPS.length - 1;
        this.saveState();
        this.render(true);
        return;
      }
      if (this.state.stepIndex > 0) {
        this.state.direction = "backward";
        this.state.stepIndex -= 1;
        this.saveState();
        this.render(true);
      }
    }

    async handleNextOrFinish(excludeIds = []) {
      if (this.isBusy) return;

      if (this.state.stepIndex < WIZARD_STEPS.length - 1) {
        if (!this.canProceedCurrentStep()) return;
        this.state.direction = "forward";
        this.state.stepIndex += 1;
        this.saveState();
        this.render(true);
        return;
      }

      if (!this.state.answers.momentoDia) {
        this.state.answers.momentoDia = "Indiferente/ambos";
      }

      this.isBusy = true;
      this.state.completed = true;
      this.state.direction = "forward";
      this.state.replyText = "Buscando el perfume disponible ideal para tu perfil...";
      this.state.recommendations = [];
      this.saveState();
      this.render(true);

      try {
        if (!this.catalog.length) {
          this.catalog = await loadLiveCatalog();
        }

        const localBest = scoreSingleRecommendation(
          this.catalog,
          this.state.answers,
          this.state.answers.notaLibre,
          excludeIds
        );

        const summaryPrompt = [
          `Género: ${this.state.answers.genero || "Masculino"}`,
          `Familias olfativas: ${(this.state.answers.familias || []).join(", ") || "Cítrico"}`,
          `Intensidad: ${this.state.answers.intensidad || "Fuerte"}`,
          `Estación: ${this.state.answers.estacion || "Verano"}`,
          `Momento: ${this.state.answers.momentoDia || "Día"}`,
          this.state.answers.notaLibre ? `Nota adicional: ${this.state.answers.notaLibre}` : "",
          "Recomienda únicamente 1 perfume disponible del catálogo."
        ]
          .filter(Boolean)
          .join(" | ");

        let aiRec = null;
        let aiReply = "";

        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 5000);

          const res = await fetch(ENDPOINT_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              messages: [{ role: "user", content: summaryPrompt }],
              profile: {
                genero: this.state.answers.genero || "Masculino",
                generoNormalizado: normalizeGenderChoice(this.state.answers.genero),
                familia: (this.state.answers.familias || []).join(", "),
                clima: this.state.answers.estacion,
                ocasionHorario: this.state.answers.momentoDia,
                intensidad: this.state.answers.intensidad,
                notaLibre: this.state.answers.notaLibre
              },
              catalog: this.catalog
            })
          });

          clearTimeout(timer);

          if (res.ok) {
            const data = await res.json();
            const available = this.catalog.filter(
              (p) => !p.agotado && !excludeIds.includes(String(p.id))
            );
            const chosenGender = normalizeGenderChoice(this.state.answers.genero);
            const matchesGender = (prod) => {
              if (chosenGender === "hombre") {
                return prod.genero === "hombre" || prod.genero === "unisex";
              }
              if (chosenGender === "mujer") {
                return prod.genero === "mujer" || prod.genero === "unisex";
              }
              if (chosenGender === "unisex") return prod.genero === "unisex";
              return true;
            };

            const byId = new Map(available.map((p) => [String(p.id), p]));
            if (Array.isArray(data?.recommendations)) {
              for (const rec of data.recommendations) {
                const match = byId.get(String(rec.id));
                if (match && matchesGender(match)) {
                  aiRec = {
                    product: match,
                    duracionEstimada: rec.duracionEstimada || "6–9 hrs",
                    proyeccionEstimada: rec.proyeccionEstimada || "Moderada a alta",
                    motivo: rec.motivo || "Seleccionada según tus respuestas y disponibilidad."
                  };
                  break;
                }
              }
            }

            if (data && !data.useFallback && String(data.reply || "").trim()) {
              aiReply = String(data.reply).trim();
            }
          }
        } catch (_) {}

        const finalRec = aiRec || localBest[0] || null;
        this.state.replyText =
          aiReply || "Este es el perfume disponible que mejor se adapta a tus respuestas:";
        this.state.recommendations = finalRec ? [finalRec] : [];
      } finally {
        this.isBusy = false;
        this.saveState();
        this.render(true);
      }
    }

    updateProgressUI() {
      const total = WIZARD_STEPS.length;
      if (this.state.completed) {
        this.stepCounterEl.textContent = `Recomendación · ${total} / ${total}`;
        this.progressFillEl.style.width = "100%";
        this.progressPctEl.textContent = "100%";
        return;
      }

      const currentNum = this.state.stepIndex + 1;
      const pct = Math.round((currentNum / total) * 100);
      this.stepCounterEl.textContent = `Pregunta ${currentNum} / ${total}`;
      this.progressFillEl.style.width = `${pct}%`;
      this.progressPctEl.textContent = `${pct}%`;
    }

    render(animateStep = true) {
      try {
        this.updateProgressUI();
        this.stageEl.innerHTML = "";

        const panel = document.createElement("div");
        const animClass = animateStep
          ? this.state.direction === "backward"
            ? "nsai-panel--enter-back"
            : "nsai-panel--enter"
          : "";
        panel.className = `nsai-panel ${animClass}`.trim();

        if (this.state.completed) {
          const badges = [
            this.state.answers.genero,
            ...(this.state.answers.familias || []),
            this.state.answers.intensidad,
            this.state.answers.estacion,
            this.state.answers.momentoDia
          ].filter(Boolean);

          panel.innerHTML = `
            <div class="nsai-top-nav">
              <button type="button" class="nsai-back-btn" id="nsaiBackBtn">← Atrás</button>
              <button type="button" class="nsai-link-reset" id="nsaiRestartInline">Repetir test</button>
            </div>
            <h4 class="nsai-question">Tu perfume recomendado</h4>
            <p class="nsai-reply-summary">${this.state.replyText}</p>
            <div class="nsai-summary-tags">
              ${badges.map((b) => `<span class="nsai-tag-pill">${b}</span>`).join("")}
            </div>
            <div class="nsai-recs" id="nsaiRecsContainer"></div>
            <div class="nsai-footer-action">
              <button type="button" class="nsai-btn-ghost" id="nsaiAnotherOneBtn" style="width:100%;padding:9px 12px;">
                Sugerirme otro perfume disponible
              </button>
            </div>
          `;

          this.stageEl.appendChild(panel);
          panel.querySelector("#nsaiBackBtn")?.addEventListener("click", () => this.goBack());
          panel.querySelector("#nsaiRestartInline")?.addEventListener("click", () => this.resetQuiz());

          const recsContainer = panel.querySelector("#nsaiRecsContainer");
          const rec = this.state.recommendations[0];

          if (this.isBusy) {
            recsContainer.innerHTML = `<p class="nsai-reply-summary">Analizando el catálogo disponible...</p>`;
          } else if (rec && rec.product) {
            const prod = rec.product;
            const firstPres = prod.presentaciones?.[0] || { ml: "50 ml", precio: prod.precioBase };
            const notas =
              Array.isArray(prod.acordes) && prod.acordes.length
                ? prod.acordes.join(" · ")
                : prod.categoria;

            const card = document.createElement("article");
            card.className = "nsai-rec-card nsai-rec-card--single";
            card.innerHTML = `
              <img src="${prod.imagen}" alt="${prod.nombre}" class="nsai-rec-card__img" loading="lazy" />
              <div>
                <div class="nsai-rec-card__top">
                  <h4 class="nsai-rec-card__name">${prod.nombre}</h4>
                  <span class="nsai-rec-card__price">${formatMoneyCOP(firstPres.precio)}</span>
                </div>
                <div class="nsai-rec-card__meta">
                  ${prod.categoria} · ${prod.genero} · ${firstPres.ml} · Disponible
                </div>
                <div class="nsai-rec-card__specs">
                  <strong>Notas:</strong> ${notas}<br/>
                  <strong>Duración:</strong> ${rec.duracionEstimada} · <strong>Proyección:</strong> ${rec.proyeccionEstimada}
                </div>
                <p class="nsai-rec-card__reason">${rec.motivo}</p>
                <div class="nsai-rec-card__actions">
                  <button type="button" class="nsai-btn-gold" data-action="view">Ver fragancia</button>
                  <button type="button" class="nsai-btn-ghost" data-action="bag">Agregar a la bolsa</button>
                </div>
              </div>
            `;

            card.querySelector('[data-action="view"]')?.addEventListener("click", () => {
              this.focusProductInStore(prod.id);
            });

            card.querySelector('[data-action="bag"]')?.addEventListener("click", () => {
              if (typeof window.addToCart === "function") {
                window.addToCart(prod, firstPres);
                this.toggleWindow(false);
              } else {
                this.focusProductInStore(prod.id);
              }
            });

            recsContainer.appendChild(card);

            panel.querySelector("#nsaiAnotherOneBtn")?.addEventListener("click", () => {
              this.state.completed = false;
              this.state.stepIndex = WIZARD_STEPS.length - 1;
              this.handleNextOrFinish([String(prod.id)]);
            });
          }

          this.stageEl.scrollTop = 0;
          return;
        }

        const step = WIZARD_STEPS[this.state.stepIndex];
        const isLast = this.state.stepIndex === WIZARD_STEPS.length - 1;
        const canGoNext = isLast ? true : this.canProceedCurrentStep();

        panel.innerHTML = `
          <div class="nsai-top-nav">
            <button
              type="button"
              class="nsai-back-btn"
              id="nsaiBackBtn"
              ${this.state.stepIndex === 0 ? "disabled" : ""}
            >← Atrás</button>
            <span class="nsai-step-badge">${step.multi ? "Selección múltiple" : "Selección única"}</span>
          </div>

          <h4 class="nsai-question">${step.question}</h4>
          <p class="nsai-hint">${step.hint}</p>

          <div class="nsai-choice-grid ${step.multi ? "nsai-choice-grid--compact" : ""}" id="nsaiChoiceGrid"></div>

          <div class="nsai-footer-action">
            <button
              type="button"
              class="nsai-primary-btn"
              id="nsaiNextBtn"
              ${canGoNext ? "" : "disabled"}
            >
              ${isLast ? "Finalizar" : "Siguiente pregunta"}
            </button>
          </div>
        `;

        this.stageEl.appendChild(panel);

        panel.querySelector("#nsaiBackBtn")?.addEventListener("click", () => this.goBack());
        panel.querySelector("#nsaiNextBtn")?.addEventListener("click", () => this.handleNextOrFinish());

        const grid = panel.querySelector("#nsaiChoiceGrid");
        step.options.forEach((opt, index) => {
          const selected = this.isOptionSelected(step, opt.value);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `nsai-choice-card ${selected ? "is-selected" : ""}`;
          btn.style.animationDelay = `${Math.min(index * 26, 260)}ms`;
          btn.innerHTML = `
            <span class="nsai-choice-indicator ${step.multi ? "is-check" : "is-radio"}"></span>
            <span class="nsai-choice-text">
              <span class="nsai-choice-label">${opt.label}</span>
              ${opt.desc ? `<span class="nsai-choice-desc">${opt.desc}</span>` : ""}
            </span>
            <span class="nsai-choice-icon" aria-hidden="true">${opt.icon}</span>
          `;

          btn.addEventListener("click", () => {
            this.selectOption(opt.value);
          });

          grid.appendChild(btn);
        });

        this.stageEl.scrollTop = 0;
      } catch (e) {
        console.error("Error renderizando NUIT SCENT AI:", e);
      }
    }

    bindEvents() {
      this.openBtn?.addEventListener("click", () => this.toggleWindow(true));
      this.bubbleEl?.addEventListener("click", () => this.toggleWindow(true));
      this.bubbleEl?.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.toggleWindow(true);
        }
      });
      this.closeBtn?.addEventListener("click", () => this.toggleWindow(false));
      this.resetBtn?.addEventListener("click", () => this.resetQuiz());

      this.formEl?.addEventListener("submit", (e) => {
        e.preventDefault();
        const note = String(this.inputEl?.value || "").trim();
        this.state.answers.notaLibre = note;
        this.saveState();
        if (note && this.state.completed) {
          this.handleNextOrFinish();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      window.nuitScentAI = new NuitScentAI();
    });
  } else {
    window.nuitScentAI = new NuitScentAI();
  }
})();