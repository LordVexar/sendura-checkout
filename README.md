# Sendura Checkout

SaaS para tiendas Shopify y ventas por WhatsApp / SellerChat / TikTok / Instagram.
Un **botón inteligente de "Finalizar compra"** pregunta ciudad antes del pago.
Si la ciudad está en cobertura local, el pedido entra a **Sendura** por API.
Si no, continúa al **checkout normal de Shopify**.

> **Local a Sendura. Nacional a Shopify. Sin duplicados.**

---

## 1. Stack

- Next.js 14 (App Router) + TypeScript
- TailwindCSS 3
- Framer Motion
- Recharts
- lucide-react
- Zustand (estado del onboarding y cuenta en localStorage)

---

## 2. Setup local

```bash
cd senduracheckout
cp .env.example .env.local         # rellena tus credenciales
npm install
npm run dev
```

Abre <http://localhost:3000>.

Para ver la vista demo con tienda de ejemplo precargada:

```bash
NEXT_PUBLIC_DEMO_MODE=true npm run dev
```

Luego visita <http://localhost:3000/demo>.

---

## 3. Estructura

```
app/
  page.tsx                      Landing pública (dark)
  precios/                      Planes
  registro/  login/             Auth
  checkout/[sessionId]/         Checkout público (Sendura Local)
  demo/  demo/dashboard/        Entrada al modo demo
  dashboard/                    Panel privado
    layout.tsx                  Sidebar + topbar + mobile drawer
    page.tsx                    Resumen, KPIs, gráfica, panel onboarding
    onboarding/                 Stepper persistente
    pedidos/  pedidos/[id]/     Listado + detalle con timeline
    cobertura/                  City Router builder + simulador
    city-router/                Configuración del botón inteligente
    checkout-manual/            Generador de links manuales con SKU
    shopify/                    Estado de conexión + checklist
    whatsapp/                   Conexión + plantillas + probar envío
    uso/                        Plan + alertas + historial
    configuracion/              Cuenta · tienda · notificaciones · API · reset
  api/
    sendura/orders/             POST → crea orden en Sendura API
    whatsapp/send-guide/        POST → envía guía PDF/texto al cliente

components/
  brand/      logo, flow-diagram, plan-usage-bar
  landing/    navbar, hero (routing console), sections (8-card bento)
  dashboard/  sidebar (desktop + drawer móvil), topbar, etc.
  ui/         button, card, badge, input, switch, searchable-select,
              tabs, confirm-dialog, toast, copy-button, animated-number,
              empty-state, skeleton, status-badge

lib/
  config.ts        IS_DEMO + SERVER_ENV centralizado
  mock-data.ts     SOLO tipos + catálogos neutros (departamentos, planes)
  demo-data.ts     Datos de ejemplo (FEM Suplementos, María Camila, etc.)
  user-store.ts    Zustand persistente (cuenta real)
  app-data.ts      Hook useAppData() → demo | real según IS_DEMO
  sendura-api.ts   Cliente Sendura (server-only)
  shopify.ts       Scaffold integración Shopify
  whatsapp.ts      Cliente WhatsApp Cloud API (server-only)
  utils.ts         cn(), formatCOP, etc.
```

---

## 4. Modo demo vs producción

| Estado                                | Resultado                                                                                           |
| ------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_DEMO_MODE=true`          | El dashboard carga FEM Suplementos con 1.842 pedidos, plan Growth y métricas reales de ejemplo.    |
| `NEXT_PUBLIC_DEMO_MODE=false` (prod) | El dashboard arranca vacío. KPIs en cero, empty states profesionales, panel "Termina de configurar". |

La ruta pública `/demo` explica el modo y enlaza a `/demo/dashboard`, que:

- Si `IS_DEMO=true` → redirige a `/dashboard` (que ya muestra demo).
- Si `IS_DEMO=false` → muestra cómo activarlo.

---

## 5. Variables de entorno

Todas en `.env.example`. Mínimas para producción:

| Variable                              | Para qué                                                                |
| ------------------------------------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`                 | URL pública (sin slash final), ej. `https://app.sendura-checkout.co`. |
| `NEXT_PUBLIC_DEMO_MODE`               | `false` en producción.                                                  |
| `DATABASE_URL`                        | Postgres recomendado.                                                   |
| `SENDURA_API_URL`                     | `https://sendura.edgasanc.com` (default).                               |
| `SENDURA_API_TOKEN`                   | Token `snd_…` que te entrega Sendura por tienda.                        |
| `SENDURA_AUTH_MODE`                   | `bearer` (default) o `shop-token`.                                      |
| `SHOPIFY_CLIENT_ID`                   | Public Key de tu app Shopify.                                           |
| `SHOPIFY_CLIENT_SECRET`               | Private Key.                                                            |
| `SHOPIFY_APP_URL`                     | URL pública donde corre tu app.                                         |
| `SHOPIFY_REDIRECT_URI`                | Callback OAuth, ej. `${APP_URL}/api/shopify/oauth/callback`.            |
| `SHOPIFY_SCOPES`                      | Permisos.                                                               |
| `SHOPIFY_WEBHOOK_SECRET`              | Para validar HMAC.                                                      |
| `NEXT_PUBLIC_SHOPIFY_APP_INSTALL_URL` | (opcional) Listing público del App Store.                               |
| `WHATSAPP_ACCESS_TOKEN`               | Token largo de Meta.                                                    |
| `WHATSAPP_PHONE_NUMBER_ID`            | ID del número.                                                          |
| `WHATSAPP_BUSINESS_ACCOUNT_ID`        | WABA ID.                                                                |
| `WHATSAPP_VERIFY_TOKEN`               | Verify token del webhook (lo defines tú).                               |

