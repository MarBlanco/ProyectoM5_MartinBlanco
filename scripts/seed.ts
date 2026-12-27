import { applicationDefault, cert, deleteApp, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

// FIREBASE_SERVICE_ACCOUNT tiene el JSON completo de la cuenta de servicio, igual que en Vercel.
// Sin ella se usa GOOGLE_APPLICATION_CREDENTIALS (ruta a un JSON fuera del repo).
function loadCredential() {
  const account = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!account) return applicationDefault();

  try {
    return cert(JSON.parse(account));
  } catch {
    // El error original puede citar parte del valor: no se muestra.
    throw new Error("FIREBASE_SERVICE_ACCOUNT no es el JSON de una cuenta de servicio");
  }
}

const app = initializeApp({
  credential: loadCredential(),
});

const db = getFirestore(app);

const products = [
  {
    name: "Pelota de básquet",
    nameLower: "pelota de básquet",
    description: "Pelota de básquet de goma antideslizante.",
    price: 38000,
    stock: 18,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.5,
    imageUrl: "https://placehold.co/600x600?text=Basquet",
  },
  {
    name: "Raqueta de tenis",
    nameLower: "raqueta de tenis",
    description: "Raqueta liviana para jugadores principiantes e intermedios.",
    price: 85000,
    stock: 12,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.7,
    imageUrl: "https://placehold.co/600x600?text=Raqueta",
  },
  {
    name: "Guantes de arquero",
    nameLower: "guantes de arquero",
    description: "Guantes de arquero con palma de látex.",
    price: 52000,
    stock: 20,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.9,
    imageUrl: "https://placehold.co/600x600?text=Guantes",
  },
  {
    name: "Botines de fútbol",
    nameLower: "botines de fútbol",
    description: "Botines deportivos con tapones para césped sintético.",
    price: 110000,
    stock: 15,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.6,
    imageUrl: "https://placehold.co/600x600?text=Botines",
  },
  {
    name: "Colchoneta de yoga",
    nameLower: "colchoneta de yoga",
    description: "Colchoneta antideslizante para yoga y ejercicios.",
    price: 28000,
    stock: 30,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.4,
    imageUrl: "https://placehold.co/600x600?text=Yoga",
  },
  {
    name: "Mancuernas de 5 kg",
    nameLower: "mancuernas de 5 kg",
    description: "Par de mancuernas para entrenamiento de fuerza.",
    price: 42000,
    stock: 14,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.7,
    imageUrl: "https://placehold.co/600x600?text=Mancuernas",
  },
  {
    name: "Cuerda para saltar",
    nameLower: "cuerda para saltar",
    description: "Cuerda regulable para entrenamiento cardiovascular.",
    price: 12000,
    stock: 40,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.3,
    imageUrl: "https://placehold.co/600x600?text=Cuerda",
  },
  {
    name: "Pelota de vóley",
    nameLower: "pelota de vóley",
    description: "Pelota de vóley para entrenamiento y recreación.",
    price: 32000,
    stock: 22,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.5,
    imageUrl: "https://placehold.co/600x600?text=Voley",
  },
  {
    name: "Mochila deportiva",
    nameLower: "mochila deportiva",
    description: "Mochila deportiva con compartimento principal amplio.",
    price: 39000,
    stock: 17,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.6,
    imageUrl: "https://placehold.co/600x600?text=Mochila",
  },
  {
    name: "Banda elástica fitness",
    nameLower: "banda elástica fitness",
    description: "Banda de resistencia para entrenamiento funcional.",
    price: 9500,
    stock: 50,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.2,
    imageUrl: "https://placehold.co/600x600?text=Banda",
  },
  {
    name: "Casco de ciclismo",
    nameLower: "casco de ciclismo",
    description: "Casco liviano con ventilación para ciclismo.",
    price: 65000,
    stock: 11,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.8,
    imageUrl: "https://placehold.co/600x600?text=Casco",
  },
  {
    name: "Botella deportiva",
    nameLower: "botella deportiva",
    description: "Botella reutilizable de 750 ml.",
    price: 14000,
    stock: 35,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.4,
    imageUrl: "https://placehold.co/600x600?text=Botella",
  },
  {
    name: "Pelota de pádel",
    nameLower: "pelota de pádel",
    description: "Pack de pelotas de pádel para entrenamiento.",
    price: 18000,
    stock: 28,
    category: "Deportes",
    categoryId: "deportes",
    rating: 4.7,
    imageUrl: "https://placehold.co/600x600?text=Padel",
  },
  {
    name: "Reloj de pulsera",
    nameLower: "reloj de pulsera",
    description: "Reloj analógico con correa de acero.",
    price: 75000,
    stock: 16,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.6,
    imageUrl: "https://placehold.co/600x600?text=Reloj",
  },
  {
    name: "Cartera de cuero",
    nameLower: "cartera de cuero",
    description: "Cartera compacta de cuero sintético.",
    price: 48000,
    stock: 12,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.8,
    imageUrl: "https://placehold.co/600x600?text=Cartera",
  },
  {
    name: "Lentes de sol",
    nameLower: "lentes de sol",
    description: "Lentes de sol con protección UV.",
    price: 35000,
    stock: 24,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.5,
    imageUrl: "https://placehold.co/600x600?text=Lentes",
  },
  {
    name: "Collar minimalista",
    nameLower: "collar minimalista",
    description: "Collar de acero inoxidable con diseño minimalista.",
    price: 22000,
    stock: 30,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.7,
    imageUrl: "https://placehold.co/600x600?text=Collar",
  },
  {
    name: "Pulsera de acero",
    nameLower: "pulsera de acero",
    description: "Pulsera de acero inoxidable para uso diario.",
    price: 18000,
    stock: 27,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.3,
    imageUrl: "https://placehold.co/600x600?text=Pulsera",
  },
  {
    name: "Gorra urbana",
    nameLower: "gorra urbana",
    description: "Gorra ajustable de estilo urbano.",
    price: 25000,
    stock: 19,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.6,
    imageUrl: "https://placehold.co/600x600?text=Gorra",
  },
  {
    name: "Bufanda de invierno",
    nameLower: "bufanda de invierno",
    description: "Bufanda suave de tejido abrigado.",
    price: 21000,
    stock: 14,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.4,
    imageUrl: "https://placehold.co/600x600?text=Bufanda",
  },
  {
    name: "Cinturón clásico",
    nameLower: "cinturón clásico",
    description: "Cinturón clásico con hebilla metálica.",
    price: 29000,
    stock: 18,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.5,
    imageUrl: "https://placehold.co/600x600?text=Cinturon",
  },
  {
    name: "Aros dorados",
    nameLower: "aros dorados",
    description: "Aros dorados de diseño elegante.",
    price: 15000,
    stock: 32,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.8,
    imageUrl: "https://placehold.co/600x600?text=Aros",
  },
  {
    name: "Mochila urbana",
    nameLower: "mochila urbana",
    description: "Mochila urbana con múltiples compartimentos.",
    price: 58000,
    stock: 13,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.7,
    imageUrl: "https://placehold.co/600x600?text=Mochila",
  },
  {
    name: "Sombrero de verano",
    nameLower: "sombrero de verano",
    description: "Sombrero liviano para protección solar.",
    price: 19000,
    stock: 21,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.2,
    imageUrl: "https://placehold.co/600x600?text=Sombrero",
  },
  {
    name: "Riñonera deportiva",
    nameLower: "riñonera deportiva",
    description: "Riñonera compacta con correa regulable.",
    price: 26000,
    stock: 16,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.5,
    imageUrl: "https://placehold.co/600x600?text=Rinonera",
  },
  {
    name: "Anillo de acero",
    nameLower: "anillo de acero",
    description: "Anillo de acero inoxidable de diseño moderno.",
    price: 12000,
    stock: 29,
    category: "Accesorios",
    categoryId: "accesorios",
    rating: 4.4,
    imageUrl: "https://placehold.co/600x600?text=Anillo",
  },
  {
    name: "Auriculares inalámbricos",
    nameLower: "auriculares inalámbricos",
    description: "Auriculares Bluetooth con estuche de carga.",
    price: 65000,
    stock: 20,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.8,
    imageUrl: "https://placehold.co/600x600?text=Auriculares",
  },
  {
    name: "Mouse inalámbrico",
    nameLower: "mouse inalámbrico",
    description: "Mouse inalámbrico óptico con conexión USB.",
    price: 22000,
    stock: 35,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.5,
    imageUrl: "https://placehold.co/600x600?text=Mouse",
  },
  {
    name: "Teclado mecánico",
    nameLower: "teclado mecánico",
    description: "Teclado mecánico compacto para gaming y oficina.",
    price: 78000,
    stock: 10,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.9,
    imageUrl: "https://placehold.co/600x600?text=Teclado",
  },
  {
    name: "Parlante Bluetooth",
    nameLower: "parlante bluetooth",
    description: "Parlante portátil con batería recargable.",
    price: 49000,
    stock: 17,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.6,
    imageUrl: "https://placehold.co/600x600?text=Parlante",
  },
  {
    name: "Smartwatch",
    nameLower: "smartwatch",
    description: "Reloj inteligente con monitor de actividad.",
    price: 95000,
    stock: 12,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.7,
    imageUrl: "https://placehold.co/600x600?text=Smartwatch",
  },
  {
    name: "Cargador USB-C",
    nameLower: "cargador usb-c",
    description: "Cargador rápido USB-C de 30W.",
    price: 18000,
    stock: 40,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.5,
    imageUrl: "https://placehold.co/600x600?text=Cargador",
  },
  {
    name: "Cable USB-C",
    nameLower: "cable usb-c",
    description: "Cable USB-C reforzado de 2 metros.",
    price: 8500,
    stock: 55,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.3,
    imageUrl: "https://placehold.co/600x600?text=Cable",
  },
  {
    name: "Webcam HD",
    nameLower: "webcam hd",
    description: "Cámara web HD para videollamadas.",
    price: 42000,
    stock: 14,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.6,
    imageUrl: "https://placehold.co/600x600?text=Webcam",
  },
  {
    name: "Memoria USB 64GB",
    nameLower: "memoria usb 64gb",
    description: "Memoria USB 3.0 de 64GB.",
    price: 15000,
    stock: 30,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.4,
    imageUrl: "https://placehold.co/600x600?text=USB",
  },
  {
    name: "Disco SSD 500GB",
    nameLower: "disco ssd 500gb",
    description: "Unidad SSD de 500GB para computadoras.",
    price: 85000,
    stock: 9,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.8,
    imageUrl: "https://placehold.co/600x600?text=SSD",
  },
  {
    name: "Tablet 10 pulgadas",
    nameLower: "tablet 10 pulgadas",
    description: "Tablet de 10 pulgadas para estudio y entretenimiento.",
    price: 240000,
    stock: 7,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.7,
    imageUrl: "https://placehold.co/600x600?text=Tablet",
  },
  {
    name: "Soporte para notebook",
    nameLower: "soporte para notebook",
    description: "Soporte ajustable de aluminio para notebook.",
    price: 32000,
    stock: 22,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.5,
    imageUrl: "https://placehold.co/600x600?text=Soporte",
  },
  {
    name: "Powerbank 20000mAh",
    nameLower: "powerbank 20000mah",
    description: "Batería portátil de 20000mAh con carga rápida.",
    price: 55000,
    stock: 15,
    category: "Tecnología",
    categoryId: "tecnologia",
    rating: 4.8,
    imageUrl: "https://placehold.co/600x600?text=Powerbank",
  },
];

