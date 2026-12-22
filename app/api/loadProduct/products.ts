import { NextResponse } from "next/server";
import {
  getStoreApiAccessKey,
  shopwareFetch,
} from "@/lib/shopwareStorefront";

type ShopwareResponse = {
  elements?: unknown;
  errors?: Array<{ detail?: string; title?: string }>;
};

export async function GET() {
  const accessKey = getStoreApiAccessKey();

  if (!accessKey) {
    return NextResponse.json(
      { error: "SHOPWARE_STORE_API_ACCESS_KEY fehlt." },
      { status: 500 },
    );
  }

  try {
    const { response, rawText } = await shopwareFetch(
      "/product",
      {
        method: "POST",
        body: JSON.stringify({
          limit: 24,
          associations: {
            cover: {
              associations: { media: {} },
            },
          },
        }),
        cache: "no-store",
      },
      {
        "Content-Type": "application/json",
        "sw-access-key": accessKey,
      },
    );

    let data: ShopwareResponse;
    try {
      data = JSON.parse(rawText) as ShopwareResponse;
    } catch {
      return NextResponse.json(
        { error: "Ungültige Antwort von Shopware." },
        { status: 502 },
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            data.errors?.[0]?.detail ||
            data.errors?.[0]?.title ||
            "Produkte konnten nicht geladen werden.",
        },
        { status: response.status },
      );
    }

    if (!Array.isArray(data.elements)) {
      return NextResponse.json(
        { error: "Shopware hat keine Produktliste zurückgegeben." },
        { status: 502 },
      );
    }

    return NextResponse.json({ products: data.elements });
  } catch {
    return NextResponse.json(
      { error: "Shopware ist nicht erreichbar." },
      { status: 502 },
    );
  }
}