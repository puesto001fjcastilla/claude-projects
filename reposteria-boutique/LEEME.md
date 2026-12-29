# Almíbar · web de pastelería con tienda y panel

Web de varias páginas, con tienda, pedidos y panel de gestión. Solo necesita **Node.js 18 o superior**: no hay que instalar nada más.

## Arrancar en tu ordenador

```
node servidor.js
```

- Web: http://localhost:4190
- Panel: http://localhost:4190/admin. La primera contraseña está en `datos/CLAVE-INICIAL.txt`. Cámbiala en **Cuenta** y el archivo se borra solo.

## Páginas

Inicio · Tienda (con categorías, buscador y orden) · Ficha de cada producto · Tartas a medida · Celebraciones (con formulario de presupuesto) · Nosotros · Contacto · Cesta y pedido · Preguntas frecuentes · Aviso legal, privacidad, cookies y condiciones.

## Qué se puede hacer desde el panel

- **Pedidos**: verlos, filtrarlos, cambiar el estado (nuevo → confirmado → en preparación → listo → entregado), añadir notas internas, llamar o escribir al cliente por WhatsApp o email, imprimirlos y descargarlos en Excel (CSV).
- **Presupuestos y mensajes** de los formularios de la web.
- **Productos**: crear, editar, borrar, ocultar, marcar como destacado en la portada, subir fotos y poner alérgenos.
- **Categorías** de la tienda, **servicios de celebraciones** y **opciones y precios de la tarta a medida**.
- **Ajustes**: abrir o cerrar los pedidos online, precio del envío, antelación, horas de entrega, días cerrados, tamaños de tarta, datos del negocio, textos de la web y preguntas frecuentes.

## Avisos por email

En el panel, **Avisos por email**:

1. Pon el email que recibe los avisos.
2. Rellena los datos de la cuenta que los envía. Hay atajos para Gmail, Outlook, IONOS y Hostinger.
3. Pulsa **Guardar y enviar email de prueba**.

Avisa de pedidos nuevos, presupuestos y mensajes. Si quieres, también manda al cliente un email con el resumen de su pedido. Si respondes a un aviso, le contestas directamente al cliente.

- **Gmail:** no vale la contraseña normal. Hay que crear una «contraseña de aplicación» (Cuenta de Google → Seguridad → Verificación en dos pasos → Contraseñas de aplicaciones).
- **Si un email falla:** el pedido se guarda igual. El error aparece en esa misma pantalla, como «Último envío».
- La contraseña del correo se guarda en `datos/correo.json`. No compartas ese archivo.

## Dónde se guarda todo

- `datos/`: archivos JSON con productos, pedidos, ajustes, etc. Si borras uno, al arrancar se vuelve a crear con los datos de ejemplo de `lib/semilla.js`.
- `public/uploads/`: fotos subidas desde el panel.

**Haz copia de esas dos carpetas.**

## Para publicarla

Necesita un hosting que ejecute Node.js y guarde archivos: un VPS, o Render o Railway con disco persistente. **No sirve** un hosting de páginas estáticas como Vercel o Netlify, porque los pedidos se guardan en el servidor. Ponla siempre con **https**.

## Pendiente antes de usarla con un cliente real

- Datos legales reales (razón social, NIF) en las páginas legales.
- Fotos reales de los productos. Mientras no haya foto, sale una ilustración.
- Configurar los avisos por email con la cuenta de correo real del negocio.
- Pago online (Redsys, Stripe…), si lo quieren. Ahora se paga al recoger o al recibir el pedido.
