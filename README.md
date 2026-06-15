# Cuppon - Plataforma de Descuentos y Cupones

[![Bootstrap 5](https://img.shields.io/badge/Bootstrap-v5.3.3-purple?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![HTML5/CSS3/JS](https://img.shields.io/badge/Tech-HTML5%20%7C%20CSS3%20%7C%20JS%20ES6-orange?logo=javascript&logoColor=white)](#tecnologías-utilizadas)

## Descripción

Este proyecto es una plataforma web de ofertas y descuentos llamada **Cuppon**, donde los usuarios pueden explorar cupones vigentes en diversas categorías como vestuario, gastronomía, salud y turismo, además de suscribirse para recibir promociones directamente en su bandeja de entrada. El objetivo de la modernización fue migrar el diseño original al framework **Bootstrap 5.3.3**, corrigiendo los problemas de carga de estilos producidos por rutas absolutas inadecuadas en la ejecución local y solucionando inconsistencias de alineaciones. Asimismo, implementamos validación avanzada de formularios con modales dinámicos en **JavaScript Vanilla ES6+** y estructuramos la hoja de estilos con variables CSS nativas.

## Características (Features)

- **Diseño Responsivo Simétrico**: Cuadrícula de cupones completamente adaptable a dispositivos móviles, tablets y escritorios, estructurada con grillas nativas de Bootstrap 5.
- **Consistencia en Tarjetas**: Inclusión de la dirección física e icono correspondientes en el cupón final de viajes para mantener la simetría y alineación de altura.
- **Validación del Formulario**: Validación del boletín que previene el envío de campos vacíos o correos con formatos incorrectos.
- **Feedback Interactivo (Modal)**: Despliegue de un modal de confirmación dinámico que saluda al usuario por su nombre y muestra su correo electrónico al suscribirse con éxito.
- **Corrección de Fuentes (typo)**: Corrección del parámetro inválido de la API de fuentes de Google de `display=intercambio` a `display=swap` para permitir una carga óptima de la tipografía.
- **Navegación Fluidizada (Smooth Scroll)**: Configuración del navbar y enlaces del pie de página para permitir desplazarse suavemente a lo largo de las ofertas.

## Tecnologías utilizadas

- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="HTML5" width="20"/> **HTML5**: Estructuración semántica y accesibilidad web.
- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg" alt="CSS3" width="20"/> **CSS3**: Estilos adaptados con variables y fuentes de Google Fonts (Roboto).
- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="JS" width="20"/> **JavaScript ES6**: Lógica de validación de campos de texto y control dinámico del modal de confirmación.
- <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg" alt="Bootstrap" width="20"/> **Bootstrap 5.3.3**: Framework CSS para grillas, componentes de tarjetas, controles de formulario y modales interactivos.
- **Font Awesome 6**: Iconografía para marcadores de ubicación y elementos de interfaz.

## Vista Previa / Capturas

![Preview](./screenshot.png)

## Instalación / Cómo ejecutar

1. Clona el repositorio a tu máquina local:
   ```bash
   git clone https://github.com/tu-usuario/desafio-cuppon.git
   ```
2. Accede al directorio del proyecto:
   ```bash
   cd desafio-cuppon
   ```
3. Abre el archivo `index.html` en tu navegador web de preferencia para visualizar y probar el portal de descuentos.
