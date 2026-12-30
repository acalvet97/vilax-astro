# Campos ACF que usa la web

Los grupos de campos se gestionan desde **ACF Pro** (*ACF → Grupos de campos*). Astro los lee por
GraphQL, así que **los nombres GraphQL de esta página no se pueden cambiar** sin cambiar también el
código. Si alguien los cambia, la compilación de Astro falla con un error de GraphQL (no se publica
nada roto).

## Local JSON (copia de seguridad y sincronización)

El mu-plugin activa ACF Local JSON: cada vez que guardas un grupo, ACF escribe un archivo en
`wp-content/acf-json/` del servidor (la carpeta debe existir y tener permisos de escritura).

- Para pasar grupos de staging a producción: copia los JSON y usa *ACF → Grupos de campos → Sincronizar*.
- Guarda también una copia en este repositorio, en `wordpress/acf-json/`, cuando cambie un grupo.

## Grupos

En cada grupo, en *Ajustes del grupo → GraphQL*: **Mostrar en GraphQL = Sí** y el nombre de campo
GraphQL indicado. En cada campo: **Mostrar en GraphQL = Sí** y su nombre GraphQL.
Para los campos de posts, en WPML la preferencia de traducción debe ser **Traducir**.

### Perfil de autor → `User.authorProfile`

Ubicación: *Formulario de usuario = Todos*. Archivo: `wordpress/acf-json/group_vilax_author_profile.json`
(se puede importar en *ACF → Herramientas → Importar*).

| Campo | Nombre | Tipo | Nombre GraphQL |
|---|---|---|---|
| Cargo | `job_title` | Texto | `jobTitle` |
| LinkedIn (URL) | `linkedin_url` | URL | `linkedinUrl` |

- **Foto:** viene de **Gravatar** (la del email del usuario), no se sube a WordPress. Si el autor no
  tiene Gravatar, la firma se muestra sin foto. Astro descarga y optimiza la imagen al compilar.
- **Biografía:** campo nativo *Información biográfica* del usuario (se traduce en
  WPML → Traducción de cadenas → dominio «Authors»).

### Artículo (posts) → `Post.postFields`

Grupo «Artículos Insights». Ubicación: *Tipo de contenido = Entrada*.

| Campo | Nombre | Tipo | Nombre GraphQL |
|---|---|---|---|
| TL;DR | `tldr` | Área de texto | `tldr` |
| FAQs | `faqs` | Repetidor | `faqs` |
| ↳ Pregunta | — | Texto | `tituloFaq` |
| ↳ Respuesta | — | Editor WYSIWYG | `textFaq` |

Ambos son opcionales: si están vacíos, el bloque no aparece en el artículo. En la web, el TL;DR se muestra como
«En resumen» y el título de las FAQs es el mismo en todos los artículos.

### CTA → `Post.cta`

Título de la tarjeta gris de contacto que hay al final de cada artículo. Grupo propio para reutilizarlo en otros tipos de
contenido de WordPress (p. ej. casos: basta con añadirlos a la ubicación). Ubicación: *Tipo de contenido = Entrada*.
Archivo para importar: `wordpress/acf-json/group_vilax_cta.json`.

| Campo | Nombre | Tipo | Nombre GraphQL |
|---|---|---|---|
| Título | `title` | Texto | `title` |

Es opcional: si está vacío, se usa el título genérico (`src/content/blog.ts`). El botón «Cuéntanos tu proyecto» y su enlace
a Contacto son fijos. Los campos *Antetítulo* y *Texto* del diseño anterior ya no se muestran en la web. En las páginas creadas en Astro (servicios,
landings) el texto del CTA va en el contenido de cada página, no en ACF.

### Menú: imagen de categoría → `MenuItem.megaMenu`

Imagen de cada categoría en el mega menú de Servicios (como en la web actual). Ubicación:
*Elemento de menú = Header: navegación principal*. Archivo para importar:
`wordpress/acf-json/group_vilax_menu_item_image.json`.

| Campo | Nombre | Tipo | Nombre GraphQL |
|---|---|---|---|
| Imagen | `image` | Imagen (formato: array) | `image` |
| Encuadre | `image_position` | Texto (por defecto `50% 50%`) | `imagePosition` |

Solo se rellena en las 5 categorías (segundo nivel de «Servicios»). La imagen se muestra en vertical
(4:5) y el encuadre indica qué parte se ve al recortarla («horizontal vertical», p. ej. `50% 85%`).
