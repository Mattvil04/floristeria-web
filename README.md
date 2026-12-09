# Sol de Campo · Floristería digital

Proyecto de demostración para una floristería ecuatoriana especializada en girasoles. Next.js App Router, React, TypeScript estricto, CSS global con tokens de diseño y Lucide. Sin backend, cuentas, inventario real ni pagos.

## Inicio rápido en Windows / macOS / Linux

1. Descomprimir el ZIP y abrir la carpeta `floristeria-web` en VS Code.
2. Instalar Node.js 22 LTS o compatible y Git, si se desea control de versiones.
3. En la terminal, ejecutar:

```sh
npm install
npm run dev
```

Abrir http://localhost:3000. Para verificar y producir archivos estáticos:

```sh
npm test
npm run typecheck
npm run build
```

La compilación genera `out/`, que puede servirse con un servidor estático. No usar `next start` para una exportación estática. Para vista previa sin dependencias, abrir `vista-previa.html` con el navegador; se puede regenerar con `npm run preview`. La vista HTML usa ilustraciones locales y navegación de una sola página; no sustituye la compilación Next.js.

## Configurar el negocio

Editar `src/config/business.json`: nombre, descripción, ciudad, dirección, horario, número WhatsApp, perfiles sociales y dominio. El teléfono debe tener formato internacional `5939` seguido por ocho dígitos; no se ha incluido un número real. Los enlaces no aparecen activos hasta que se configuren. `demo: true` bloquea la indexación; mantenerlo hasta comprobar todos los datos y cambiarlo a `false` al publicar. `siteUrl` debe ser una URL HTTPS real sin ruta. No incluir credenciales en estos archivos públicos.

Editar `src/data/products.json`: cada producto tiene identificador único (`slug`), categoría, precio USD, descripción, características, disponibilidad, imagen local, fotografía opcional, indicador de destacado, precio anterior opcional y bandera `demo`. Las promociones se derivan de `previousPrice > price`. Sustituir precios, imágenes y textos por información real; cambiar `demo` de cada producto solamente cuando sea real. Editar categorías en `src/data/categories.ts`. Las fotos ilustrativas remotas son opcionales: para usar imágenes propias, añadir WebP/JPEG en `public/images/`, editar `image` y poner `photoUrl` en `null`. Los colores están en `:root` de `src/app/globals.css`. Sustituir el logo SVG por el propio. Regenerar y volver a publicar tras cada cambio.

## Estado de verificación

7 pruebas unitarias ejecutadas correctamente con Node.js 22. La instalación de dependencias y el build de Next.js no se pudieron ejecutar en el entorno de generación (DNS/red restringidos). Tampoco se verificaron las descargas de fotos de terceros ni el envío real por WhatsApp, pues falta el número. El sitio no está publicado. La vista previa HTML es autocontenida y puede abrirse sin npm. Antes de producción, instalar dependencias, revisar avisos de seguridad, generar y conservar `package-lock.json`, ejecutar las comprobaciones y validar todos los enlaces, imágenes y comportamiento móvil.

## Documentación

- [Arquitectura](docs/architecture.md)
- [Instalación y pruebas](docs/installation.md)
- [Publicación](docs/deployment.md)
- [Imágenes de referencia](docs/images.md)
