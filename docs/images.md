# Recursos gráficos de demostración

Las ilustraciones SVG de `public/images/` son originales del proyecto y no representan fotografías ni productos reales. La vista HTML usa únicamente esas ilustraciones. Next.js intenta cargar tres imágenes ilustrativas de Pexels y usa las SVG locales si fallan. Las URLs CDN no pudieron comprobarse en el entorno de generación. Antes de comercializar, reemplazarlas por fotografías propias optimizadas, o comprobar disponibilidad y términos de licencia de las referencias:

- https://www.pexels.com/photo/bouquet-of-fresh-sunflowers-wrapped-in-craft-paper-on-table-9168326/
- https://www.pexels.com/photo/sunflower-and-white-rose-bouquet-in-warm-tones-29658176/
- https://www.pexels.com/photo/woman-holding-a-sunflower-bouquet-outdoors-33822681/

No se afirma que esas fotografías correspondan a los productos del negocio. Evitar conexiones remotas de imágenes en producción si se desea reducir dependencias externas y solicitudes de terceros.
