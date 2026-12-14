# Instalación del WordPress headless

Cómo está montado el WordPress que usa la web (staging: https://vilaxheadless.staging.vilax.es) y cómo
replicarlo en otro entorno (p. ej. producción).

## Plugins

| Plugin | Para qué |
|---|---|
| WPML + String Translation | Idiomas `es`, `ca`, `en` (código WPML `en-us`) y traducción de cadenas (biografías de autor) |
| ACF Pro | Grupos de campos (ver `docs/wordpress/acf.md`) |
| WPGraphQL | API GraphQL en `/graphql`, que Astro lee al compilar |
| WPGraphQL for ACF | Expone los campos ACF en GraphQL |
| Yoast SEO + WPGraphQL Yoast SEO | Título, descripción, robots, imagen OG y JSON-LD de cada artículo |

Ajustes: *Ajustes → Enlaces permanentes* = **Nombre de la entrada**.

## mu-plugin `vilax-headless.php`

Archivo en el repositorio: `wordpress/mu-plugins/vilax-headless.php` (versión actual: **0.4.0**).

Qué hace:

1. Registra las 3 ubicaciones de menú: `primary` (*Header: navegación principal*), `footer`
   (*Footer: columna About*) y `legal` (*Footer: enlaces legales*).
2. Activa ACF Local JSON en `wp-content/acf-json/`.
3. Hace públicas en GraphQL las imágenes subidas desde un elemento de menú (imágenes del mega menú).
4. Lanza **una** recompilación de la web 60 s después de un cambio en entradas, menús, categorías o
   autores (si `VILAX_DEPLOY_HOOK_URL` está definida).
5. Redirige las páginas públicas de WordPress a la web de Astro (si `VILAX_FRONTEND_URL` está definida).

Instalación:

1. Sube el archivo a `wp-content/mu-plugins/` (si la carpeta no existe, créala). Los mu-plugins se activan
   solos; aparecen en *Plugins → Imprescindibles*.
2. Crea la carpeta `wp-content/acf-json/` con permisos de escritura.
3. Opcional, en `wp-config.php`:

   ```php
   define( 'VILAX_DEPLOY_HOOK_URL', 'https://…' );   // webhook de recompilación del hosting (pendiente)
   define( 'VILAX_FRONTEND_URL', 'https://www.vilax.es' ); // redirigir las páginas públicas de WP
   ```

   Hoy ninguna de las dos está definida en staging.

Cuando el archivo cambia en el repositorio, se sube su número de versión y hay que volver a subirlo al
servidor (en local no hay PHP para probarlo).

## Grupos ACF y menús

- Grupos de campos: `docs/wordpress/acf.md` (los JSON para importar están en `wordpress/acf-json/`).
- Menús: `docs/wordpress/menus.md`.
