# Arquitectura y evolución

- `src/app`: páginas App Router, rutas de productos por slug, metadatos, robots y sitemap.
- `src/components`: layout, portada, catálogo y componentes comunes. Los componentes cliente son los que necesitan estado (filtro e imagen alternativa).
- `src/data`: productos JSON y categorías independientes.
- `src/config`: identidad y contactos centralizados.
- `src/services`: acceso a productos, destacados y promociones. No hay API ficticia.
- `src/utils`: búsqueda normalizada, moneda, WhatsApp y SEO.
- `src/types`: contratos del catálogo.
- `public/images`: recursos locales de referencia.
- `tests`: pruebas unitarias sin dependencias externas.
- `scripts`: generador de vista previa HTML autocontenida.

Flujo: JSON -> servicio de productos -> páginas/componente de catálogo -> enlace WhatsApp generado por función pura. El sitio no registra pedidos. Para incorporar backend, reemplazar la capa de servicios por acceso a una API y adaptar las funciones a `async`; mantener los tipos y componentes de presentación. La exportación estática requiere regenerar rutas cuando cambian los productos. Si se necesita inventario en tiempo real, autenticación, carrito o checkout, migrar a un despliegue con servidor o API externa, validar precios e inventario en el servidor y proteger las credenciales. PostgreSQL y NestJS son opciones futuras, no dependencias actuales.

SEO: títulos, descripciones, Open Graph, Twitter Cards, sitemap, robots, canonical condicional y JSON-LD condicional. La demo no se indexa y no publica datos comerciales ficticios como schema real. Añadir imágenes OG propias y completar datos estructurados de ofertas solo si precios y disponibilidad se pueden verificar. Revisar el aviso de privacidad según la operación real en Ecuador.
