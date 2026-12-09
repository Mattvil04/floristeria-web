# Publicación

## Vercel
1. Subir el proyecto a un repositorio Git privado o público, sin node_modules ni secretos.
2. Importarlo desde Vercel; framework Next.js, comando `npm run build` y configuración automática de salida estática según el preset.
3. Confirmar que `out/` se genera, que las rutas dinámicas fueron exportadas y que los enlaces funcionan.
4. Añadir el dominio propio en la configuración del proyecto y seguir los registros DNS que indique el proveedor; confirmar HTTPS.

## Netlify u otro alojamiento estático
Importar el repositorio y configurar `npm run build` y directorio de publicación `out`. Para evitar un runtime de Next innecesario, usar modo de despliegue de sitio estático y verificar la configuración del proveedor. Cada ruta tiene barra final e index.html. No añadir una reescritura global de SPA.

## Antes de indexar
Completar datos reales, imágenes y textos; configurar dominio HTTPS en business.json; desactivar `demo` solo tras revisar todos los productos, política de privacidad y pedidos. Reconstruir y publicar. Comprobar sitemap, robots y URL canónica; registrar el sitio en Google Search Console si corresponde.

Referencia técnica: https://nextjs.org/docs/app/guides/static-exports y https://nextjs.org/docs/app/api-reference/functions/generate-static-params
