# Instalación y aceptación

Node.js 22, npm y editor de código. Ejecutar `npm install`, `npm run dev`, `npm test`, `npm run typecheck` y `npm run build`. El servidor local de Next.js suele usar el puerto 3000. En caso de error de red, verificar acceso a registry.npmjs.org. Guardar el lockfile que genere npm y revisar actualizaciones de seguridad antes del despliegue.

Pruebas manuales pendientes en el entorno de destino:
- Abrir inicio, catálogo, promociones, nosotros, contacto, privacidad y las seis fichas.
- Buscar `pequena`, probar las seis categorías, combinaciones sin resultados y restablecer.
- Confirmar navegación por teclado, etiquetas accesibles, contraste, diseño a 360/768/1440 px y preferencias de movimiento reducido.
- Configurar el teléfono real y probar desde un teléfono propio, sin enviar pedidos involuntarios. Comprobar nombre y texto codificado.
- Revisar enlaces sociales, imágenes reales y política de datos. Ejecutar Lighthouse móvil y revisar métricas Core Web Vitals tras publicación.
- Comprobar que `/robots.txt`, `/sitemap.xml`, metadatos y canonical reflejen el dominio y la bandera de demostración.

Resultado local durante la generación: siete pruebas unitarias correctas. No se verificó el build por falta de acceso a npm.
