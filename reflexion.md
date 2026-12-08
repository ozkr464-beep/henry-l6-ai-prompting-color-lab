# 🧠 Homework L6 — AI Prompting para Desarrollo Web

**Estudiante:** Oscar Garnica  
**Bootcamp:** Soy Henry — Full Stack Developer  
**Módulo:** 1  
**Lección:** L6 — AI Prompting para Desarrollo Web  
**Proyecto:** Laboratorio de Colores  
**Herramienta de IA utilizada:** ChatGPT  
**Tecnologías:** HTML5, CSS3 y JavaScript Vanilla  
**Cantidad de prompts realizados:** 2

---

## 1. Introducción

El objetivo de esta Homework es aprender a utilizar la inteligencia artificial como herramienta de apoyo en el desarrollo web, mediante la formulación de prompts, su evaluación y posterior mejora.

La actividad consiste en crear una aplicación utilizando HTML, CSS y JavaScript Vanilla, donde un elemento HTML cambie gradualmente de color cuando el usuario presiona un botón.

Además del funcionamiento técnico de la aplicación, se busca comprender cómo la precisión de nuestras instrucciones afecta las respuestas de una IA y por qué es necesario revisar y probar el código generado.

Para realizar la actividad utilicé ChatGPT como asistente de programación y Visual Studio Code como entorno de desarrollo.

---

## 2. Prompt 1 — Primera solicitud

### Mi prompt original

> hola soy oscar garnica soy estudiante de un bootcam de programacion fullstack actualmenta estamos en el modulo 1 la leccion de el dia de hoy es realizar mi homeworl de L6 | AI Prompting para Desarrollo Web el objetivo es entregar una aplicación en JavaScript vanilla donde un elemento HTML cambie gradualmente de color cuando el usuario presiona un botón.
>
> Objetivo de aprendizaje
>
> Demostrar que sabes formular prompts, mejorarlos, evaluar las respuestas de una IA y documentar el proceso de desarrollo.
>
> podemos usar codigo html JavaScript y css para el desarrollo de la tarea
>
> quiero que me ayudes a desarrollar el codigo para incluir en las carpetas del proyecto

### Respuesta de la IA

ChatGPT proporcionó una primera versión funcional de la aplicación utilizando tres archivos:

- `index.html`: estructura de la página.
- `style.css`: diseño visual y transición gradual.
- `script.js`: generación de colores y manipulación del DOM.

La IA propuso un cuadro de 220 × 220 píxeles, un botón morado, un fondo oscuro y una transición de 1.2 segundos.

En JavaScript utilizó `Math.random()` y `Math.floor()` para generar valores RGB aleatorios entre 0 y 255.

También implementó `addEventListener()` para detectar el clic y `style.backgroundColor` para modificar el color del cuadro.

### Prueba de la primera versión

Ejecuté la aplicación mediante Live Server en Visual Studio Code.

Pude observar el cuadro de color, el botón interactivo y el valor RGB generado en pantalla.

Uno de los resultados observados fue:

`rgb(219, 201, 252)`

Esto permitió comprobar que la aplicación estaba cargando y mostrando los colores generados.

La duración exacta de la animación no se puede verificar con una captura estática, aunque el código CSS proporcionado establece una transición de 1.2 segundos.

### Análisis del Prompt 1

Mi primer prompt permitió que la IA comprendiera el contexto académico, el objetivo general y las tecnologías que podía utilizar.

Sin embargo, identifiqué que faltaban especificaciones importantes.

No indiqué:

- Las dimensiones exactas del cuadro.
- El color inicial del elemento.
- Los colores que debía utilizar la interfaz.
- La duración exacta de la transición.
- El estilo visual que quería obtener.
- El nivel de detalle que esperaba en las explicaciones.

Como consecuencia, la IA tomó estas decisiones por su cuenta.

Aunque la primera solución cumplió con el objetivo técnico principal, comprendí que un prompt puede generar una aplicación funcional sin representar exactamente las características que el usuario imagina.

