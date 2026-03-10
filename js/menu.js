
const products_list = [
  {
    id: "001",
    brand: "ASUS",
    description: "Tarjeta de Video ASUS DUAL NVIDIA GeForce RTX 5060 Ti OC Edition, 16GB GDDR7, 128-bit, PCI-e 5.0",
    category: "Hardware",
    subcategory: "Tarjetas de video",
    longDescription: "La ASUS Dual NVIDIA GeForce RTX 5060 Ti OC Edition es una tarjeta gráfica diseñada para usuarios que buscan un equilibrio ideal entre potencia, eficiencia y tamaño compacto. Pensada tanto para gamers exigentes como para creadores de contenido, esta GPU incorpora la arquitectura NVIDIA de última generación, permitiendo un rendimiento sobresaliente en juegos modernos, aplicaciones de diseño 3D, edición de video y tareas de renderizado acelerado por GPU. Su capacidad para manejar resoluciones altas y configuraciones gráficas avanzadas la convierte en una excelente opción para sistemas gaming de gama media-alta. \
    El sistema de refrigeración Dual Fan de ASUS ha sido optimizado para mantener temperaturas estables incluso bajo cargas intensas, asegurando un funcionamiento silencioso y prolongando la vida útil del componente. Gracias a su diseño robusto y componentes de alta calidad, esta tarjeta es capaz de sostener sesiones largas de juego sin caídas de rendimiento ni sobrecalentamientos. Además, su versión OC viene con frecuencias optimizadas de fábrica, entregando un extra de potencia sin necesidad de configuraciones manuales. \
    La compatibilidad con tecnologías modernas como Ray Tracing y DLSS permite disfrutar de gráficos más realistas, sombras precisas y un mejor rendimiento general mediante escalado inteligente. Esto se traduce en una experiencia visual mucho más inmersiva, especialmente en títulos AAA actuales. La ASUS Dual RTX 5060 Ti también ofrece múltiples opciones de conectividad, facilitando el uso de monitores de alta resolución y altas tasas de refresco. En conjunto, es una tarjeta gráfica confiable, potente y preparada para el futuro, ideal para quienes desean actualizar su PC y mantenerse vigentes por varios años.",
    price: 609990,
    specifications: {
      Arquitectura: "NVIDIA RTX",
      Memoria: "8 GB GDDR7",
      Interfaz: "PCI Express 4.0",
      ResoluciónMáxima: "7680 x 4320",
      Refrigeración: "Dual Fan",
      Tecnologías: "Ray Tracing, DLSS",
      Conectores: "HDMI, DisplayPort",
      Consumo: "220 W"
    },
    image: "../img/products/ASUS DUAL 5060 ti",
    discount: 24
  },
  {
    id: "002",
    brand: "AMD",
    description: "Procesador AMD Ryzen 5 7600, AM5, 3.8 GHz (hasta 5.1 GHz), Caché 32MB, 6 Núcleos, 65W",
    category: "Hardware",
    subcategory: "Procesadores",
    longDescription: "El AMD Ryzen 5 7600 es un procesador de alto rendimiento desarrollado para ofrecer una experiencia sobresaliente tanto en gaming como en productividad. Basado en la arquitectura Zen 4, este CPU representa un salto importante en eficiencia energética, potencia de cálculo y compatibilidad con tecnologías modernas. Gracias a su proceso de fabricación de 5 nanómetros, el Ryzen 5 7600 logra un excelente equilibrio entre consumo energético y rendimiento bruto, siendo ideal para equipos de escritorio modernos. \
    Con sus 6 núcleos y 12 hilos, este procesador es capaz de manejar múltiples tareas simultáneamente sin esfuerzo, desde juegos exigentes hasta edición de video, programación y uso intensivo de aplicaciones profesionales. Su alta frecuencia base y su capacidad de alcanzar velocidades turbo elevadas permiten tiempos de respuesta rápidos y un desempeño fluido incluso en escenarios de alta carga. Esto se traduce en una experiencia ágil tanto para usuarios gamers como para creadores de contenido. \
    El Ryzen 5 7600 utiliza el socket AM5, lo que garantiza compatibilidad con placas madre de nueva generación y soporte para tecnologías como memoria DDR5 y PCI Express 5.0. Además, incorpora gráficos integrados basados en RDNA 2, lo que permite utilizar el sistema sin una tarjeta gráfica dedicada para tareas básicas o como solución temporal. Este procesador es una opción ideal para quienes buscan un CPU moderno, potente y preparado para futuras actualizaciones, ofreciendo una base sólida para cualquier PC de alto rendimiento.",
    price: 214990,
    specifications: {
      Frecuencia: "3800 MHz",
      "Frecuencia turbo máxima": "5100 MHz",
      Núcleos: 6,
      Hilos: 12,
      Caché: "6 x 1MB L2 / 32MB L3",
      Socket: "AM5",
      Núcleo: "AMD Raphael (Zen 4)",
      "Proceso de manufactura": "5 nm",
      "Gráficos integrados": "RDNA 2"
    },
    image: "../img/products/RYZEN 7600",
    discount: 39
  },
  {
    id: "003",
    brand: "ASUS",
    description: "Placa Madre ASUS B650M-AYW WiFi, Socket AM5, 2x DDR5, 2x NVMe, Wi-Fi 6, 2.5 GbE, Micro-ATX",
    category: "Hardware",
    subcategory: "Placas madre",
    longDescription: "La ASUS B650M-AYM WiFi es una placa madre diseñada para usuarios que buscan estabilidad, rendimiento y compatibilidad con la nueva generación de procesadores AMD. Construida para el socket AM5, esta motherboard ofrece soporte completo para CPUs Ryzen de última generación, junto con tecnologías modernas que garantizan una experiencia fluida y confiable en cualquier tipo de uso, ya sea gaming, trabajo o creación de contenido. \
    Su diseño compacto en formato micro-ATX la hace ideal para gabinetes de tamaño reducido sin sacrificar funcionalidades esenciales. Incluye soporte para memoria DDR5, lo que permite aprovechar mayores velocidades de transferencia y una mejor eficiencia general del sistema. Además, cuenta con ranuras NVMe que aseguran tiempos de carga rápidos y un acceso veloz a los datos, mejorando significativamente el rendimiento del sistema operativo y las aplicaciones. \
    La conectividad Wi-Fi integrada facilita el acceso a redes inalámbricas estables y rápidas, eliminando la necesidad de adaptadores externos. ASUS ha incorporado componentes de alta calidad y sistemas de protección que aseguran durabilidad y estabilidad eléctrica, incluso bajo cargas prolongadas. Gracias a su BIOS intuitiva y opciones de configuración avanzadas, esta placa madre es adecuada tanto para usuarios principiantes como para entusiastas que desean personalizar su equipo. En resumen, la ASUS B650M-AYM WiFi es una base sólida y moderna para construir un PC potente y preparado para el futuro.",
    price: 134990,
    specifications: {
      Socket: "AM5",
      Chipset: "AMD B650",
      Formato: "Micro-ATX",
      Memoria: "DDR5",
      RanurasRAM: "4",
      Almacenamiento: "NVMe, SATA",
      Conectividad: "Wi-Fi, Ethernet",
      Expansión: "PCI Express"
    },
    image: "../img/products/ASUS B650M-AYM",
    discount: 46
  },
  {
    id: "004",
    brand: "LOGITECH",
    description: "Teclado Gamer Alámbrico Logitech G Pro RGB Mecánico Switch GX Blue Color Negro",
    category: "Periféricos",
    subcategory: "Teclados",
    longDescription: "La ASUS B650M-AYM WiFi es una placa madre diseñada para usuarios que buscan estabilidad, rendimiento y compatibilidad con la nueva generación de procesadores AMD. Construida para el socket AM5, esta motherboard ofrece soporte completo para CPUs Ryzen de última generación, junto con tecnologías modernas que garantizan una experiencia fluida y confiable en cualquier tipo de uso, ya sea gaming, trabajo o creación de contenido \
    Su diseño compacto en formato micro-ATX la hace ideal para gabinetes de tamaño reducido sin sacrificar funcionalidades esenciales. Incluye soporte para memoria DDR5, lo que permite aprovechar mayores velocidades de transferencia y una mejor eficiencia general del sistema. Además, cuenta con ranuras NVMe que aseguran tiempos de carga rápidos y un acceso veloz a los datos, mejorando significativamente el rendimiento del sistema operativo y las aplicaciones \
    La conectividad Wi-Fi integrada facilita el acceso a redes inalámbricas estables y rápidas, eliminando la necesidad de adaptadores externos. ASUS ha incorporado componentes de alta calidad y sistemas de protección que aseguran durabilidad y estabilidad eléctrica, incluso bajo cargas prolongadas. Gracias a su BIOS intuitiva y opciones de configuración avanzadas, esta placa madre es adecuada tanto para usuarios principiantes como para entusiastas que desean personalizar su equipo. En resumen, la ASUS B650M-AYM WiFi es una base sólida y moderna para construir un PC potente y preparado para el futuro.",
    price: 99990,
    specifications: {
      Tipo: "Teclado mecánico",
      Switch: "GX Blue",
      Conectividad: "USB Alámbrico",
      Iluminación: "RGB LIGHTSYNC",
      Formato: "Tenkeyless (TKL)",
      Compatibilidad: "Windows, macOS",
      Uso: "Gaming competitivo"
    },
    image: "../img/products/LOGITECH G PRO",
    discount: 41
  },
  {
    id: "005",
    brand: "MSI",
    description: "Refrigeración Líquida MSI MAG CORELIQUID A15 240, 240mm, Intel y AMD, Negro",
    category: "Hardware",
    subcategory: "Refrigeración",
    longDescription: "La refrigeración líquida MSI MAG CORELIQUID A15 240 ARGB está diseñada para mantener temperaturas óptimas en procesadores de alto rendimiento. Este sistema de enfriamiento ofrece una solución eficiente y silenciosa para usuarios que exigen estabilidad térmica en escenarios de uso intensivo como gaming, overclocking o renderizado prolongado. Su radiador de 240 mm permite una excelente disipación del calor, asegurando un funcionamiento constante incluso bajo cargas elevadas. \
    El diseño de la bomba y los ventiladores ha sido optimizado para maximizar el flujo de aire y reducir el ruido, proporcionando un equilibrio ideal entre rendimiento y comodidad acústica. Además, la iluminación ARGB añade un toque estético moderno al equipo, permitiendo personalizar el aspecto del sistema según el estilo del usuario. La compatibilidad con múltiples sockets facilita su instalación en una amplia variedad de configuraciones. \
    Construida con materiales de alta calidad, la MSI MAG CORELIQUID A15 240 ofrece durabilidad y fiabilidad a largo plazo. Es una excelente opción para quienes desean mantener su CPU en temperaturas seguras sin renunciar a un diseño atractivo y un rendimiento térmico sobresaliente.",
    price: 84990,
    specifications: {
      Tipo: "Refrigeración líquida",
      Radiador: "240 mm",
      Ventiladores: "2 x 120 mm",
      Iluminación: "ARGB",
      Compatibilidad: "Intel y AMD",
      NivelDeRuido: "Bajo",
      UsoRecomendado: "Gaming y alto rendimiento"
    },
    image: "../img/products/MSI MAG CORELIQUID A15",
    discount: 23

  },
  {
    id: "006",
    brand: "HyperX",
    description: "Audífonos Gamer Inalámbricos HyperX Cloud Jet, Wireless 2.4GHz, Bluetooth, PC, PS, Móviles, Negro",
    category: "Periféricos",
    subcategory: "Audífonos",
    longDescription: "El HyperX Cloud Jet Wireless es un headset gaming inalámbrico diseñado para ofrecer comodidad, calidad de audio y libertad de movimiento durante largas sesiones de juego. Pensado tanto para jugadores casuales como competitivos, este modelo combina un diseño liviano con materiales resistentes, permitiendo un uso prolongado sin generar fatiga. Su conectividad inalámbrica de 2.4 GHz garantiza una transmisión estable y de baja latencia, ideal para juegos donde la sincronización del sonido es clave. \
    La calidad de audio del HyperX Cloud Jet está optimizada para gaming, proporcionando un sonido claro y equilibrado que permite identificar con precisión pasos, disparos y efectos ambientales. Esto mejora la inmersión y otorga una ventaja competitiva en títulos de acción y shooters. Sus almohadillas acolchadas ofrecen un ajuste cómodo y un buen aislamiento pasivo del ruido, ayudando a mantener la concentración durante el juego. \
    El micrófono integrado asegura una comunicación clara con compañeros de equipo, siendo adecuado tanto para partidas online como para llamadas de voz. Además, su batería de larga duración permite varias horas de uso continuo sin interrupciones, eliminando la preocupación de recargar constantemente. En conjunto, el HyperX Cloud Jet Wireless es una excelente opción para quienes buscan un headset inalámbrico confiable, cómodo y con buen rendimiento de audio para gaming y uso diario.",
    price: 42990,
    specifications: {
      Tipo: "Audífonos inalámbricos",
      Conectividad: "2.4 GHz Wireless",
      Micrófono: "Integrado",
      Autonomía: "Larga duración",
      Sonido: "Estéreo",
      Compatibilidad: "PC, Consolas",
      Uso: "Gaming"
    },
    image: "../img/products/HYPERX CLOUD JET",
    discount: 52
  },
  {
    id: "007",
    brand: "CORSAIR",
    description: "Gabinete Gamer Corsair FRAME 4000D, Modular, Vidrio Templado, E-ATX, USB C, Color Negro",
    category: "Hardware",
    subcategory: "Gabinetes",
    longDescription: "El Corsair FRAME 4000D es un gabinete gaming modular diseñado para ofrecer un flujo de aire optimizado, facilidad de ensamblaje y un diseño moderno y elegante. Pensado para usuarios que buscan construir un PC potente y bien organizado, este gabinete destaca por su estructura robusta y su compatibilidad con una amplia variedad de componentes de alto rendimiento. \
    Su diseño interno permite una gestión de cables eficiente, facilitando un interior limpio y ordenado que no solo mejora la estética, sino también el flujo de aire. Gracias a su compatibilidad con sistemas de refrigeración líquida y múltiples ventiladores, el FRAME 4000D es capaz de mantener temperaturas estables incluso en configuraciones exigentes. El panel lateral de vidrio templado permite exhibir los componentes internos, ideal para quienes cuidan el aspecto visual de su equipo. \
    El gabinete incluye puertos frontales modernos, como USB-C, ofreciendo comodidad y conectividad actualizada para dispositivos externos. Además, su estructura modular permite personalizar la distribución interna según las necesidades del usuario. El Corsair FRAME 4000D es una opción sólida y confiable para gamers y entusiastas que buscan un gabinete bien ventilado, funcional y preparado para futuras actualizaciones.",
    price: 79990,
    specifications: {
      Tipo: "Gabinete ATX",
      Material: "Acero y vidrio templado",
      FlujoDeAire: "Optimizado",
      CompatibilidadPlaca: "ATX, Micro-ATX",
      Refrigeración: "Ventiladores y líquida",
      PuertosFrontales: "USB, USB-C",
      GestiónDeCables: "Avanzada"
    },
    image: "../img/products/CORSAIR 4000D FRAME",
    discount: 20
  },
  {
    id: "008",
    brand: "ASUS",
    description: "Monitor Gamer ASUS TUF Gaming VG249QM5A 23.8 FHD, 240Hz, 0.3ms, HDR10, AMD FreeSync Premium, G-SYNC",
    category: "Periféricos",
    subcategory: "Monitores",
    longDescription: "El monitor ASUS TUF Gaming VG249QM5A está diseñado para ofrecer una experiencia visual fluida y precisa, ideal para jugadores competitivos y entusiastas del gaming. Con una pantalla de 23.8 pulgadas y resolución Full HD, este monitor proporciona imágenes nítidas y detalladas, manteniendo un excelente rendimiento en títulos de alta velocidad. \
    Su alta tasa de refresco de 240 Hz permite una visualización extremadamente fluida, reduciendo el desenfoque de movimiento y mejorando la claridad en escenas rápidas. Esto es especialmente beneficioso en juegos de disparos, carreras y esports, donde cada milisegundo cuenta. El panel IPS garantiza colores consistentes y buenos ángulos de visión, manteniendo la calidad de imagen desde distintas posiciones. \
    El ASUS TUF VG249QM5A incorpora tecnologías de sincronización adaptativa que ayudan a eliminar el tearing y el stuttering, proporcionando una experiencia de juego más suave. Su diseño robusto y ergonómico permite ajustes de inclinación y compatibilidad con montaje VESA, adaptándose a distintos espacios de trabajo o juego. En conjunto, este monitor es una excelente elección para quienes buscan rendimiento, calidad de imagen y fiabilidad en un entorno gaming competitivo.",
    price: 129990,
    specifications: {
      Tamaño: "23.8 pulgadas",
      Resolución: "1920 x 1080 (Full HD)",
      Frecuencia: "240 Hz",
      TiempoDeRespuesta: "1 ms",
      Panel: "IPS",
      Conectividad: "HDMI, DisplayPort",
      Montaje: "VESA"
    },
    image: "../img/products/ASUS TUF Gaming VG249QM5A",
    discount: 41
  },
  {
    id: "009",
    brand: "REDRAGON",
    description: "Micrófono para Streaming Redragon Fenris GM301, RGB, Montura Anti Vibración, Conexión por USB",
    category: "Periféricos",
    subcategory: "Micrófonos",
    longDescription: "El Redragon Fenris GM301 es un micrófono diseñado para streamers, creadores de contenido y gamers que buscan una solución accesible sin sacrificar calidad de audio. Su diseño moderno con iluminación RGB lo convierte en un complemento visual atractivo para cualquier setup, mientras que su construcción sólida asegura estabilidad durante el uso diario. \
    Este micrófono ofrece una captura de voz clara y nítida, ideal para transmisiones en vivo, grabaciones de video, podcasts y comunicación en juegos online. Su patrón de captación está optimizado para reducir el ruido ambiente, permitiendo que la voz se escuche de manera más limpia y profesional. Esto mejora significativamente la experiencia tanto para quien habla como para quienes escuchan. \
    El Redragon Fenris GM301 es fácil de instalar y utilizar, lo que lo convierte en una excelente opción para usuarios que recién comienzan en el mundo del streaming o la creación de contenido. Gracias a su compatibilidad con múltiples plataformas y su diseño plug and play, no requiere configuraciones complejas. En resumen, es un micrófono funcional, estético y confiable para mejorar la calidad de audio en cualquier entorno digital.",
    price: 52990,
    specifications: {
      Tipo: "Micrófono USB",
      Patrón: "Cardioide",
      Iluminación: "RGB",
      Conectividad: "USB",
      Uso: "Streaming y gaming",
      Instalación: "Plug and Play",
      Compatibilidad: "PC"
    },
    image: "../img/products/REDRAGION FENRIS GM301",
    discount: 34
  },
  {
    id: "010",
    brand: "MSI",
    description: "Tarjeta de Video MSI NVIDIA GeForce RTX 5060 GAMING OC, 8GB GDDR7, 128-bit, PCI-e 5.0",
    category: "Hardware",
    subcategory: "Tarjetas de video",
    longDescription: "La MSI NVIDIA GeForce RTX 5060 GAMING OC es una tarjeta gráfica diseñada para ofrecer alto rendimiento en gaming moderno y aplicaciones gráficas exigentes. Su diseño está orientado a usuarios que buscan potencia, estabilidad y un sistema de refrigeración eficiente para sesiones prolongadas de uso intensivo. Gracias a su arquitectura avanzada, esta GPU es capaz de manejar juegos actuales con altos niveles de detalle y resoluciones elevadas. \
    El sistema de refrigeración GAMING de MSI permite mantener temperaturas controladas y un funcionamiento silencioso, incluso bajo carga. Esto asegura un rendimiento constante y protege los componentes internos a largo plazo. La versión OC viene con frecuencias optimizadas de fábrica, proporcionando un extra de potencia sin necesidad de ajustes manuales. \
    Además de su rendimiento en gaming, esta tarjeta es ideal para tareas de edición de video, modelado 3D y renderizado acelerado por GPU. Su compatibilidad con tecnologías modernas como Ray Tracing y escalado inteligente mejora tanto la calidad visual como la eficiencia del sistema. La MSI RTX 5060 GAMING OC es una excelente opción para quienes desean una tarjeta gráfica potente, confiable y preparada para el futuro.",
    price: 409990,
    specifications: {
      Arquitectura: "NVIDIA RTX",
      Memoria: "8 GB GDDR7",
      Interfaz: "PCI Express 5.0",
      Refrigeración: "MSI Gaming Cooling",
      Tecnologías: "Ray Tracing, DLSS",
      ResoluciónMáxima: "7680 x 4320",
      Uso: "Gaming y creación de contenido"
    },
    image: "../img/products/MSI 5060 GAMING OC",
    discount: 24
  },
  {
    id: "011",
    brand: "ASUS",
    description: "Placa Madre ASUS ROG STRIX Z890-E GAMING WiFi, Socket 1851, 4x DIMM DDR5, x7 M.2, Wi-Fi 7, ATX",
    category: "Hardware",
    subcategory: "Placas madre",
    longDescription: "La ASUS ROG STRIX Z890-E GAMING WiFi es una placa madre de gama alta diseñada para entusiastas y usuarios exigentes que buscan el máximo rendimiento y estabilidad. Construida con componentes premium, esta motherboard ofrece una base sólida para sistemas de alto rendimiento orientados a gaming, creación de contenido y uso profesional. \
    Su diseño avanzado permite un manejo eficiente de la energía, asegurando estabilidad incluso en configuraciones exigentes y sesiones prolongadas de uso. Incorpora conectividad Wi-Fi integrada y múltiples opciones de expansión, facilitando la integración de dispositivos modernos y de alto rendimiento. Además, su BIOS avanzada permite ajustes detallados para usuarios que desean personalizar su sistema. \
    El diseño visual característico de la línea ROG añade un aspecto premium al equipo, complementado por iluminación personalizable. La ASUS ROG STRIX Z890-E es una opción ideal para quienes buscan una placa madre potente, confiable y preparada para soportar hardware de última generación durante varios años.",
    price: 939990,
    specifications: {
      Socket: "Intel 1851",
      Chipset: "Z890",
      Memoria: "DDR5",
      Formato: "ATX",
      Conectividad: "Wi-Fi, Ethernet",
      Expansión: "PCI Express",
      Enfoque: "Gama alta"
    },
    image: "../img/products/ASUS Z890-E",
    discount: 11
  },
  {
    id: "012",
    brand: "COUGAR",
    description: "Silla Gamer Cougar Hotrod Black, Almohadillas c/ Ajuste Altura, Reposabrazos 3D, Hasta 136kg, Negro",
    category: "Periféricos",
    subcategory: "Teclados",
    longDescription: "La silla gamer Cougar Hotrod Black está diseñada para ofrecer comodidad, soporte ergonómico y un estilo moderno para largas sesiones frente al computador. Pensada tanto para gamers como para usuarios que trabajan muchas horas sentados, esta silla combina materiales resistentes con un diseño que favorece una postura adecuada. \
    Su estructura robusta y su acolchado de alta densidad proporcionan un soporte cómodo para la espalda, reduciendo la fatiga durante el uso prolongado. Los apoyabrazos ajustables permiten adaptar la posición según las preferencias del usuario, mejorando la ergonomía general. Además, su diseño envolvente ofrece una sensación de estabilidad y confort. \
    La Cougar Hotrod Black no solo destaca por su funcionalidad, sino también por su estética sobria y elegante, que se adapta fácilmente a distintos espacios de trabajo o gaming. Es una excelente opción para quienes buscan una silla cómoda, duradera y pensada para el uso intensivo diario.",
    price: 249990,
    specifications: {
      Tipo: "Silla gamer",
      Material: "Cuero sintético",
      Apoyabrazos: "Ajustables",
      Base: "Metálica",
      Ergonomía: "Alta",
      Uso: "Gaming y oficina",
      Color: "Negro"
    },
    image: "../img/products/COUGAR  HOTROD BLACK",
    discount: 39
  },
  {
    id: "013",
    brand: "KINGSTON",
    description: "Memoria RAM DDR4 16GB 3200MT/s Kingston FURY Beast, CL16, DIMM, 1.35V",
    category: "Hardware",
    subcategory: "RAM",
    longDescription: "La memoria RAM Kingston FURY Beast DDR4 de 16GB está diseñada para mejorar el rendimiento general del sistema, ofreciendo mayor velocidad y estabilidad en tareas exigentes. Es una opción ideal para gamers, creadores de contenido y usuarios que buscan una experiencia fluida en multitarea y aplicaciones pesadas. \
    Gracias a su frecuencia optimizada, esta memoria permite tiempos de carga más rápidos y una respuesta más ágil del sistema operativo y los programas. Su diseño está pensado para garantizar compatibilidad con una amplia variedad de placas madre, facilitando su instalación y configuración. \
    La Kingston FURY Beast destaca por su fiabilidad y durabilidad, respaldada por la calidad reconocida de la marca Kingston. Es una excelente actualización para quienes desean mejorar el rendimiento de su PC sin complicaciones, asegurando estabilidad y eficiencia en el uso diario.",
    price: 139990,
    specifications: {
      Capacidad: "16 GB",
      Tipo: "DDR4",
      Frecuencia: "3200 MT/s",
      Voltaje: "1.35 V",
      Compatibilidad: "PC de escritorio",
      Disipador: "Aluminio",
      Uso: "Gaming y multitarea"
    },
    image: "../img/products/KIGSTON FURY 16GB 3200MHZ",
    discount: 24
  },
  {
    id: "014",
    brand: "ASUS",
    description: "Notebook TUF Gaming A15 FA506NC-HN003W 15.6 FHD AMD Ryzen 5 16GB RAM 512GB SSD NVIDIA RTX 3050 ",
    category: "Tecnología",
    subcategory: "Notebooks",
    longDescription: "El ASUS TUF A15 es un notebook gamer diseñado para ofrecer un alto rendimiento en juegos y tareas exigentes dentro de un chasis resistente y confiable. Pensado para usuarios que buscan potencia y durabilidad, este equipo combina componentes de alto rendimiento con un diseño robusto característico de la línea TUF. \
    Su hardware permite ejecutar juegos modernos y aplicaciones exigentes con fluidez, siendo una excelente opción tanto para gaming como para trabajo creativo. La pantalla ofrece una experiencia visual inmersiva, mientras que el sistema de refrigeración mantiene temperaturas estables durante el uso intensivo. \
    El ASUS TUF A15 es ideal para quienes necesitan un equipo portátil potente, capaz de rendir tanto en casa como en movimiento. Su equilibrio entre rendimiento, resistencia y diseño lo convierte en una opción sólida dentro del segmento de notebooks gaming.",
    price: 729990,
    specifications: {
      Tipo: "Notebook gaming",
      Procesador: "AMD Ryzen 5",
      Gráficos: "NVIDIA RTX 3050",
      Pantalla: "15.6 pulgadas",
      Sistema: "Windows",
      Enfoque: "Gaming y productividad",
      Construcción: "Resistente (TUF)"
    },
    image: "../img/products/ASUS TUF  A15",
    discount: 33
  },
  {
    id: "015",
    brand: "LOGITECH",
    description: "Mouse Gamer Logitech G502 Hero, Gaming Mouse, 16,000 DPI, 11 Botones",
    category: "Periféricos",
    subcategory: "Mouse",
    longDescription: "El mouse Logitech G502 Hero es uno de los periféricos más reconocidos en el mundo gaming gracias a su precisión, ergonomía y versatilidad. Diseñado para jugadores que buscan control total, este mouse incorpora un sensor de alta precisión que permite movimientos exactos y consistentes en cualquier situación. \
    Su diseño ergonómico se adapta cómodamente a la mano, permitiendo largas sesiones de juego sin fatiga. Cuenta con múltiples botones programables que pueden personalizarse según el estilo de juego o uso del usuario, ofreciendo una gran flexibilidad tanto en gaming como en productividad. \
    La construcción sólida del Logitech G502 Hero asegura durabilidad a largo plazo, mientras que su peso ajustable permite adaptar la sensación del mouse a las preferencias personales. Es una excelente elección para gamers que buscan precisión, comodidad y personalización.",
    price: 49990,
    specifications: {
      Tipo: "Mouse gaming",
      Sensor: "HERO",
      DPI: "Alta precisión",
      Botones: "Programables",
      Conectividad: "USB",
      Peso: "Ajustable",
      Uso: "Gaming competitivo"
    },
    image: "../img/products/LOGITECH G502",
    discount: 17
  },
  {
    id: "016",
    brand: "COUGAR",
    description: "Escritorio Eléctrico Cougar E-Star 120 Luffy, Edición Limitada One Piece",
    category: "Periféricos",
    subcategory: "Escritorios",
    longDescription: "El mouse Logitech G502 Hero es uno de los periféricos más reconocidos en el mundo gaming gracias a su precisión, ergonomía y versatilidad. Diseñado para jugadores que buscan control total, este mouse incorpora un sensor de alta precisión que permite movimientos exactos y consistentes en cualquier situación. \
    Su diseño ergonómico se adapta cómodamente a la mano, permitiendo largas sesiones de juego sin fatiga. Cuenta con múltiples botones programables que pueden personalizarse según el estilo de juego o uso del usuario, ofreciendo una gran flexibilidad tanto en gaming como en productividad. \
    La construcción sólida del Logitech G502 Hero asegura durabilidad a largo plazo, mientras que su peso ajustable permite adaptar la sensación del mouse a las preferencias personales. Es una excelente elección para gamers que buscan precisión, comodidad y personalización.",
    price: 199990,
    specifications: {
      Tipo: "Escritorio eléctrico",
      AjusteDeAltura: "Motorizado",
      Ancho: "120 cm",
      Estilo: "Edición limitada Luffy",
      Material: "Estructura metálica",
      Uso: "Gaming y oficina",
      Ergonomía: "Alta"
    },
    image: "../img/products/COUGAR E-STAR 120 Luffy",
    discount: 50
  }
]

