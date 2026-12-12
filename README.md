# Web_Vitae_DCJ

Web personal estática (CV, portfolio de proyectos y blog) construida con **Astro** y **CSS nativo**, bilingüe (**ES** por defecto en `/` y **EN** en `/en/`) y con soporte de tema **claro/oscuro**.

- **Publicación:** `https://diego-contreras-jimenez.github.io/Web_Vitae_DCJ/` (GitHub Pages vía `.github/workflows/deploy.yml`).
- **Espejo:** GitLab (solo espejo de repositorio Git).

## Requisitos

- Node.js LTS y npm.

## Comandos principales

```bash
npm install        # Instalar dependencias
npm run dev        # Servidor de desarrollo en http://localhost:4321/Web_Vitae_DCJ/
npm run check      # Comprobación de tipos de Astro y TypeScript
npm run build      # Compilación estática en dist/
npm run preview    # Vista previa de la compilación estática
```

> **Nota para PowerShell en Windows:** si la política de ejecución bloquea `npm.ps1`, puedes ejecutar `npm.cmd run dev` (o habilitar scripts locales con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`).

## Dónde editar el contenido

- **Perfil y enlaces sociales:** `src/data/profile.ts`
- **Currículum (experiencia, formación, habilidades, idiomas):** `src/data/cv.ts`
- **Proyectos:** `src/content/projects/es/*.md` y `src/content/projects/en/*.md`
- **Artículos del blog:** `src/content/blog/es/*.md` y `src/content/blog/en/*.md`
- **Textos de la interfaz:** `src/i18n/ui.ts`
- **Estilos y tema claro/oscuro:** `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/print.css`

Consulta `AGENTS.md` para conocer todas las convenciones del proyecto.
