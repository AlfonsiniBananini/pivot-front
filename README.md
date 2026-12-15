# PIVOT — Sistema Multiplataforma de Turismo Inteligente con Motor de Inferencia en la Nube

**Team Pibbles-Tech (Grupo 7B) · Universidad Tecnológica de Xicotepec de Juárez (UTXJ)**

**Sitio:** [Abrir PIVOT en GitHub Pages](https://alfonsinibananini.github.io/pivot-front/). Para la primera publicación, habilita GitHub Pages en **Settings → Pages** y selecciona **GitHub Actions**; luego se actualiza automáticamente al cambiar `main`.

## Índice

1. [1. Identidad del proyecto](#1-identidad-del-proyecto)
2. [2. Descripción general](#2-descripción-general)
3. [3. Problemática](#3-problemática)
4. [4. Justificación](#4-justificación)
5. [5. Objetivos](#5-objetivos)
6. [6. Público objetivo](#6-público-objetivo)
7. [7. Propuesta de valor](#7-propuesta-de-valor)
8. [8. Solución propuesta y funcionamiento](#8-solución-propuesta-y-funcionamiento)
9. [9. Alcance de la primera versión](#9-alcance-de-la-primera-versión)
10. [10. Arquitectura del sistema](#10-arquitectura-del-sistema)
11. [11. Gestión y planificación del proyecto](#11-gestión-y-planificación-del-proyecto)
12. [12. Tecnologías propuestas](#12-tecnologías-propuestas)
13. [13. Roles de usuario](#13-roles-de-usuario)
14. [14. Productos y diseño de interfaces](#14-productos-y-diseño-de-interfaces)
15. [15. Evaluación del proyecto](#15-evaluación-del-proyecto)
16. [16. Relación con el ODS 4](#16-relación-con-el-ods-4)
17. [17. Estado del proyecto](#17-estado-del-proyecto)
18. [18. Integrantes del equipo](#18-integrantes-del-equipo)

## Desarrollo local

```bash
npm ci
npm run dev
```

Para habilitar el mapa en GitHub Pages, configura `VITE_MAPBOX_TOKEN` como un secreto de Actions en **Settings → Secrets and variables → Actions**. Si no está configurado, la aplicación muestra un aviso en el espacio del mapa.

## 1. Identidad del proyecto

PIVOT — Sistema Multiplataforma de Turismo Inteligente con Motor de Inferencia en la Nube. Código PIVOT-UTXJ-2026 / PRJ-UTXJ-PIVOT-2026. Team Pibbles-Tech (Grupo 7B), Universidad Tecnológica de Xicotepec de Juárez (UTXJ), Área de Tecnologías de la Información. Asignaturas: Formulación de Proyectos de Tecnología, Fundamentos de Inteligencia Artificial, Optativa I (Bases de Datos en la Nube) y Seguridad Informática. Xicotepec de Juárez, Puebla, Pueblo Mágico desde 2012. Identidad dark-mode para Generación Z y turistas digitales, enfoque PWA.
La formación institucional corresponde al TSU en Desarrollo de Software Multiplataforma y a la Ingeniería en Tecnologías de la Información e Innovación Digital. La identidad visual moderna dark-mode se implementa con enfoque PWA multiplataforma.

## 2. Descripción general

PWA web/móvil para centralizar la oferta turística, gastronómica, hotelera y comercial de Xicotepec. Agente racional Python que personaliza itinerarios por presupuesto, tiempo y preferencias; geolocalización <5 m; base cloud `db_pivot`; Lugares Ocultos, agenda y buzón ciudadano. Meta: 5,000 usuarios activos mensuales, disponibilidad ≥99.5%, latencia <200 ms, SROI 2.79.
El motor genera recomendaciones con base en presupuesto, estancia y preferencias y responde en milisegundos. La solución integra geolocalización <5 m, persistencia relacional normalizada en nube y reportes ciudadanos de incidencias urbanas.

## 3. Problemática

Estudio a 400 visitantes (95% confianza, ±5%): 80.3% tiene dificultad para hallar información unificada y 49.2% reporta falta de información clara. Productores locales tienen invisibilidad digital, sin canal de incidencias ni métricas centralizadas. Los cinco porqués identifican información fragmentada, falta de infraestructura para pequeños proveedores, complejidad/costo de plataformas globales y promoción impresa; la causa raíz es la falta de una solución local centralizada. Ishikawa 6M: métodos, materiales, personas, medio ambiente, tecnología y medición.

![Diagrama de Ishikawa](Pajina.muestra%20dise%C3%B1o-pivot/images/diagrama-ishikawa.png)

*Diagrama de Ishikawa: Análisis de Causa Raíz de la fragmentación turística en Xicotepec de Juárez.*
### Diagnóstico detallado

La muestra fue de 400 visitantes (95% de confianza, ±5% de margen). El 80.3% reportó dificultades para encontrar información unificada; el 49.2% señaló falta de información clara y oportuna. Productores de café en fincas, artesanos y guías de senderismo/ecoturismo quedan fuera de mapas y plataformas por barreras técnicas/económicas. Tampoco existe un canal único para iluminación, calles y seguridad ni métricas centralizadas de comportamiento turístico.

### Cinco Porqués

1. La desorientación se debe a información turística/gastronómica fragmentada y sin canal único.
2. La fragmentación persiste porque pequeños proveedores carecen de infraestructura para posicionarse en mapas.
3. Las plataformas globales requieren configuración compleja o pagos inaccesibles.
4. La promoción local dependía de folletos impresos y difusión estática.
5. **Causa raíz:** falta infraestructura centralizada, escalable y multiplataforma diseñada para conectar la oferta local con visitantes (91.8% con smartphone).

**6M:** Métodos (folletos/boca en boca), Materiales (redes dispersas/sin reportes), Personas (brecha de capacitación), Medio Ambiente (topografía, saturación y fallas urbanas), Tecnología (falta de mapas y barreras de acceso) y Medición (ausencia de métricas y derrama).

## 4. Justificación

Triple impacto: económico $850,000 MXN/6 meses ($600,000 ventas de 50 comercios, $200,000 ahorro turístico, $50,000 gestión de quejas); social, inclusión digital, comercios verificados y LFPDPPP; ambiental, turismo Paperless y rutas eficientes. Viabilidad: 91.8% smartphone, 96% disposición de uso, 80% decide por reseñas/fotos, siete desarrolladores y 2,240 horas. La inacción mantendría aislados a productores y restaría competitividad.
Triple Bottom Line: **Prosperidad**, ,000 MXN en seis meses (,000 ventas para 50 comercios, ,000 ahorro de tiempo y ,000 optimización de quejas); **Personas**, inclusión digital, prevención de estafas con negocios verificados y LFPDPPP; **Planeta**, turismo Paperless y rutas con menos traslados/huella. La viabilidad se apoya en 91.8% con smartphone, 96% dispuesto a usar plataforma local, 80% que decide con reseñas/fotos y siete desarrolladores UTXJ con 2,240 horas. La inacción limitaría competitividad, mantendría aislados a productores y dejaría a la gestión municipal sin datos.

## 5. Objetivos

**General SMART:** 5,000 usuarios mensuales en 28 semanas/2,240 horas, disponibilidad ≥99.5%, latencia <200 ms y satisfacción ≥85%. **Específicos:** EDT 1.2, BD 3FN de 8 entidades y API JWT/bcrypt (semana 8); EDT 1.3, Figma y 10 vistas PWA (semana 14); EDT 1.4, IA Python y geolocalización <5 m, precisión ≥85% (semana 20); EDT 1.4.3, agenda, Lugares Ocultos y buzón; EDT 1.5–1.6, QA, privacidad, panel y manuales (semanas 24–28).
**Objetivos específicos:** (1) EDT 1.2, diseñar db_pivot en 3FN (8 entidades), REST Swagger/OpenAPI, JWT/bcrypt, latencia <200 ms y cero SQLi para semana 8. (2) EDT 1.3, prototipos Figma de baja/alta fidelidad y diez vistas mobile-first, usabilidad >85% para semana 14. (3) EDT 1.4, agente Python, mapas/POIs con desvío <5 m y precisión ≥85% para semana 20. (4) EDT 1.4.3, agenda, Lugares Ocultos y buzón de calles/iluminación/seguridad. (5) EDT 1.5–1.6, pruebas, aviso LFPDPPP, Panel de Aprobación y manuales sin bugs críticos en semanas 24–28.

## 6. Público objetivo

Primario: turistas nacionales/regionales, Generación Z y adultos de 18–49 años. Secundario: cafetaleros, artesanos, guías, fondas, restaurantes, bares y hoteles. Institucional: administradores que verifican negocios y atienden incidencias.

## 7. Propuesta de valor

Turistas reciben oferta verificada, IA, guía a Lugares Ocultos y Agenda del Día. Comercios obtienen un canal gratuito y equitativo. VRIO: motor Python contextualizado, catálogo local verificado, alianzas UTXJ y soberanía de datos con reseñas transparentes.

## 8. Solución propuesta y funcionamiento

Explorador categorizado; agente Python de reglas; mapas con coordenadas `ubicacion_lat`/`ubicacion_lon` y precisión <5 m; Lugares Ocultos, agenda y favoritos; buzón ciudadano y Panel de Aprobación antifraude.
El explorador incluye fotos, horarios, precios promedio, ubicación y reseñas verificadas. El Agente Racional aplica reglas de producción/lógica de predicados a presupuesto, tiempo, intereses y horarios. La navegación usa ubicacion_lat/ubicacion_lon con precisión menor a 5 m. Los usuarios pueden descubrir/registrar lugares no mapeados, planificar actividades/favoritos y reportar incidencias; cada negocio pasa por revisión de administrador antes de publicarse.

## 9. Alcance de la primera versión

Incluye EDT 1.1–1.6: diagnóstico, IEEE 830, SROI; BD/API/JWT; prototipos y 10 vistas; mapas, IA y agenda; QA anti-SQLi/usabilidad; Scrum, GitHub y manuales. Excluye hardware/POS, pagos, app nativa exclusiva App Store, impresión masiva y navegadores anteriores a 2022.
**Entregables:** 1.1 diagnóstico con tres fuentes, IEEE 830 trazable y SROI; 1.2 BD 3FN y API segura; 1.3 diez vistas Inicio, Catálogo, Detalle, Mapa, Recomendador IA, Agenda, Publicar Negocio, Buzón, Perfil/Favoritos y Panel; 1.4 mapas, POIs, IA, agenda/reportes; 1.5 caja blanca/negra, anti-SQLi, cero bugs críticos y usabilidad >85%; 1.6 Scrum, GitHub, manuales y aviso. Se excluyen POS, pagos/comisiones, aplicación nativa exclusiva de App Store, impresión masiva y navegadores anteriores a 2022.

## 10. Arquitectura del sistema

Cliente-Servidor modular PaaS/DBaaS; PWA mobile-first de 10 vistas; Node.js/Express y endpoints Python con OpenAPI; microservicio IA; PostgreSQL/MySQL `db_pivot` 3FN de 8 entidades, respaldos diarios. Seguridad JWT, bcrypt, anti-SQLi, RBAC y LFPDPPP.
**Capas:** Presentación PWA de diez vistas sobre REST/HTTPS-TLS. API Gateway Node.js/Express y endpoints Python/OpenAPI, objetivo <200 ms y caché POI ≥60%. Servicio IA independiente Python, bajo consumo. Persistencia PostgreSQL/MySQL 3FN con Usuarios, Roles, Negocios, Categorías, Galerías, Reseñas, Favoritos y Reportes/Agenda; respaldos diarios y disponibilidad ≥99.5%. Seguridad stateless JWT, bcrypt, anti-SQLi, RBAC y LFPDPPP.

## 11. Gestión y planificación del proyecto

Scrum híbrido, sprints de 1–2 semanas, backlog, Daily de 15 min, reviews y retrospectivas; PMI, EDT, RACI e ISO 31000. Capacidad: 7×4×80=2,240 h. Paramétrica: vistas 8 días, APIs 5.2, geoespacial 7. PERT IA 11 días (σ=2.33; 8.67–13.33). Ruta crítica 31.2 días: requisitos (5), backend (5.2), IA (11), pruebas (6), cierre (4).

### Diagrama de Workflow

1.1 requisitos AS-IS/IEEE/SROI → 1.2 arquitectura/BD/JWT/API → 1.3 UI/UX y 10 vistas → 1.4 mapas/IA/agenda/quejas → 1.5 pruebas/usabilidad/aceptación → 1.6 Scrum/GitHub/privacidad.

![Diagrama de Workflow](Pajina.muestra%20dise%C3%B1o-pivot/images/diagrama-workflow.png)

*Diagrama de Workflow: Secuencia lógica y flujo de trabajo del sistema PIVOT.*

### Diagrama de Gantt

Fase 1 Exploración/Requisitos (sem. 1–4); Fase 2 Arquitectura/BD/UI-UX (5–14); Fase 3 IA/Geolocalización/Pruebas (15–24); Fase 4 Cierre/Manuales/Go-Live (25–28). Buffer 28.5% (638.34 horas-hombre).

![Diagrama de Gantt](Pajina.muestra%20dise%C3%B1o-pivot/images/diagrama-gantt.png)

*Diagrama de Gantt: Planificación por Fases y Sprints de PIVOT.*
**Paramétrica D=a+bN:** diez vistas = 3+(0.5×10)=8 días; APIs/ocho entidades = 2+(0.4×8)=5.2 días; cinco módulos geoespaciales = 4+(0.6×5)=7 días. **PERT:** (6+4×10+20)/6=11 días, σ=2.33 y rango 8.67–13.33 días. **Ruta crítica 31.2 días, holgura cero:** IEEE 830 (5) → backend/APIs (5.2) → IA/rutas (11) → pruebas (6) → manuales/cierre (4). Workflow: informe/requisitos → arquitectura/BD/JWT/API → UI/UX diez vistas → mapas/IA/agenda/quejas → pruebas/aceptación → Scrum/GitHub/privacidad. Gantt: semanas 1–4 EDT 1.1; 5–14 EDT 1.2–1.3; 15–24 EDT 1.4–1.5; 25–28 EDT 1.6; buffer 28.5% (638.34 horas-hombre).

## 12. Tecnologías propuestas

React/HTML5/CSS3/JavaScript; Node.js/Express/OpenAPI; Python; PostgreSQL/MySQL; Railway/Render/AWS; Google Maps/Mapbox u OSM/Leaflet/OSRM; JWT, bcrypt, HTTPS/TLS, anti-SQLi; Figma, Git/GitHub, CI/CD y Jira.
Stack detallado: React/HTML5/CSS3/JavaScript mobile-first; Node.js/Express REST/OpenAPI; Python con reglas y lógica de predicados; PostgreSQL/MySQL db_pivot 3FN y PaaS/DBaaS Railway/Render/AWS; Google Maps/Mapbox u OpenStreetMap + Leaflet + OSRM; JWT, bcrypt (password_hash), HTTPS/TLS y anti-SQLi; Figma, Git/GitHub, Pull Requests, CI/CD y Jira.

## 13. Roles de usuario

1. **Turista (`turista`):** registro, catálogo, mapas, IA, agenda, reseñas y reportes.
2. **Proveedor (`proveedor`):** perfil y envío de negocios/Lugares Ocultos a revisión.
3. **Administrador (`admin`):** aprobación, moderación y seguimiento urbano.
El turista acepta el Aviso de Privacidad, explora catálogo y mapa, crea itinerarios, gestiona agenda/favoritos, reseña y reporta. El proveedor representa hoteles, restaurantes, artesanos, fincas y guías; envía negocios o Lugares Ocultos con fotos, precios, horarios y coordenadas a revisión. El administrador aprueba/rechaza solicitudes, modera reseñas y sigue reportes urbanos.

## 14. Productos y diseño de interfaces

### Diagrama General

Bienvenida → autenticación → dashboard → detalle → mapa/IA → agenda/favoritos → publicar negocio → buzón → perfil → panel de aprobación.

![Diagrama General](Pajina.muestra%20dise%C3%B1o-pivot/images/diagrama-general.png)

*Diagrama General: Arquitectura de navegación y flujo de vistas de PIVOT.*

### Sketches

Baja fidelidad, información limpia, navegación móvil con pulgar y flujos de publicación, aprobación, perfil y favoritos.

### Wireframes

Componentes y validación; iteraciones Before/After en formularios, Aviso de Privacidad y feedback de envíos.

### Diseño en Figma

Alta fidelidad dark mode, violeta y alto contraste para Generación Z; responsividad 100% y éxito >85%.
**Sketches:** bocetos de baja fidelidad, arquitectura de información limpia, navegación rápida con pulgar y flujos de Publicar Negocio, Panel, Perfil y Favoritos. **Wireframes:** estructura/validación de componentes, iteraciones Before/After en registro/login, aceptación del aviso y feedback inmediato de envíos. **Figma:** prototipo interactivo dark mode, violeta/alto contraste para Generación Z, 100% responsivo y éxito >85%.
El recorrido comprende diez vistas: Bienvenida/Hero; registro con aceptación explícita de Términos/Aviso o login; Dashboard de hoteles, restaurantes, bares y atractivos; Detalle con galería, precios, horarios, estrellas y reseñas; Mapa/Recomendador IA; Agenda/Favoritos; Publicar Negocio; Buzón Ciudadano; Perfil; Panel de Aprobación. Los sketches son de baja fidelidad y priorizan navegación con pulgar. Los wireframes validan formularios y feedback de envíos. Figma entrega alta fidelidad dark mode violeta, contraste alto, responsividad total y éxito >85%.

## 15. Evaluación del proyecto

QA caja blanca/negra en 18 subpaquetes, cero bugs críticos/SQLi, latencia <200 ms y desvío <5 m. UAT >85%. SROI: inversión $224,000; impacto $850,000; retorno 2.79 (279%); PRI 1.58 meses semestral o 7.68 conservador anual. Ocho riesgos, IVR <20%, reserva 28.5%.
**QA:** auditoría de caja blanca/negra en 18 subpaquetes EDT, cero bugs críticos/SQLi, APIs/BD <200 ms y desviación geográfica <5 m. **UAT:** pruebas con turistas y prestadores respaldadas por 400 encuestas, navegación >85%. Capital humano: 2,240 h ×  = ,000 MXN. Impacto semestral: ,000 MXN. SROI=(850,000−224,000)/224,000=2.79 (279%). PRI 1.58 meses semestral o 7.68 conservador anual. Riesgos R01–R08, tres líneas de defensa, IVR <20%, reserva 28.5% (638.34 h).

## 16. Relación con el ODS 4

ODS 4.3, 4.4 y 4.7: siete estudiantes aplican IA, cloud, ciberseguridad e ingeniería en 2,240 horas; transferencia digital a comerciantes y productores (metas 4.6/4.4).
Las metas ODS 4.3, 4.4 y 4.7 articulan formación superior UTXJ y retos regionales. Siete estudiantes aplican IA, bases cloud, ciberseguridad e ingeniería en 2,240 horas supervisadas. La transferencia digital a artesanos, cafetaleros y comerciantes apoya inclusión y alfabetización comunitaria (metas 4.6/4.4).

## 17. Estado del proyecto

Fase de cierre v1.0.0-release, aceptado a entera satisfacción. EDT 1.1–1.6 completada: BD, APIs, IA, 10 vistas, geolocalización, agenda, buzón y panel; acta ODT-PIVOT-2026-01. Roadmap: concurrencia Python y catálogo fotográfico HD.
Hitos completados al 100% de EDT 1.1–1.6: db_pivot en nube/3FN, APIs JWT/bcrypt y Swagger, motor IA, diez vistas responsivas, geolocalización, Agenda, Lugares Ocultos, Buzón y Panel; Acta ODT-PIVOT-2026-01 con Dirección de TI UTXJ y aviso integrado. Roadmap: concurrencia Python y fotografías HD de fincas/talleres.

## 18. Integrantes del equipo

Team Pibbles-Tech, Grupo 7B, UTXJ (320 h individuales / 2,240 h totales).

| Integrante | Matrícula | Rol y contribuciones |
|---|---:|---|
| Dara Gómez Santos | 240765 | PM/Cloud DB; PMI/Scrum, AS-IS, SROI, modelo E-R, ruta crítica y privacidad. |
| Jenifer Anel Canales Martínez | 240556 | Scrum/DB; IEEE 830, ceremonias, base de datos, aceptación y documentación. |
| Aarón Ali Carballo Paredez | 240045 | Cloud/AI; despliegue, servidores, motor IA y geolocalización Python. |
| Alfonso García Hernández | 240904 | Backend/AI/Geo; APIs, agente Python, mapas/POIs, agenda y quejas. |
| Carlos Samuel Vargas Diego | 240023 | UI/UX/Integración; Figma, experiencia responsive y pruebas de usabilidad. |
| René David Cabrera Gonzales | 240107 | Frontend; 10 vistas PWA e integración de endpoints. |
| Pablo Martínez Gaspar | 240701 | QA/Seguridad/Documentación; JWT, bcrypt, anti-SQLi, pruebas y manuales. |

**Patrocinio y supervisión:** Mtro. Héctor Valderrábano González, Sponsor y Supervisor Técnico de TI (UTXJ).
Roles: Dara Gómez Santos (240765), PM/Cloud Database Architect; Jenifer Anel Canales Martínez (240556), Scrum Master/Cloud Database Lead; Aarón Ali Carballo Paredez (240045), Cloud/DB/AI/Backend; Alfonso García Hernández (240904), Backend/AI/Geolocation; Carlos Samuel Vargas Diego (240023), UI/UX/Full-Stack; René David Cabrera Gonzales (240107), Frontend; Pablo Martínez Gaspar (240701), QA/Ciberseguridad/Technical Writer. 320 horas individuales y 2,240 totales. Patrocinio/supervisión: Mtro. Héctor Valderrábano González, TI UTXJ.
Dara Gómez Santos dirige PMI/Scrum, diagnóstico, viabilidad/SROI, modelo E-R, ruta crítica y privacidad. Jenifer Anel Canales Martínez facilita Scrum/Jira, IEEE 830, normalización y aceptación. Aarón Ali Carballo Paredez trabaja nube, BD, servidores, IA y geolocalización. Alfonso García Hernández desarrolla APIs, agente Python, mapas, agenda y quejas. Carlos Samuel Vargas Diego lidera Figma, experiencia responsive, usabilidad e integración segura. René David Cabrera Gonzales implementa las diez vistas PWA e integra endpoints. Pablo Martínez Gaspar cubre JWT, bcrypt, roles, anti-SQLi, QA y manuales. Patrocinio/supervisión académica: Mtro. Héctor Valderrábano González, TI UTXJ.