export let state = {
    get cart_list() {
        return JSON.parse(localStorage.getItem("cart_list") || "[]")
    },
    push(id) {
        let list = this.cart_list
        list.push(id)
        localStorage.setItem("cart_list", JSON.stringify(list))
    },
    remove(id) {
        let list = this.cart_list.filter(item => item !== id)
        localStorage.setItem("cart_list", JSON.stringify(list))
    },
    remove_one(id) {
        let list = this.cart_list
        let index = list.indexOf(id)
        if (index !== -1) {
            list.splice(index, 1)
        }
        localStorage.setItem("cart_list", JSON.stringify(list))
    }
}
// JS para el header
function js_para_el_header() {
    const burger_menu = document.getElementById("burger-menu");
    const nav_bar = document.querySelector(".nav-bar");

    burger_menu.addEventListener("change", () => {
    nav_bar.style.left = burger_menu.checked ? "0" : "-100vw";
    })
}
js_para_el_header()
function js_para_el_usuario() {
    let btn_user = document.getElementById("login")
    let div_login = document.querySelector(".login-container")

    btn_user.addEventListener("click", add_login_container)
    document.addEventListener("click", (e) => {
        if (
            div_login.style.display === "block" &&
            (!btn_user.contains(e.target) && !div_login.contains(e.target))
        ) {
            div_login.style.display = "none"
        }
    })
    function add_login_container() {
        div_login.style.display = "block"
    }
}
js_para_el_usuario()
function js_para_el_carrito() {
    let div_cart = document.querySelector(".cart-container")
    let btn_cart = document.querySelector(".cart")

    btn_cart.addEventListener("click", add_cart_container)
    document.addEventListener("click", (e) => {
        if (
            div_cart.style.display === "block" &&
            (!btn_cart.contains(e.target) && !div_cart.contains(e.target))
        ) {
            div_cart.style.display = "none"
        }
    })
    function add_cart_container() {
        div_cart.style.display = "block"
    }
}
js_para_el_carrito()
function round_to_990(num) {
  return Math.round(num / 1000) * 1000 - 10
}
function normal_price(product, discount) {
    let normal_price_var = (round_to_990(product / ( 1 - discount/ 100))).toLocaleString("es-CL")
    return normal_price_var
}
function price_cart() {
    let total_transfer = document.getElementById("total-transfer")
    let total_others = document.getElementById("total-others")

    let sum_offer_price = 0
    let sum_middle_price = 0

    for (let i of state.cart_list) {

        let product = products_list[Number(i) -1]

        let normal_price_var = round_to_990(product.price / (1 - product.discount / 100))
        let middle_price = round_to_990(((normal_price_var - product.price) / 2) + product.price)

        sum_offer_price += product.price
        sum_middle_price += middle_price
    }

    total_transfer.innerHTML = `$${sum_offer_price.toLocaleString("es-CL")}`
    total_others.innerHTML = `$${sum_middle_price.toLocaleString("es-CL")}`
}
function add_products_cart() {
    let empty_cart = document.querySelector(".empty-cart")
    let selected_products = document.querySelector(".selected-products")
    let num_all_products = document.getElementById("num-all-products")

    selected_products.innerHTML = ""
    selected_products.appendChild(empty_cart)

    if (state.cart_list.length == 0) {
        let total_transfer = document.getElementById("total-transfer")
        let total_others = document.getElementById("total-others")

        empty_cart.style.display = "flex"
        num_all_products.style.display = "none"

        total_others.innerHTML = "$0"
        total_transfer.innerHTML = "$0"
        
    }
    else {
        empty_cart.style.display = "none"
        num_all_products.style.display = "block"
        num_all_products.innerHTML = `${state.cart_list.length}`
        let products_object = state.cart_list.reduce((object, item) => {
            object[item] = (object[item] || 0) + 1
            return object
        }, {})
        for (let key in products_object) {
            let product = products_list[Number(key) -1]
            let code_add_product = `
            <div class="added-products" data-id="${product.id}">
                <img src="${product.image}/${product.id}_1.avif" alt="" onerror="this.remove()">
                <img src="${product.image}/${product.id}_1.webp" alt="" onerror="this.remove()">
                <img src="${product.image}/${product.id}_1.png" alt="" onerror="this.remove()">
                <img src="${product.image}/${product.id}_1.jpg" alt="" onerror="this.remove()">

                <div class="products-info">
                    <div class="title">
                        <span class="hello-3">
                            ${product.description}
                        </span>
                    </div>

                    <div class="price">
                        <p class="discount"><strong>${product.discount}%</strong></p>
                        <p class="new-price">$${(product.price).toLocaleString("es-CL")}</p>
                        <p class="old-price"><s>$${normal_price(product.price, product.discount)}</s></p>
                    </div>
                </div>

                <div class="quantity-container">
                    <div class="quantity">
                        <i class="bi bi-dash-lg less-product"></i>
                        <p class="num-products">${products_object[key]}</p>
                        <i class="bi bi-plus-lg more-product"></i>
                    </div>

                    <div class="trash">
                        <i class="bi bi-trash"></i>
                    </div>
                </div>
            </div>
            `
            selected_products.innerHTML += code_add_product
        }

        let added_products = document.querySelectorAll(".added-products")

        added_products.forEach(product => {
            product.querySelector(".trash").addEventListener("click", (e) => {
                e.stopPropagation()
                state.remove(product.dataset.id)
                add_products_cart()
            })
            product.querySelector(".less-product").addEventListener("click", (e) => {
                e.stopPropagation()
                for (let key in products_object) {
                    if (key==product.dataset.id) {
                        if (products_object[key] !== 1) {
                            state.remove_one(product.dataset.id)
                            let num_products = product.querySelector(".num-products")
                            num_products.innerHTML = products_object[key] - 1
                            products_object[key] --
                            price_cart()
                        }
                        else {
                            state.remove(product.dataset.id)
                            add_products_cart()
                        }
                        break
                    }
                }
            })
            product.querySelector(".more-product").addEventListener("click", (e) => {
                e.stopPropagation()
                for (let key in products_object) {
                    if (key==product.dataset.id) {
                        if (products_object[key] < 10) {
                            state.push(product.dataset.id)
                            let num_products = product.querySelector(".num-products")
                            num_products.innerHTML = products_object[key] + 1
                            products_object[key] ++
                            price_cart()
                        }
                        break
                    }
                }
            })
        })
        price_cart()
    }

}
add_products_cart()