**Conclusión del primer prompt:** necesitaba proporcionar instrucciones más específicas para tener mayor control sobre el resultado.

---

## 3. Prompt 2 — Segunda iteración

### Mi segundo prompt original

> Este es mi Prompt 2 para la Homework L6 de Soy Henry. Quiero mejorar mi aplicación actual Laboratorio de Colores sin cambiar las tecnologías HTML, CSS y JavaScript Vanilla. Quiero un cuadro de 300 × 300 píxeles, una transición gradual de 2 segundos y una presentación visual oscura con acentos neón. Mantén la generación de colores RGB aleatorios y el botón funcional, sin librerías ni frameworks. Explícame qué cambió y por qué, con comentarios en las partes importantes. Ayúdame a comparar la nueva versión con el Prompt 1 para documentar la iteración en reflexion.md.

### ¿Qué mejoré en mi solicitud?

En el segundo prompt agregué requisitos técnicos y visuales más precisos.

Especifiqué:

- Un cuadro de 300 × 300 píxeles.
- Una transición gradual de 2 segundos.
- Un diseño oscuro con detalles neón.
- La conservación de los colores RGB aleatorios.
- La utilización exclusiva de HTML, CSS y JavaScript Vanilla.
- La prohibición de utilizar frameworks o librerías externas.
- La necesidad de incluir comentarios y explicar los cambios realizados.

También solicité una comparación con la primera versión, para poder documentar la evolución del proyecto.

### Respuesta obtenida

La IA proporcionó una segunda propuesta de los tres archivos de código.

Esta versión incluye una interfaz más elaborada, con una tarjeta central, colores oscuros, acentos cian y violeta y un botón con gradiente.

El cuadro se configuró con un ancho de 300 píxeles y una proporción cuadrada.

La nueva transición CSS es:

```css
transition: background-color 2s ease-in-out;
```

La lógica principal de JavaScript se conservó, porque ya resolvía correctamente la generación de colores aleatorios y el evento del botón.

No fue necesario incorporar librerías externas ni temporizadores adicionales.

---

## 4. Comparación entre el Prompt 1 y el Prompt 2

| Característica | Prompt 1 | Prompt 2 |
|---|---|---|
| Dimensiones del cuadro | No especificadas | 300 × 300 px |
| Duración de transición | No especificada | 2 segundos |
| Estilo visual | No especificado | Oscuro con acentos neón |
| Colores RGB | Cambio gradual | Generación aleatoria conservada |
| Tecnologías | HTML, CSS y JavaScript | JavaScript Vanilla sin frameworks |
| Explicaciones | Solicitud general | Comentarios y explicación de cambios |
| Resultado de IA | Primera solución funcional | Segunda propuesta más personalizada |

### ¿Qué aprendí de la comparación?

La primera respuesta demostró que la IA podía generar una solución funcional con instrucciones generales.

La segunda respuesta mostró que, al incorporar características específicas, es posible orientar mejor el resultado y disminuir las decisiones que la IA debe tomar por su cuenta.

Aprendí que un buen prompt no necesariamente tiene que ser muy largo, pero sí debe proporcionar la información relevante para la tarea.

También comprendí que es posible mejorar una aplicación existente sin tener que reconstruirla completamente.

---

## 5. Pruebas del código

### Primera versión

**¿Funcionó la aplicación?**

Sí. Se comprobó que la página cargó mediante Live Server y que se mostraban el cuadro interactivo, el botón y el valor del color generado.

**¿Qué errores aparecieron?**

No se identificó un error funcional en la evidencia revisada. No quedó registrada una validación completa de la consola.

**¿Qué se necesitaba mejorar?**

Principalmente la definición de los requisitos visuales, ya que no se habían especificado en el primer prompt.

### Segunda versión

**Estado:** pendiente de completar la validación práctica.

Las pruebas que debo realizar son:

