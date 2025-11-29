import { collection, addDoc } from "firebase/firestore";
import { db } from "./config";

const products = [
  {
    name: 'MacBook Pro 16"',
    price: 2499,
    category: "notebooks",
    description:
      "Potente laptop profesional con chip M2 Pro, 16GB RAM y 512GB SSD. Ideal para desarrollo y diseño.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    stock: 10,
  },
  {
    name: "Dell XPS 15",
    price: 1899,
    category: "notebooks",
    description:
      "Laptop premium con pantalla 4K, Intel Core i7, 16GB RAM y 1TB SSD.",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500",
    stock: 8,
  },
  {
    name: "Lenovo ThinkPad X1",
    price: 1599,
    category: "notebooks",
    description:
      "Laptop empresarial resistente con Intel Core i5, 16GB RAM y 512GB SSD.",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",
    stock: 12,
  },
  {
    name: "iPhone 15 Pro",
    price: 1199,
    category: "smartphones",
    description:
      "Último modelo de iPhone con chip A17 Pro, cámara de 48MP y diseño en titanio.",
    image: "https://images.unsplash.com/photo-1592286927505-b7ae6c1a1307?w=500",
    stock: 15,
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    price: 1099,
    category: "smartphones",
    description:
      "Smartphone premium con S Pen, cámara de 200MP y pantalla Dynamic AMOLED.",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500",
    stock: 20,
  },
  {
    name: "Google Pixel 8 Pro",
    price: 899,
    category: "smartphones",
    description:
      "Android puro con excelente cámara y procesador Google Tensor G3.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    stock: 18,
  },
  {
    name: "AirPods Pro 2",
    price: 249,
    category: "accesorios",
    description:
      "Auriculares inalámbricos con cancelación de ruido activa y audio espacial.",
    image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=500",
    stock: 30,
  },
  {
    name: "Magic Mouse",
    price: 79,
    category: "accesorios",
    description: "Mouse inalámbrico recargable con superficie Multi-Touch.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
    stock: 25,
  },
  {
    name: "USB-C Hub 7 en 1",
    price: 49,
    category: "accesorios",
    description:
      "Hub multipuerto con HDMI, USB 3.0, lector de tarjetas SD y puerto Ethernet.",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500",
    stock: 40,
  },
  {
    name: "Cargador Rápido 65W",
    price: 39,
    category: "accesorios",
    description:
      "Cargador compacto USB-C compatible con laptops, tablets y smartphones.",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500",
    stock: 50,
  },
];

export const uploadProducts = async () => {
  try {
    const promises = products.map((product) =>
      addDoc(collection(db, "products"), product)
    );

    await Promise.all(promises);
    console.log("✅ Productos cargados exitosamente");
  } catch (error) {
    console.error("❌ Error al cargar productos:", error);
  }
};

//uploadProducts();
