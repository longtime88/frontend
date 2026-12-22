'use client'

import Product from "@/app/components/Product";

import { getMediaUrl } from "@/lib/shopwareStorefront";
import { useState, useEffect } from "react";


// interface für die Produkte, die von der Shopware API zutückgegben werden
type ShopwareProduct = {
  id: string;
  name: string;
  calculatedPrice?: { unitPrice?: number; totalPrice?: number};
  cover?: { media?: { url?: string } };
}

export default function ShoppenPage() {
// variable deklaration für prduct funktion
  const [products, setproducts] = useState<ShopwareProduct[]>([]);

//  aufruf vom frontend um die Produkte zu laden
  useEffect(() => {
async function loadProducts() {
  const response = await fetch("/api/shopware/products");
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || "Fehler beim laden der Produkte")
  }
setproducts(data.products);
}

loadProducts().catch((error) => {
  console.error("Fehler beim laden der Produkte:", error);
});
  }, []);

  return (

    <div className="flex flex-col items-center justify-center gap-4">
   {products.map((item: ShopwareProduct) => (
// rendert das produkt
   <Product
   key= {item.id}
   product={{
   id: item.id,
   shopwareProductId: item.id,
   name: item.name,
   price: item.calculatedPrice?.unitPrice ?? 0,
   image: getMediaUrl(item.cover?.media?.url),
    }}

    
    />
    ))}
    </div>
  );
}