Sin token de Sendura ni de WhatsApp, los endpoints `/api/sendura/orders` y
`/api/whatsapp/send-guide` siguen funcionando en **modo simulado** (devuelven
respuestas creíbles para QA local).

---

## 6. Cómo conectar Sendura API

Documentación oficial:

```
POST https://sendura.edgasanc.com/api/v1/orders
Content-Type: application/json
Authorization: Bearer snd_tu_token
```

(o `X-Shop-Token: snd_tu_token` si configuras `SENDURA_AUTH_MODE=shop-token`).

### 6.1 Payload (lo arma el frontend, lo valida el backend)

```json
{
  "order_number": "#SCH-10023",
  "shopify_id": "shopify_cart_abc123",
  "customer_name": "Juan Pérez",
  "customer_email": "juan@example.com",
  "customer_phone": "3001234567",
  "shipping_address_1": "Calle Falsa 123",
  "shipping_address_2": "Apto 101, Torre 3. Dejar en portería.",
  "shipping_city": "Bogotá",
  "shipping_province": "Bogotá, D.C.",
  "shipping_country": "Colombia",
  "notes": "Canal: Shopify | Ruta: Sendura Local | Pago: Contraentrega",
  "total_price": 90000,
  "financial_status": "pending",
  "items": [
    { "sku": "TSHIRT-BLK-M", "name": "Camiseta Básica Negra - M", "quantity": 2, "price": 45000 }
  ]
}
```

**El SKU debe existir y estar activo en Inventarios de Sendura.** El frontend
exige el SKU en checkout manual y en el checkout público antes de llamar a la
API.

### 6.2 Respuesta exitosa (201)

```json
{
  "status": "success",
  "message": "Order created successfully",
  "order_id": 91823,
  "order_number": "#ORD-8512",
  "guia_number": "830123456789"
}
```

Si la respuesta trae `guide_pdf_url`, `pdf_url`, `pdf_base64`, etc., el
endpoint `/api/sendura/orders` lo expone como `guide_pdf_url` /
`guide_pdf_base64` y marca `guide_pdf_status: "available"`. Si no, queda en
`pending` y se muestra al usuario "Guía generada. PDF pendiente de
sincronización."

### 6.3 Errores manejados

| HTTP | Code              | Texto mostrado                                                       |
| ---- | ----------------- | -------------------------------------------------------------------- |
| 401  | `unauthorized`    | "Token de Sendura inválido o tienda inactiva."                       |
| 422  | `out_of_coverage` | "Provincia … fuera de cobertura" — sugiere enviar a Shopify.          |
| 422  | `sku_invalid`     | "El SKU del producto no existe o no está activo en Inventarios..." |
| 500  | `server_error`    | "Sendura no respondió correctamente. Guardamos el pedido para reintento." |

### 6.4 Idempotencia

`lib/sendura-api.ts → buildIdempotencyKey()` arma una key con:

```
storeId | checkoutSessionId | cartToken | customerPhone | totalPrice
```

El handler la devuelve junto con la respuesta para que tu DB la use como
`UNIQUE` y prevenga doble creación si el cliente hace doble clic o si llega un
webhook de pago repetido.

---

## 7. Cómo conectar Shopify

1. Tu compañero crea la app Shopify (Partner Dashboard).
2. Configura como `Redirect URL`:
   ```
   ${NEXT_PUBLIC_APP_URL}/api/shopify/oauth/callback
   ```
