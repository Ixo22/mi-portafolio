# alberto-garcia.dev

Mi portfolio: experiencia, proyectos con caso de estudio y CV. En producción en [alberto-garcia.dev](https://www.alberto-garcia.dev), en español e inglés.

Hecho con Next.js, React, TypeScript y Tailwind CSS, y desplegado en Vercel.

## Dónde está cada cosa

- `src/lib/content.ts`: todos los textos, en los dos idiomas.
- `src/app/proyectos/`: casos de estudio de F1nalLap, Plan Tracker y Dynamic Language.
- `src/app/api/status/`: estado en directo de la API de F1nalLap.
- `src/app/api/contact/`: envío del formulario de contacto.
- `public/`: CV descargable. `/cv.pdf` redirige al archivo actual.

## En local

```bash
npm install
npm run dev   # http://localhost:3000
```

Las variables de entorno están en `.env.example`.
