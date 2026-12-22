import { NextResponse } from "next/server";
import { cookies } from "next/headers";

// Waehlt die Shopware-URL und entfernt ueberfluessige API-Suffixe und Slashes.
function getShopwareUrl() {
  const raw = process.env.SHOPWARE_URL || process.env.BACKEND_API_URL || "http://localhost:8080";
  return raw.replace(/\/api\/?$/, "").replace(/\/+$/, "");
}

// GET /api/customer/me: liest das aktuelle Shopware-Konto fuer den Browser aus.
export async function GET() {
  // Die Session-Tokens liegen in HttpOnly-Cookies und werden serverseitig gelesen.
  const cookieStore = await cookies();
  const contextToken = cookieStore.get("sw-context-token")?.value;
  const customerToken = cookieStore.get("sw-customer-token")?.value;

  // Ohne Tokens gibt es keine angemeldete Shopware-Session.
  if (!customerToken && !contextToken) {
    return NextResponse.json({ loggedIn: false }, { status: 200 });
  }

  // Der Store-API-Schluessel bleibt auf dem Server und wird nicht an den Browser gesendet.
  const accessKey = process.env.SHOPWARE_STORE_API_ACCESS_KEY || process.env.SHOPWARE_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json(
      { error: "SHOPWARE_STORE_API_ACCESS_KEY fehlt" },
      { status: 500 }
    );
  }

  const baseUrl = getShopwareUrl();
  const accountUrl = `${baseUrl}/store-api/account/customer`;

  // Shopware erwartet den Access-Key und die Session-Tokens in Request-Headern.
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "sw-access-key": accessKey,
    "sw-context-token": contextToken || "",
    "sw-customer-token": customerToken || "",
  };

  try {
    // Optionaler Kompatibilitaetsmodus fuer lokale Shopware-Server mit selbstsigniertem TLS.
    // Der vorherige Node.js-Wert wird anschliessend wiederhergestellt.
    const allowSelfSigned = process.env.SHOPWARE_ALLOW_SELF_SIGNED === "true";
    const previousTlsMode = process.env.NODE_TLS_REJECT_UNAUTHORIZED;

    if (allowSelfSigned) {
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
    }

    let upstream: Response;
    try {
      // Fragt Shopware ohne Cache nach den Daten des angemeldeten Kunden.
      upstream = await fetch(accountUrl, {
        method: "POST",
        headers,
        cache: "no-store",
      });
    } finally {
      if (allowSelfSigned) {
        if (previousTlsMode === undefined) {
          delete process.env.NODE_TLS_REJECT_UNAUTHORIZED;
        } else {
          process.env.NODE_TLS_REJECT_UNAUTHORIZED = previousTlsMode;
        }
      }
    }

    // Liest Shopwares JSON-Antwort; bei einem ungueltigen JSON-Body wird ein leeres Objekt verwendet.
    const data = await upstream.json().catch(() => ({}));

    // Shopware-Fehler werden mit passendem HTTP-Status an den Frontend-Aufrufer weitergegeben.
    if (!upstream.ok) {
      return NextResponse.json(
        {
          error: data?.errors?.[0]?.detail || data?.errors?.[0]?.title || "Fehler beim Abrufen der Kundendaten.",
        },
        { status: upstream.status }
      );
    }

    // Gibt nur die benoetigten Kundendaten zurueck, nicht die gesamte Shopware-Antwort.
    return NextResponse.json({
      loggedIn: true,
      salutation: data?.salutation || null,
      firstName: data?.firstName || "",
      lastName: data?.lastName || "",
      email: data?.email || "",
      customerEmail: data?.customerEmail || null,
    });
  } catch (error) {
    // Netzwerkfehler werden protokolliert und als Bad Gateway an den Aufrufer gemeldet.
    console.error("Fetch customer error:", error);
    return NextResponse.json(
      { error: "Shopware API ist nicht erreichbar." },
      { status: 502 }
    );
  }
}
