# Data.signers

Web responsive para aprender a seleccionar y aplicar métricas de experiencia de usuario. Recrea las pantallas del prototipo de tesis y puede ejecutarse localmente.

## Ejecutar

Usa Node.js 20.19+ o 22.12+.

```sh
npm ci
npm run dev
```

Abre la URL local que muestra Vite. Para compilar y probar la versión de producción, ejecuta `npm run build` y luego `npm run preview`. La compilación queda en `dist/`. Si la alojas en un servidor estático, configura las rutas de la aplicación para servir `index.html` y los archivos de `assets/` con sus URL directas.

## Contenido e interacción

- El catálogo usa una copia local de las 13 fichas de Métricas TP2, revisada el 10 de diciembre de 2026. Las tarjetas muestran nombre, traducción, descripción y categorías. Cada ficha incluye los roles de Notion y enlaza a su entrada desde «Recursos». Para actualizar la copia, edita `src/metrics.js`. [Base Métricas TP2](https://app.notion.com/p/16eaf8f94f1182c7bb0101d565affb4c?v=84baf8f94f1183c7a63c887cd2a3c4d6)
- El orden de los filtros y las relaciones de las métricas siguen la base CATEGORÍAS. Los colores y degradados siguen el Design System y las Brand Guidelines de Figma. Las categorías están en `src/content.js` y los valores de la paleta están en `src/styles.css`. [Base CATEGORÍAS](https://app.notion.com/p/39faf8f94f11822c952c81efd2d25142?v=432af8f94f1180aa882d000ce4acfc82)
- La búsqueda admite términos en español e inglés, con o sin tildes. El catálogo conserva el término y los filtros en la URL. «Descubre más» en HEART abre la dimensión seleccionada y cada tarjeta de Roles abre una selección de métricas para ese perfil.
- La ficha de retención incorpora el ejemplo de cálculo, los contextos de aplicación, los casos, las empresas, el consejo y los recursos de Notion. En las fichas con solo datos de catálogo se conservaron las fórmulas y los ejemplos ilustrativos ya incluidos en la web. Se reutilizaron las ilustraciones locales del prototipo porque el conector no entregó los adjuntos de la base nueva.
- Los guardados se conservan en el navegador. La página de Usuario sigue en construcción como en el prototipo. Los nombres de redes sociales del pie reproducen la referencia visual y pueden enlazarse cuando se definan las cuentas.
- Se usa Futura cuando el sistema la tiene instalada, con Outfit como alternativa incluida. Roboto, las fuentes alternativas y las ilustraciones se sirven localmente.

## Referencias de diseño

- [Prototipo](https://www.figma.com/design/JKMNJLXh6mUugCM1uvVxZx/Datasigners_Proto?node-id=6383-168)
- [Guía de marca](https://www.figma.com/design/JKMNJLXh6mUugCM1uvVxZx/Datasigners_Proto?node-id=12416-10542)
- [Sistema de diseño](https://www.figma.com/design/JKMNJLXh6mUugCM1uvVxZx/Datasigners_Proto?node-id=12515-10234)
- [Arquitectura y flujos](https://www.figma.com/design/JKMNJLXh6mUugCM1uvVxZx/Datasigners_Proto?node-id=12488-15802)
