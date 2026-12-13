# Web_Vitae_DCJ

Web personal académica y de portfolio de **Diego Contreras Jiménez** (Ingeniero Industrial e Investigador Predoctoral en Energía, Oxicombustión y Captura de Carbono en el Instituto CMT–UPV). Construida con **Astro** y **CSS nativo**, bilingüe (**ES** en `/` y **EN** en `/en/`), con tema **claro/oscuro**, vista de CV imprimible, formulario de contacto con Web3Forms y edición visual mediante **Pages CMS**.

- **Publicación:** `https://diego-contreras-jimenez.github.io/Web_Vitae_DCJ/` (GitHub Pages mediante `.github/workflows/deploy.yml`).
- **Espejo:** GitLab (solo espejo de repositorio Git).

---

## Comandos de desarrollo local

Requisitos: Node.js LTS y npm.

```bash
npm install        # Instalar dependencias
npm run dev        # Servidor local en http://localhost:4321/Web_Vitae_DCJ/
npm run check      # Comprobación de tipos de Astro y TypeScript
npm run build      # Compilación estática en dist/
npm run preview    # Vista previa de la compilación estática
```

> **Nota para PowerShell en Windows:** si la política de ejecución bloquea `npm.ps1`, ejecuta `npm.cmd run dev` (o habilita scripts locales con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`).

---

## Cómo editar contenido sin abrir un IDE (Pages CMS o GitHub.com)

Todo el contenido editable está separado del código Astro en archivos Markdown y JSON y conectado al archivo `.pages.yml`.

### Opción A: Usar Pages CMS (`pagescms.org`) — Recomendada

1. Entra en [https://pagescms.org](https://pagescms.org) e inicia sesión con tu cuenta de **GitHub**.
2. Selecciona el repositorio `Web_Vitae_DCJ` (rama `main`). Pages CMS leerá automáticamente el archivo `.pages.yml` y te mostrará un panel visual con todas las secciones:
   - **Blog (Español)** y **Blog (English)**
   - **Proyectos (Español)** y **Proyectos (English)**
   - **Investigación (Publicaciones)**
   - **Perfil, Enlaces y Web3Forms**
   - **Currículum Vitae (ES / EN)**
3. Realiza tus cambios y pulsa **Save**: Pages CMS crea automáticamente un commit en GitHub y GitHub Actions republica la web en ~1 minuto.

#### Cómo subir un nuevo artículo al blog
1. En Pages CMS, abre **Blog (Español)** y pulsa **Add an entry**.
2. Rellena **Título**, **Descripción breve**, **Fecha de publicación** (`YYYY-MM-DD`), **Etiquetas** y el **Contenido**.
3. Si vas a publicar versión en inglés, pon la misma **Clave de traducción** (`translationKey`, por ejemplo `hidrogeno-verde-2026`) en **Blog (Español)** y en **Blog (English)** para que el botón `ES/EN` enlace directamente entre ambos artículos.
4. Deja **Borrador** desactivado para publicarlo (si está activado, no aparecerá en la web ni en el RSS).

#### Cómo añadir una publicación científica o pegar un abstract
1. En Pages CMS, abre **Investigación (Publicaciones)**.
2. Para añadir un artículo o congreso nuevo, pulsa **Add item** y elige tipo **Revista científica** (`journal`) o **Congreso científico** (`conference`), título, autores, revista/congreso, año, ubicación/fecha (en congresos), DOI (solo el código, ej. `10.1016/...`) y el **Abstract**.
3. Para pegar los abstracts oficiales de las 7 publicaciones actuales, edita directamente el campo **Abstract** de cada entrada y guarda.

#### Cómo actualizar el CV, enlaces o proyectos
- **CV:** abre **Currículum Vitae (ES / EN)** y edita experiencia, titulaciones, títulos/enlaces de tesis/TFM/TFG, premios, habilidades o cursos.
- **Enlace de Scopus, Google Scholar o ResearchGate:** abre **Perfil, Enlaces y Web3Forms** → **Enlaces profesionales y científicos** y pega la URL correspondiente.
- **Proyectos y nuevas versiones:** abre **Proyectos (Español)** / **Proyectos (English)**, actualiza el estado, la versión actual (`currentVersion`) y añade nuevas entradas en **Historial de versiones**.

### Opción B: Editar directamente desde GitHub.com

También puedes editar cualquier archivo desde el navegador pulsando el icono del lápiz en GitHub.com y guardando en `main`:

- **Perfil, enlaces y clave de Web3Forms:** `src/data/profile.json`
- **Currículum completo (ES y EN):** `src/data/cv.json`
- **Publicaciones científicas y abstracts:** `src/data/publications.json`
- **Artículos del blog:** `src/content/blog/es/*.md` y `src/content/blog/en/*.md` (nombres en `kebab-case`, sin tildes ni espacios)
- **Proyectos:** `src/content/projects/es/*.md` y `src/content/projects/en/*.md`

---

## Archivos manuales que debes añadir o completar

### 1. Foto de perfil
Coloca tu foto profesional en:
- `public/images/profile.jpg`

Mientras no exista ese archivo, la web muestra automáticamente un retrato SVG limpio de respaldo sin errores. En cuanto subas `profile.jpg` (desde tu equipo o desde la sección **Imágenes** de Pages CMS), aparecerá automáticamente en la página de Inicio.

### 2. PDFs descargables del CV
Copia tus archivos PDF del currículum en la carpeta `public/` con estos nombres exactos:
- `public/cv-es.pdf` (botón **Descargar CV (PDF)** en `/cv/`)
- `public/cv-en.pdf` (botón **Download CV (PDF)** en `/en/cv/`)

### 3. Activar el formulario de contacto con Web3Forms (2 pasos)
El formulario de `/contacto/` y `/en/contact/` funciona en GitHub Pages sin servidor propio mediante **Web3Forms** (plan gratuito):

1. Entra en [https://web3forms.com](https://web3forms.com), introduce tu correo (`contrerasjimenezdiego@gmail.com`) en **Create your Access Key** y copia la clave que recibirás por email.
2. Pega esa clave en el campo `web3formsAccessKey` de `src/data/profile.json` (o desde Pages CMS → **Perfil, Enlaces y Web3Forms** → **Clave de acceso de Web3Forms**).

### 4. URL de Scopus y abstracts oficiales
- Sustituye el valor placeholder de `links.scopus` en `src/data/profile.json` por tu URL real de autor en Scopus.
- Pega los abstracts oficiales en `src/data/publications.json` (o desde Pages CMS).

---

Consulta `AGENTS.md` para conocer todas las convenciones técnicas del proyecto.
