# Portafolio de Satoshi Goto

Sitio estático hecho con Astro y TypeScript.

## Comandos

```bash
npm install       # instalar dependencias (una sola vez)
npm run dev       # servidor local en http://localhost:4321
npm run build     # genera el sitio final en dist/
npm run preview   # sirve dist/ para revisarlo antes de publicar
```

## Dónde editar

- `src/data/perfil.ts`: datos de contacto, pines del chip, experiencia, habilidades y formación.
- `src/data/proyectos.ts`: cada proyecto genera su página en `/proyectos/<slug>`. Para sumar uno, agrega un objeto a la lista.
- `public/cv/CV_Satoshi_Goto.pdf`: el CV que se descarga desde la web. Reemplázalo cuando actualices el CV.
- `public/foto.png`: la foto de la sección "Sobre mí".

## Publicar

1. Sube el proyecto a un repositorio en GitHub.
2. En Vercel o Netlify, importa el repositorio. Detectan Astro solos: comando `npm run build`, carpeta `dist`.
3. Si usas un dominio propio, cámbialo en `site` dentro de `astro.config.mjs`.