- [ ] Confirmar que la página carga sin errores.
- [ ] Comprobar que el cuadro mide 300 × 300 píxeles en escritorio.
- [ ] Verificar que el botón genera nuevos colores RGB.
- [ ] Observar que cada transición ocurre gradualmente durante aproximadamente 2 segundos.
- [ ] Confirmar que el diseño oscuro con acentos neón se aplica correctamente.
- [ ] Revisar los mensajes y posibles errores en DevTools.
- [ ] Probar el comportamiento en una pantalla móvil.
- [ ] Presionar el botón varias veces seguidas para identificar posibles problemas.

### Resultado de la segunda prueba

**Funcionamiento:** pendiente de verificar.

**Errores encontrados:** pendiente de revisar.

**Correcciones adicionales:** pendiente de determinar.

Esta sección se completará con los resultados reales de las pruebas, sin asumir que la segunda versión funciona únicamente porque el código parece correcto.

---

## 6. Análisis crítico de la inteligencia artificial

### ¿La IA respetó las restricciones?

En las dos propuestas de código, la IA utilizó HTML, CSS y JavaScript Vanilla.

No incorporó frameworks, librerías externas ni dependencias que requirieran instalación.

### ¿El código es comprensible?

La lógica principal utiliza conceptos estudiados durante el módulo:

- Variables y funciones.
- Selección de elementos del DOM.
- Eventos con `addEventListener()`.
- Generación de números aleatorios.
- Modificación de propiedades CSS mediante JavaScript.

El segundo prompt permitió solicitar comentarios para comprender mejor las instrucciones.

### ¿Se utilizaron métodos válidos?

Los métodos utilizados, como `Math.random()`, `Math.floor()` y `getElementById()`, forman parte de JavaScript y de las APIs del navegador.

No identifiqué funciones inventadas en las propuestas revisadas.

### ¿Encontré alguna alucinación?

Hasta el momento no he identificado una alucinación concreta en el código proporcionado.

Sin embargo, esto no garantiza que el código esté libre de errores. Es necesario ejecutar pruebas y consultar documentación técnica cuando existan dudas.

### ¿Qué riesgos o limitaciones identifiqué?

La generación aleatoria no garantiza que todos los colores consecutivos sean diferentes.

Además, aunque el cuadro tenga configurado un ancho de 300 píxeles, puede reducirse en pantallas más estrechas debido a las reglas responsive.

También es necesario comprobar que los identificadores utilizados en JavaScript coincidan con los definidos en HTML.

Finalmente, una respuesta de IA puede parecer correcta sin haber sido ejecutada ni probada realmente.

### ¿Qué decisiones tomé como desarrollador?

Decidí mejorar la precisión del segundo prompt, conservando las funcionalidades existentes.

Definí las dimensiones, la duración de la animación, el estilo visual y las tecnologías permitidas.

También solicité explicaciones y comentarios para poder entender los cambios y evaluar la respuesta, en lugar de limitarme a copiar el código.

---

## 7. Conceptos técnicos aprendidos

### ¿Qué es un modelo de lenguaje?

Es un modelo de inteligencia artificial entrenado para procesar y generar información a partir de patrones aprendidos.

Puede ayudar a explicar conceptos, generar código, analizar errores y proponer soluciones.

Sin embargo, puede equivocarse, interpretar incorrectamente una solicitud o presentar información falsa con aparente seguridad.

Por esa razón, sus respuestas necesitan revisión humana.

### ¿Qué son los tokens?

Los tokens son unidades en las que los modelos procesan el texto.

Pueden representar palabras completas, fragmentos de palabras, símbolos o partes del código.

El consumo de tokens depende del contenido enviado y de la respuesta generada.

### ¿Cómo afectan los tokens al utilizar IA?

Los modelos tienen límites de contexto, por lo que no pueden procesar cantidades ilimitadas de información en una sola interacción.

Un prompt claro y enfocado ayuda a aprovechar mejor el contexto disponible y evita introducir información innecesaria.