3. Llena en `.env.local`:
   - `SHOPIFY_CLIENT_ID`
   - `SHOPIFY_CLIENT_SECRET`
   - `SHOPIFY_APP_URL`
   - `SHOPIFY_REDIRECT_URI`
   - `SHOPIFY_SCOPES`
   - `SHOPIFY_WEBHOOK_SECRET`
4. (Opcional) Si la app ya está publicada en el App Store, pon
   `NEXT_PUBLIC_SHOPIFY_APP_INSTALL_URL` con el listing público.
5. `lib/shopify.ts` ya expone `buildShopifyInstallUrl(shopDomain)` y
   `buildShopifyAdminUrl(shopDomain)` para usar desde la página
   `/dashboard/shopify`.
6. **Falta implementar** el route handler real
   `/api/shopify/oauth/callback`: tu compañero lo conecta cuando tenga el
   handshake OAuth listo.

---

## 8. Cómo conectar WhatsApp

1. Crea una app de WhatsApp Business Cloud API en Meta for Developers.
2. Genera el token largo de System User.
3. Llena `.env.local`:
   - `WHATSAPP_ACCESS_TOKEN`
   - `WHATSAPP_PHONE_NUMBER_ID`
   - `WHATSAPP_BUSINESS_ACCOUNT_ID`
   - `WHATSAPP_VERIFY_TOKEN`
4. Aprueba las plantillas que se muestran en `/dashboard/whatsapp`
   (Confirmación, Guía PDF lista, En ruta, Entregado).
5. El endpoint `/api/whatsapp/send-guide`:
   - Si recibe `pdfUrl`, envía como `document`.
   - Si no, envía un mensaje de texto con el `guia_number`.
   - Sin token → modo demo (mensajes simulados).

---

## 9. Cómo configurar dominio

1. Apunta tu DNS (`A`/`CNAME`) al hosting (Vercel, AWS, etc).
2. En el panel del hosting, configura SSL y el dominio.
3. Actualiza:
   - `NEXT_PUBLIC_APP_URL=https://app.tu-dominio.com`
   - `SHOPIFY_APP_URL` y `SHOPIFY_REDIRECT_URI` con el mismo dominio.
4. En el Partner Dashboard de Shopify, actualiza las URLs de OAuth y
   webhooks.
5. En Meta for Developers, actualiza la URL del webhook de WhatsApp.

---

## 10. Scripts

```bash
npm run dev        # Next.js dev
npm run build      # build de producción
npm run start      # arranca la build
npm run lint       # eslint
```

`npm run build` tiene que pasar sin errores antes de desplegar.

---

## 11. Qué queda preparado para Sendura API

- [x] Cliente tipado con dos modos de auth.
- [x] Validación de SKU y campos requeridos antes de llamar.
- [x] Mapeo correcto al payload oficial.
- [x] Manejo de 201, 401, 422 (cobertura y SKU), 500 y errores de red.
- [x] Idempotency key local para anti-duplicados.
- [x] Extracción de PDF (`guide_pdf_url`, `pdf_url`, `pdf_base64`, etc).
- [x] Estado `guide_pdf_status: available | pending` para la UI.
- [x] Modo demo que simula respuestas creíbles sin token.

Pendiente del lado de Sendura (cuando definan endpoints):

- [ ] `getSenduraOrder(orderId)` — consultar estado.
- [ ] `getSenduraGuidePdf(guiaNumber)` — descargar PDF a posteriori.
- [ ] `cancelSenduraOrder(orderId)`.
- [ ] `syncSenduraStatus(orderId)` — polling o webhook.

---

## 12. Checklist final antes de lanzar

- [ ] `NEXT_PUBLIC_DEMO_MODE=false`.
- [ ] `SENDURA_API_TOKEN` real configurado.
- [ ] Token Shopify (CLIENT_ID/SECRET) + redirect URI con el dominio final.
- [ ] Token WhatsApp + plantillas aprobadas por Meta.
- [ ] Dominio apuntando y SSL activo.
- [ ] `npm run build` pasa.
- [ ] Una compra de prueba a Bogotá crea la orden en Sendura y devuelve
      `guia_number`.
- [ ] Una compra de prueba a Cali se redirige a Shopify.
- [ ] El SKU usado en el checkout existe en Inventarios de Sendura.

---

## 13. Paleta

| Color                | Hex       |
| -------------------- | --------- |
| Azul Sendura         | `#2563EB` |
| Cian / teal          | `#00D8B6` |
| Azul oscuro          | `#06111F` |
| Fondo claro          | `#F8FAFC` |
| Texto principal      | `#0F172A` |
| Verde éxito          | `#16A34A` |
| Morado nacionales    | `#7C3AED` |
| Rojo error           | `#EF4444` |
| Amarillo pendiente   | `#F59E0B` |
