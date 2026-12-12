<div align="center">

# Adonay Rodríguez

**Software engineer full-stack · Plataformas SaaS e IA aplicada**

Un portfolio personal hecho como una sala 3D por la que se navega: cada proyecto es un objeto de partículas.

[**adonayrodriguez.vercel.app**](https://adonayrodriguez.vercel.app) · [LinkedIn](https://www.linkedin.com/in/adonay-rodriguez91/) · [Read in English](./README.md)

![Next.js](https://img.shields.io/badge/Next.js-16.5-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-149eca?logo=react&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.187-000?logo=threedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38bdf8?logo=tailwindcss&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-runtime-fbf0df?logo=bun&logoColor=000)

<br />

<img src="./docs/index.webp" alt="Índice de proyectos: una sala de hormigón con un objeto de partículas en el centro y el título del proyecto a la derecha" width="100%" />

</div>

## La idea

La mayoría de los portfolios son una lista de tarjetas. Este es un lugar. Entras en una sala de hormigón en penumbra y los proyectos no se describen primero: cada uno aparece como un objeto de decenas de miles de partículas que se reordenan al pasar al siguiente. Solo después se lee de qué trata.

Todo lo que hay en la escena se genera con código. No hay modelos 3D, texturas ni imágenes que descargar: la sala, los materiales y las nueve formas de los proyectos se crean al cargar, así que la página pesa poco, y cada forma sale de una semilla, así que es idéntica en cada visita.

La web es bilingüe (español e inglés), sigue funcionando sin WebGL y respeta la preferencia de movimiento reducido.

## Un recorrido

| | |
|---|---|
| <img src="./docs/project.webp" alt="Ficha de un proyecto con la descripción a la izquierda y paneles de secciones a la derecha, sobre la sala desenfocada" /> | <img src="./docs/about.webp" alt="Página Sobre mí con la figura de capas de partículas junto al titular y los enlaces de contacto" /> |
| **Fichas de proyecto.** La sala se desenfoca y se queda en reposo detrás del texto, mientras cuatro paneles recorren el proyecto, sección a sección. | **Sobre mí.** La figura va de la base de datos a la interfaz: un cilindro de datos, una malla de servicios y una pantalla, unidos por flujos. |

<p align="center">
  <img src="./docs/mobile.webp" alt="El índice en un móvil: la hélice de partículas arriba, y el título del proyecto y los controles táctiles abajo" width="300" />
  <br />
  <sub>En el móvil el título y los controles bajan a la parte inferior, al alcance del pulgar.</sub>
</p>

## Los objetos

Cada proyecto tiene su propia forma, elegida para contar algo del trabajo antes que el texto.

| Proyecto | Forma | Qué representa |
|---|---|---|
| Agentes de voz | `wave` | Una esfera envuelta en bandas, como una onda de sonido alrededor de un núcleo |
| Recobro B2B | `stack` | Discos apilados: un libro de cuentas visto como una base de datos |
| Gateway turístico | `funnel` | Corrientes que bajan en espiral hasta un anillo: muchos proveedores, una sola API |
| Yndika · Triniom | `portfolio` | Un gráfico radial de una cartera de clientes: una columna por cliente, unas pocas con alertas encendidas, un arco de seguro de crédito y un anillo por el que pasa el dinero |
| HYROX Coach | `pulse` | El anillo de un reloj atravesado por un pulso |
| Registro de decisiones | `helix` | Una doble hélice con nodos: decisiones en una línea de tiempo |
| Automatizaciones con agentes | `graph` | Una red de nodos conectados: agentes y pasos de un flujo |
| Reels con IA | `frame` | Un marco vertical 9:16 con una superficie ondulada dentro |
| Arnés de agentes | `shield` | Un icosaedro de aristas alrededor de un núcleo: la jaula que pone límites a los agentes |
| *Sobre mí* | `layers` | De la base de datos a la interfaz |

Al cambiar de proyecto, cada partícula viaja desde donde está hasta su sitio en la forma siguiente, se dispersa a mitad de camino y vuelve a juntarse.

## Qué tiene

- **Sala 3D procedural.** Un atrio de hormigón con una losa suspendida sobre un estanque, luces cálidas a ras de suelo, polvo y un haz de luz, con three.js a través de React Three Fiber.
- **Transformación de partículas en un shader.** Hasta 26.000 partículas por forma (14.000 en el móvil), animadas en la GPU con un vertex shader propio.
- **Posprocesado.** Bloom, grano de película, viñeta y una leve aberración cromática en los bordes.
- **Entrada automática.** La sala se dibuja en líneas y se ilumina en unos dos segundos. Cualquier tecla, clic o toque la salta, y solo se ve en la primera visita de la sesión.
- **Navegación según el dispositivo.** Flechas del teclado, rueda o trackpad (un proyecto por gesto), flechas en pantalla y controles táctiles en el móvil.
- **Una línea guía** que une el título del proyecto con el borde real de la silueta del objeto y se recalcula en cada fotograma mientras gira.
- **Cambio de idioma sin cortes.** Al pasar de `/es` a `/en` la cámara, el giro y el proyecto actual se quedan exactamente donde estaban.
- **Alternativas cuando algo falla.** Sin WebGL la sala se sustituye por un fondo y la web sigue funcionando. Detrás de una ficha, la escena deja de pintarse cuando se ha asentado.

## Tecnología

| Capa | Elección |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) App Router, generación estática y `proxy.ts` para el idioma |
| Interfaz | [React 19](https://react.dev), Server Components por defecto y componentes de cliente solo para la capa interactiva (escena, HUD y entrada) |
| 3D | [three.js](https://threejs.org) + [React Three Fiber](https://r3f.docs.pmnd.rs), shaders GLSL propios y pasadas de `EffectComposer` |
| Estilos | [Tailwind CSS 4](https://tailwindcss.com) con el tema en CSS y una variante `wide` propia para la maquetación de escritorio |
| Lenguaje | TypeScript en modo estricto |
| Herramientas | [Bun](https://bun.sh) para instalar, ejecutar y probar |
| Alojamiento | [Vercel](https://vercel.com), con despliegue en cada push a `main` |

## Puesta en marcha

Necesitas [Bun](https://bun.sh).

```bash
bun install
bun run dev        # http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `bun run dev` | Servidor de desarrollo |
| `bun run build` | Compilación de producción (páginas estáticas en los dos idiomas) |
| `bun run start` | Sirve la compilación de producción |
| `bun run typecheck` | Comprobación de tipos |
| `bun test` | Tests unitarios |

## Estructura

```text
src/
├── app/
│   ├── [lang]/                  # Layout raíz y páginas de /es y /en
│   │   ├── page.tsx             # Índice de proyectos
│   │   ├── work/[slug]/page.tsx # Fichas de proyecto
│   │   ├── about/page.tsx       # Sobre mí
│   │   └── opengraph-image.tsx  # Imagen para compartir, generada por idioma
│   ├── global-not-found.tsx     # 404 en el idioma de quien visita
│   ├── sitemap.ts · robots.ts
│   └── globals.css              # Tokens del tema, la variante `wide`, estilos de la entrada y del HUD
├── content/                     # Todos los textos de la web, en español e inglés
│   ├── projects.ts              # Los nueve proyectos
│   ├── site.ts                  # Textos de la interfaz, Sobre mí, datos personales y enlaces
│   ├── seo.ts · locale.ts       # Metadatos, hreflang y detección del idioma
│   └── *.test.ts
├── lab/                         # La experiencia
│   ├── LabProvider.tsx          # Estado compartido: vista, proyecto activo, entrada
│   ├── Gate.tsx                 # Entrada automática
│   ├── Hud.tsx · IndexView.tsx  # Interfaz sobre la escena y navegación del índice
│   ├── Stage.tsx                # Carga la escena, con alternativa sin WebGL
│   ├── shapes.ts                # Las diez formas de partículas y el borde de la silueta
│   ├── shapes.test.ts
│   └── scene/                   # Sala, partículas, dirección de cámara y posprocesado
└── proxy.ts                     # Redirige al idioma preferido de quien visita
```

## Cómo funciona

**Rutas e idiomas.** Todas las páginas cuelgan de `/[lang]`. El proxy lee `Accept-Language` (respetando los pesos `q`) y redirige `/` y cualquier ruta sin idioma a `/es` o `/en`. Las páginas se generan de antemano en los dos idiomas, cada una con sus metadatos, sus alternativas `hreflang` y su entrada en el sitemap, más una imagen para compartir por idioma. Las URL de la versión anterior de la web redirigen de forma permanente a su nuevo sitio.

**Un solo estado para toda la experiencia.** `LabProvider` guarda la vista actual (`gate`, `index`, `detail`, `about`) y el proyecto activo. Lo que cambia en cada fotograma, como el puntero, el progreso de la entrada o el punto de anclaje de la línea guía, vive en un objeto fuera de React para que la escena nunca provoque renders a 60 fps.

**La escena.** `Scene.tsx` crea el canvas y un director que lleva la cámara a un encuadre por vista y lo adapta a la proporción de la ventana. `Particles.tsx` mantiene dos búferes de posiciones, *origen* y *destino*, y el vertex shader los mezcla con un retardo distinto para cada partícula, que es lo que produce la transición de dispersión y reagrupamiento. Las formas se generan la primera vez que se usan, con un generador aleatorio con semilla, y se guardan, así que son idénticas en cada carga.

**Los textos como datos.** Todo el texto está en `src/content`, tipado para que cada cadena exista en los dos idiomas. Para añadir un proyecto basta con una entrada nueva en `projects.ts` y elegir una forma.

## Calidad

- **Accesibilidad.** El contenido queda inerte y fuera del alcance de los lectores de pantalla hasta que termina la entrada, después el foco pasa al contenido principal, la escena está marcada como decorativa y `prefers-reduced-motion` acorta la entrada y calma la animación.
- **Rendimiento.** Menos partículas y menos resolución en el móvil, una escena que deja de pintarse detrás de las fichas y three.js cargado solo en el cliente, después del contenido.
- **Tests.** Las formas se comprueban (puntos finitos y acotados, determinismo y borde de la silueta), igual que la detección del idioma y la redirección por idioma. Los tests de contenido exigen slugs únicos y válidos en una URL, cuatro secciones por proyecto, ningún texto vacío en ningún idioma, las mismas claves de interfaz en los dos idiomas y ningún nombre de producto privado.

## Despliegue

La web está alojada en Vercel y se despliega sola con cada push a `main`. No necesita variables de entorno.

## Contacto

**Adonay Rodríguez**, Madrid · [adonaydaniel16@gmail.com](mailto:adonaydaniel16@gmail.com) · [LinkedIn](https://www.linkedin.com/in/adonay-rodriguez91/)

<sub>© 2026 Adonay Rodríguez.</sub>