Sin embargo, reducir demasiado un prompt también puede eliminar información importante para resolver correctamente una tarea.

### ¿Qué es el rate limiting?

Es un mecanismo que limita la cantidad o frecuencia de solicitudes que puede realizar un usuario a un servicio durante un periodo determinado.

### ¿Por qué existe?

Permite administrar los recursos de los servidores, prevenir abusos y mantener la disponibilidad del servicio.

Los límites pueden cambiar según la herramienta, el modelo y las condiciones de uso.

### ¿Qué es una alucinación de IA?

Es una respuesta generada que contiene información falsa, incorrecta o inventada.

En programación podría consistir en recomendar una función inexistente, utilizar una API incorrecta o asegurar que una solución funciona sin haberla comprobado.

### ¿Cómo puedo reducir estos riesgos?

Debo revisar las respuestas, comprender el código, realizar pruebas, consultar documentación y comprobar los resultados mediante DevTools.

También debo evitar compartir contraseñas, tokens de acceso, claves privadas o datos sensibles en mis prompts.

---

## 8. Reflexión final

### Herramienta de IA utilizada

ChatGPT.

### Cantidad de prompts realizados

Dos prompts principales, correspondientes a la primera solución y su posterior mejora.

### ¿Qué mejoró al iterar los prompts?

La segunda solicitud incorporó requisitos que no había considerado inicialmente, especialmente dimensiones, duración de la transición y estilo visual.

Esto permitió obtener una propuesta más cercana a las características que quería para la aplicación.

### ¿Qué aprendí sobre cómo formular prompts?

Aprendí que es importante comunicar el contexto, definir un objetivo, establecer restricciones y especificar el formato de respuesta esperado.

También descubrí que omitir detalles puede provocar que la IA tome decisiones por su cuenta.

### ¿Hubo algo que la IA no pudo resolver?

En la primera versión no se identificó un problema técnico que impidiera desarrollar la aplicación.

La principal limitación detectada fue que la respuesta no podía ajustarse a preferencias visuales que yo no había especificado.

### ¿La IA cometió algún error o alucinó?

No identifiqué errores o alucinaciones concretos en las propuestas revisadas.

La segunda versión todavía requiere completar sus pruebas para emitir una evaluación definitiva de funcionamiento.

### ¿Qué decisiones tomé personalmente?

Elegí realizar una segunda iteración en lugar de aceptar la primera versión como resultado final.

Decidí establecer requisitos más precisos y pedir explicaciones para fortalecer mi comprensión del código.

### ¿Qué aprendí sobre el uso de IA en desarrollo web?

Comprendí que la IA puede acelerar el desarrollo y ayudar a resolver problemas, pero su utilidad depende de la claridad de las solicitudes y de la capacidad del desarrollador para verificar las respuestas.

Una aplicación puede funcionar correctamente sin que eso signifique que el desarrollador comprenda toda su implementación.

Por ello, considero importante estudiar el código, realizar pruebas y utilizar la IA como una herramienta de aprendizaje, no como sustituto del conocimiento técnico.

---

## 9. Conclusión

Esta actividad me permitió comprender la importancia de formular instrucciones claras y específicas al trabajar con inteligencia artificial.

El primer prompt produjo una solución funcional, pero dejó varias características sin definir.

En el segundo prompt mejoré la solicitud al establecer requisitos técnicos y visuales precisos, obteniendo una propuesta más personalizada.

La principal enseñanza es que utilizar IA de forma efectiva implica no solamente saber pedir resultados, sino también analizar las respuestas, reconocer sus limitaciones, iterar las instrucciones y validar el trabajo realizado.

**El objetivo es desarrollar mayor autonomía y criterio técnico como futuro desarrollador Full Stack.**

---

**Autor:** Oscar Garnica  
**Formación:** Soy Henry — Full Stack Developer  
**Proyecto académico:** Laboratorio de Colores — AI Prompting L6