# Portafolio de Harold Flores Suazo

[Sitio público](https://harflores.github.io/) · [LinkedIn](https://www.linkedin.com/in/harflores/) · [GitHub](https://github.com/harflores/)

Portafolio interactivo de ingeniería de software, integración de sistemas, automatización y desarrollo móvil. El recorrido combina cinco demostraciones, ejemplos de habilidades interpersonales, una línea de tiempo profesional y una sección de tecnologías.

## Ejecutar en local

Necesitas Node.js y npm. El flujo de GitHub Actions usa Node.js 20. Desde la raíz del repositorio, ejecuta lo siguiente.

```bash
npm ci
npm run dev
```

Abre la dirección que indique Vite, normalmente [localhost:5173](http://localhost:5173/). Si el puerto está ocupado, usa el que aparezca en la terminal.

El sitio funciona en el navegador sin backend, claves ni archivo `.env`. El enlace de contacto abre el cliente de correo mediante `mailto:`. Aunque `@emailjs/browser` figura en `package.json`, la aplicación no lo utiliza.

## Probar las demos

Los enlaces de la tabla apuntan al servidor local en el puerto predeterminado. Las demos son simulaciones con datos de ejemplo. Las tecnologías indicadas en cada ficha corresponden al proyecto presentado. Las simulaciones están implementadas en React y TypeScript.

| Proyecto | Recorrido interactivo | Componente |
| --- | --- | --- |
| [Newen al Sur · Newen2](http://localhost:5173/#newen2) | Registrar bandejas de frambuesas Meeker, descontar la tara, calcular el pago y generar un comprobante simulado. | `NewenDemo.tsx` |
| [RestoApp](http://localhost:5173/#demo) | Cambiar el estado de una comanda en cocina y observar la actualización en salón. | `OrderDemo` en `Hero.tsx` |
| [¿A Cuánto? · ODEPA](http://localhost:5173/#odepa) | Comparar precios ficticios por kilo entre dos o más mercados. | `OdepaDemo.tsx` |
| [Pallet Store](http://localhost:5173/#pallet-store) | Filtrar modelos, consultar especificaciones y preparar una solicitud de cotización. | `PalletDemo.tsx` |
| [Escáner de tarjetas](http://localhost:5173/#ocr) | Simular el reconocimiento de una tarjeta, corregir los datos y guardar o actualizar un contacto. | `ScannerDemo.tsx` |

Las demos no procesan pagos, envían cotizaciones ni acceden a la cámara o a la agenda del dispositivo. La agenda de prueba se mantiene en memoria hasta recargar la página.

La API Java anterior de Newen al Sur aparece por separado en **Otros trabajos y antecedentes**.

## Tecnologías del sitio

- **React 18, React DOM y TypeScript 5** para la interfaz, el estado de las demos y los diálogos.
- **Vite 5** para el servidor de desarrollo y la compilación estática.
- **Tailwind CSS 3, PostCSS y Autoprefixer** para los estilos, junto con CSS propio y los iconos de Lucide React.
- **CSS y APIs del navegador** para las escenas vinculadas al desplazamiento. Las animaciones usan `animation-timeline` donde está disponible. El parallax se actualiza con `requestAnimationFrame` y `ResizeObserver`. El sitio respeta `prefers-reduced-motion`.
- **ESLint 8** y el compilador de TypeScript para la validación del código.

## Estructura

```text
├── .github/workflows/jekyll-gh-pages.yml   # Compilación y publicación en Pages
├── index.html                              # Documento raíz y metadatos
├── src/
│   ├── main.tsx                            # Montaje de React y estilos
│   ├── App.tsx                             # Orden de secciones, anclas y parallax
│   ├── assets/
│   │   ├── home/                           # Fondos de las secciones
│   │   ├── icon/                           # Iconos del sitio
│   │   └── projects/                       # Imágenes de los proyectos
│   ├── components/
│   │   ├── Header.tsx                      # Navegación y enlaces sociales
│   │   ├── Hero.tsx                        # Portada, OrderDemo y People
│   │   ├── Project.tsx                     # Fichas y acceso a las demos
│   │   ├── NewenDemo.tsx, newen.css
│   │   ├── OdepaDemo.tsx, odepa.css
│   │   ├── PalletDemo.tsx, pallet.css
│   │   ├── ScannerDemo.tsx, scanner.css
│   │   ├── Experience.tsx                  # Trayectoria profesional
│   │   ├── Skills.tsx                      # Tecnologías por especialidad
│   │   └── Contact.tsx                     # Correo y ubicación
│   ├── index.css                           # Tailwind y estilos generales
│   ├── depth.css                           # Fondos y capas de parallax
│   ├── reel.css                            # Secuencia de portada y teléfono
│   └── chapters.css                        # Escenas, línea de tiempo y transiciones
├── package.json
├── package-lock.json
└── vite.config.ts
```

Para agregar un caso destacado, incorpora la imagen en `src/assets/projects/`, registra la ficha en `featured` dentro de `Project.tsx` y conecta la demo en `CaseCard`. Conserva los identificadores de los casos existentes para mantener sus enlaces directos.

## Validación y publicación

| Comando | Función |
| --- | --- |
| `npm run lint` | Revisa `src/` con ESLint y falla si hay advertencias. |
| `npm run build` | Comprueba los tipos con `tsc --noEmit` y genera `dist/` con Vite. |
| `npm run preview` | Sirve localmente la última compilación. Ejecuta primero `npm run build`. |

Antes de publicar, comprueba las cinco demos, los enlaces directos y la navegación en escritorio y móvil. El proyecto no tiene un script de pruebas automatizadas.

El [flujo de GitHub Pages](.github/workflows/jekyll-gh-pages.yml) se activa al subir cambios a `main`. Instala las dependencias con `npm ci`, ejecuta `npm run build` y publica `dist/`. Vite usa la ruta base `/` y genera mapas de código fuente. Revisa la configuración de `build.sourcemap` antes de publicar si quieres evitar que se distribuyan esos mapas.

## 📧 Contacto
- Email: harflores.cl@gmail.com
- LinkedIn: [harflores](https://www.linkedin.com/in/harflores/)
- GitHub: [harflores](https://github.com/harflores/)
- Ubicación: Curicó, Chile

## 📄 Licencia
Este proyecto está bajo la Licencia MIT.