//JS para el slider
function js_para_el_slider() {
    let slider_num = 0
    let slider = document.querySelectorAll(".slider img")
    let btn_back = document.getElementById("button-back")
    let btn_next = document.getElementById("button-next")

    if (btn_back === null || btn_next === null) {
        return
    } 

    btn_back.addEventListener("click", back_slider)
    btn_next.addEventListener("click", next_slider)

    let slider_interval = null;

    function next_slider_automatically() {
        clearInterval(slider_interval)

        slider_interval = setInterval(() => {
            slider_num++;

            const width = document
                .querySelector(".slider-container")
                .getBoundingClientRect().width;

            if (slider_num === 5) {
                slider.forEach(img => {
                    img.style.transform = `translateX(0)`;
                });
                slider_num = 0;
            } else {
                slider.forEach(img => {
                    img.style.transform = `translateX(${slider_num * -width}px)`;
                })
            }
        }, 10000)
    }
    function next_slider() {
        slider_num++;

        const width = document
            .querySelector(".slider-container")
            .getBoundingClientRect().width;

        if (slider_num === 5) {
            slider.forEach(img => {
                img.style.transform = `translateX(0)`;
            })
            slider_num = 0;
        } else {
            slider.forEach(img => {
                img.style.transform = `translateX(${slider_num * -width}px)`;
            })
        }

        next_slider_automatically()
    }
    function back_slider() {
        slider_num--;

        const width = document
            .querySelector(".slider-container")
            .getBoundingClientRect().width;

        if (slider_num === -1) {
            slider.forEach(img => {
                img.style.transform = `translateX(${4 * -width}px)`;
            });
            slider_num = 4;
        } else {
            slider.forEach(img => {
                img.style.transform = `translateX(${slider_num * -width}px)`;
            });
        }

        next_slider_automatically()
    }

    next_slider_automatically()
}
js_para_el_slider()


// JS para los productos
function js_para_redirigir() {
    let products = document.querySelectorAll(".products");

    if (products.length == 0) {
        return
    }

    products.forEach(product => {
        product.addEventListener("click", () => {
            let product_id = product.dataset.id;
            window.location.href = `html/product.html?id=${product_id}`
        })
    })
}
js_para_redirigir()


// Exportaciones
export {js_para_el_carrito, js_para_el_usuario, js_para_el_header, add_products_cart}