async function seedProducts() {
  const collection = db.collection("products");

  // Corrige el primer documento creado manualmente si tiene "categoria" en vez de "category".
  const firstProductQuery = await collection
    .where("nameLower", "==", "pelota de fútbol profesional")
    .limit(1)
    .get();

  if (!firstProductQuery.empty) {
    await firstProductQuery.docs[0].ref.set(
      {
        category: "Deportes",
        categoryId: "deportes",
      },
      { merge: true }
    );
    console.log("Primer producto verificado y campo category corregido.");
  }

  let created = 0;
  let skipped = 0;
  let batch = db.batch();
  let batchOperations = 0;

  for (const product of products) {
    const existingProduct = await collection
      .where("nameLower", "==", product.nameLower)
      .limit(1)
      .get();

    if (!existingProduct.empty) {
      skipped += 1;
      console.log(`Omitido (ya existe): ${product.name}`);
      continue;
    }

    const newDocument = collection.doc();
    batch.set(newDocument, product);
    batchOperations += 1;
    created += 1;

    if (batchOperations === 400) {
      await batch.commit();
      batch = db.batch();
      batchOperations = 0;
    }
  }

  if (batchOperations > 0) {
    await batch.commit();
  }

  console.log("\nCarga finalizada.");
  console.log(`Productos nuevos: ${created}`);
  console.log(`Productos omitidos por existir: ${skipped}`);
  console.log(`Productos incluidos en este dataset: ${products.length}`);
}

seedProducts()
  .catch((error) => {
    console.error("Error al cargar productos:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await deleteApp(app);
  });
