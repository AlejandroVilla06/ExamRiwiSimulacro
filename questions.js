// Banco de preguntas público (datos únicamente; script clásico).
globalThis.RIWI_QUESTION_BANK = {
  "version": 1,
  "questions": [
    {
      "id": "t1-q01",
      "trayecto": "Trayecto 1",
      "topic": "Terminal Bash",
      "number": 1,
      "prompt": "¿Qué diferencia hay entre `cd ..` y `cd -`?",
      "options": [
        {
          "id": "A",
          "text": "Son lo mismo"
        },
        {
          "id": "B",
          "text": "`cd ..` vuelve a la carpeta de usuario"
        },
        {
          "id": "C",
          "text": "`cd -` sube dos niveles"
        },
        {
          "id": "D",
          "text": "`cd ..` sube a la carpeta padre; `cd -` vuelve al último directorio en el que estabas"
        }
      ],
      "correctOptionId": "D",
      "explanation": "`cd ..` siempre sube un nivel. `cd -` funciona como el botón «atrás» del navegador: te lleva a donde estabas justo antes.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 03 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q02",
      "trayecto": "Trayecto 1",
      "topic": "Terminal Bash",
      "number": 2,
      "prompt": "Quieres buscar el último comando que escribiste con `cp`. ¿Qué atajo te ayuda?",
      "options": [
        {
          "id": "A",
          "text": "Ctrl+R"
        },
        {
          "id": "B",
          "text": "Ctrl+C"
        },
        {
          "id": "C",
          "text": "Ctrl+L"
        },
        {
          "id": "D",
          "text": "Ctrl+A"
        }
      ],
      "correctOptionId": "A",
      "explanation": "`Ctrl+R` busca en el historial mientras escribes. `Ctrl+L` limpia la pantalla y `Ctrl+A` va al inicio de la línea.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 03 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q03",
      "trayecto": "Trayecto 1",
      "topic": "Terminal Bash",
      "number": 3,
      "prompt": "¿Con qué comando ves el contenido de un archivo en la terminal?",
      "options": [
        {
          "id": "A",
          "text": "cat"
        },
        {
          "id": "B",
          "text": "ls"
        },
        {
          "id": "C",
          "text": "pwd"
        },
        {
          "id": "D",
          "text": "mkdir"
        }
      ],
      "correctOptionId": "A",
      "explanation": "`cat archivo.txt` imprime el contenido. Sirve para comprobar que lo que escribiste con `echo` quedó bien.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 03 (imagen no publicada)",
        "Fuente 04 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q04",
      "trayecto": "Trayecto 1",
      "topic": "Terminal Bash",
      "number": 4,
      "prompt": "Borraste un archivo con `rm` por error. ¿Dónde lo recuperas?",
      "options": [
        {
          "id": "A",
          "text": "En la papelera"
        },
        {
          "id": "B",
          "text": "En ningún lado: `rm` no usa papelera y el archivo se pierde"
        },
        {
          "id": "C",
          "text": "En la carpeta backup, automáticamente"
        },
        {
          "id": "D",
          "text": "Con `Ctrl+Z`"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Por eso el orden es copiar, verificar y después borrar.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 04 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q05",
      "trayecto": "Trayecto 1",
      "topic": "Terminal Bash",
      "number": 5,
      "prompt": "¿Qué muestra `ls -a` que `ls` no muestra?",
      "options": [
        {
          "id": "A",
          "text": "Solo las carpetas"
        },
        {
          "id": "B",
          "text": "Los archivos ocultos (los que empiezan con punto)"
        },
        {
          "id": "C",
          "text": "Los permisos de cada archivo"
        }
      ],
      "correctOptionId": "B",
      "explanation": null,
      "status": "incomplete",
      "origin": "platform",
      "sources": [
        "Fuente 04 (imagen no publicada)"
      ],
      "notes": "Fuente recortada: pregunta incompleta, excluida de la práctica."
    },
    {
      "id": "t1-q06",
      "trayecto": "Trayecto 1",
      "topic": "Navegadores y DevTools",
      "number": 6,
      "prompt": "¿Para qué sirven las herramientas de Rendimiento (Performance)?",
      "options": [
        {
          "id": "A",
          "text": "Para revisar la ortografía del contenido"
        },
        {
          "id": "B",
          "text": "Para aumentar la velocidad de Internet"
        },
        {
          "id": "C",
          "text": "Para mejorar la calidad de las imágenes"
        },
        {
          "id": "D",
          "text": "Para analizar el tiempo de carga y el uso de recursos de la página"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Graban lo que hace el navegador mientras carga o usas la página, y muestran qué tareas toman más tiempo. Con eso se sabe qué optimizar.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 05 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q07",
      "trayecto": "Trayecto 1",
      "topic": "Navegadores y DevTools",
      "number": 7,
      "prompt": "¿Qué muestra la pestaña Network (Monitor de red)?",
      "options": [
        {
          "id": "A",
          "text": "La velocidad de tu conexión a Internet"
        },
        {
          "id": "B",
          "text": "Los errores de JavaScript"
        },
        {
          "id": "C",
          "text": "Los dispositivos conectados a tu red wifi"
        },
        {
          "id": "D",
          "text": "Todas las solicitudes que hace la página (archivos, imágenes, APIs) y cuánto tardan"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Cada archivo que la página pide aparece como una fila, con su tipo, tamaño y tiempo de carga. Es clave para encontrar lo que hace lenta una página.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 05 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q08",
      "trayecto": "Trayecto 1",
      "topic": "Navegadores y DevTools",
      "number": 8,
      "prompt": "¿Qué código interpreta el navegador para mostrar una página web?",
      "options": [
        {
          "id": "A",
          "text": "Java, Python y C#"
        },
        {
          "id": "B",
          "text": "SQL y PHP"
        },
        {
          "id": "C",
          "text": "Solo HTML"
        },
        {
          "id": "D",
          "text": "HTML, CSS y JavaScript"
        }
      ],
      "correctOptionId": "D",
      "explanation": "HTML da la estructura, CSS el estilo y JavaScript el comportamiento. Lenguajes como PHP o Python corren en el servidor, no en el navegador.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 05 (imagen no publicada)",
        "Fuente 06 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q09",
      "trayecto": "Trayecto 1",
      "topic": "Navegadores y DevTools",
      "number": 9,
      "prompt": "¿Qué hace la Emulación de dispositivos?",
      "options": [
        {
          "id": "A",
          "text": "Instala la página como app en tu celular"
        },
        {
          "id": "B",
          "text": "Cambia el idioma de la página"
        },
        {
          "id": "C",
          "text": "Conecta tu celular al computador"
        },
        {
          "id": "D",
          "text": "Simula cómo se ve la página en distintos dispositivos y tamaños de pantalla"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Es la base para probar diseño responsive. En Chrome se activa con el ícono de celular y tablet, o con `Ctrl+Shift+M` con las DevTools abiertas.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 06 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q10",
      "trayecto": "Trayecto 1",
      "topic": "Navegadores y DevTools",
      "number": 10,
      "prompt": "Cambias el texto de un título con las DevTools y luego recargas la página. ¿Qué pasa?",
      "options": [
        {
          "id": "A",
          "text": "La página deja de funcionar"
        },
        {
          "id": "B",
          "text": "El cambio queda guardado solo en tu computador"
        },
        {
          "id": "C",
          "text": "El cambio se pierde: las DevTools modifican la página en tu navegador, no el código original"
        },
        {
          "id": "D",
          "text": "El cambio queda guardado para todos los visitantes"
        }
      ],
      "correctOptionId": "C",
      "explanation": "Lo que editas en las DevTools vive solo en tu pestaña. Por eso son ideales para probar cambios sin miedo: para que sean permanentes, hay que hacerlos en el código del proyecto.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 06 (imagen no publicada)",
        "Fuente 07 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q11",
      "trayecto": "Trayecto 1",
      "topic": "VS Code y primeros pasos con Python",
      "number": 11,
      "prompt": "Eliminas los dos perfiles que creaste. ¿Con qué perfil queda VS Code?",
      "options": [
        {
          "id": "A",
          "text": "Con el perfil por defecto (Default), que no se puede eliminar"
        },
        {
          "id": "B",
          "text": "Con el último perfil que borraste"
        },
        {
          "id": "C",
          "text": "Sin ningún perfil y deja de funcionar"
        },
        {
          "id": "D",
          "text": "Con un perfil nuevo vacío llamado «Perfil 3»"
        }
      ],
      "correctOptionId": "A",
      "explanation": "El perfil Default siempre existe. Al borrar los demás vuelves a la configuración inicial, que es lo que pide el ejercicio.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 07 (imagen no publicada)",
        "Fuente 08 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q12",
      "trayecto": "Trayecto 1",
      "topic": "VS Code y primeros pasos con Python",
      "number": 12,
      "prompt": "¿Qué abre el atajo `Ctrl+Shift+P`?",
      "options": [
        {
          "id": "A",
          "text": "La paleta de comandos, donde buscas cualquier acción de VS Code por su nombre"
        },
        {
          "id": "B",
          "text": "Una ventana privada"
        },
        {
          "id": "C",
          "text": "La impresión del archivo"
        },
        {
          "id": "D",
          "text": "El panel de extensiones"
        }
      ],
      "correctOptionId": "A",
      "explanation": "La paleta de comandos es la forma más rápida de encontrar opciones sin buscar en los menús. Por ejemplo: «Python: Select Interpreter».",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 07 (imagen no publicada)",
        "Fuente 08 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q13",
      "trayecto": "Trayecto 1",
      "topic": "VS Code y primeros pasos con Python",
      "number": 13,
      "prompt": "¿Qué hace la extensión Error Lens?",
      "options": [
        {
          "id": "A",
          "text": "Corrige los errores automáticamente"
        },
        {
          "id": "B",
          "text": "Cambia el tema a modo oscuro"
        },
        {
          "id": "C",
          "text": "Busca errores en Internet"
        },
        {
          "id": "D",
          "text": "Muestra los errores y advertencias resaltados en la misma línea del código"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Sin Error Lens, el error solo aparece subrayado o en el panel de problemas. Con ella, el mensaje queda a la vista justo al lado de la línea.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 08 (imagen no publicada)",
        "Fuente 09 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q14",
      "trayecto": "Trayecto 1",
      "topic": "VS Code y primeros pasos con Python",
      "number": 14,
      "prompt": "En el Perfil 2 el Auto Guardado está desactivado. ¿Cómo sabes que un archivo tiene cambios sin guardar?",
      "options": [
        {
          "id": "A",
          "text": "Aparece un punto (círculo) en la pestaña del archivo en vez de la X"
        },
        {
          "id": "B",
          "text": "El archivo se pone en rojo en el explorador"
        },
        {
          "id": "C",
          "text": "No hay forma de saberlo"
        },
        {
          "id": "D",
          "text": "VS Code muestra una ventana emergente"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Ese punto desaparece al guardar con `Ctrl+S`. Si cierras con cambios sin guardar, VS Code te pregunta antes.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 09 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q15",
      "trayecto": "Trayecto 1",
      "topic": "VS Code y primeros pasos con Python",
      "number": 15,
      "prompt": "¿Con qué atajo abres la Configuración (Settings) de VS Code?",
      "options": [
        {
          "id": "A",
          "text": "Ctrl+P"
        },
        {
          "id": "B",
          "text": "Alt+F4"
        },
        {
          "id": "C",
          "text": "Ctrl+,"
        }
      ],
      "correctOptionId": "C",
      "explanation": null,
      "status": "incomplete",
      "origin": "platform",
      "sources": [
        "Fuente 09 (imagen no publicada)"
      ],
      "notes": "Fuente recortada: pregunta incompleta, excluida de la práctica."
    },
    {
      "id": "t1-q16",
      "trayecto": "Trayecto 1",
      "topic": "Git y GitHub Pages",
      "number": 16,
      "prompt": "Al crear el repositorio en GitHub para subir un proyecto que ya tiene commits locales, ¿por qué se recomienda no agregar README, .gitignore ni licencia?",
      "options": [
        {
          "id": "A",
          "text": "Porque el sitio no se podría publicar"
        },
        {
          "id": "B",
          "text": "Porque GitHub no permite esos archivos"
        },
        {
          "id": "C",
          "text": "Porque el repositorio sería privado"
        },
        {
          "id": "D",
          "text": "Porque crearía una historia remota distinta y tendrías que reconciliar dos historias antes del primer push"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Si el repositorio remoto nace con archivos propios, su historia no coincide con la tuya. Vacío, recibe tus commits sin conflictos.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 10 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q17",
      "trayecto": "Trayecto 1",
      "topic": "Git y GitHub Pages",
      "number": 17,
      "prompt": "Tu página abre, pero se ve sin estilos. En el HTML enlazaste el CSS con una ruta absoluta y escribiste `Styles.css` con mayúscula. ¿Cómo lo corriges?",
      "options": [
        {
          "id": "A",
          "text": "Borras el repositorio y lo creas de nuevo"
        },
        {
          "id": "B",
          "text": "Desactivas GitHub Pages"
        },
        {
          "id": "C",
          "text": "Usas `./styles.css` y respetas mayúsculas y minúsculas del nombre real del archivo"
        },
        {
          "id": "D",
          "text": "Cambias el archivo a `.txt`"
        }
      ],
      "correctOptionId": "C",
      "explanation": "Las rutas absolutas y las mayúsculas distintas son la causa típica de un CSS roto en Pages. Usa una ruta relativa como `./styles.css` y escribe el nombre exactamente igual.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 10 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q18",
      "trayecto": "Trayecto 1",
      "topic": "Git y GitHub Pages",
      "number": 18,
      "prompt": "¿Qué guarda un commit?",
      "options": [
        {
          "id": "A",
          "text": "Únicamente las líneas que borraste"
        },
        {
          "id": "B",
          "text": "Una foto del proyecto más autor, fecha, mensaje e identificador"
        }
      ],
      "correctOptionId": "B",
      "explanation": null,
      "status": "incomplete",
      "origin": "platform",
      "sources": [
        "Fuente 10 (imagen no publicada)"
      ],
      "notes": "Fuente recortada: pregunta incompleta, excluida de la práctica."
    },
    {
      "id": "t1-q19",
      "trayecto": "Trayecto 1",
      "topic": "Git y GitHub Pages",
      "number": 19,
      "prompt": "Publicaste tu página, pero cambias el texto en tu computador y la URL sigue mostrando lo anterior. ¿Qué revisas primero?",
      "options": [
        {
          "id": "A",
          "text": "Que el nombre de tu usuario no tenga mayúsculas"
        },
        {
          "id": "B",
          "text": "Que el commit haya llegado a GitHub, con `git status`, `git log` y `git push`"
        },
        {
          "id": "C",
          "text": "Que tengas instalada otra versión de Git"
        },
        {
          "id": "D",
          "text": "Que el repositorio tenga más de 3 commits"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Cada push a `main` vuelve a publicar el sitio. Si no cambia, lo más común es que el commit no haya llegado: revisa `git status`, luego `git log` y por último `git push`.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 11 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q20",
      "trayecto": "Trayecto 1",
      "topic": "Git y GitHub Pages",
      "number": 20,
      "prompt": "¿Qué es un buen commit según el ciclo de trabajo?",
      "options": [
        {
          "id": "A",
          "text": "El que mezcla todos los cambios del día"
        },
        {
          "id": "B",
          "text": "El que no tiene mensaje"
        },
        {
          "id": "C",
          "text": "El que se hace una vez por semana"
        },
        {
          "id": "D",
          "text": "El que cuenta una sola idea, así es más fácil revisar, probar y revertir"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Los commits pequeños y coherentes, con una sola idea cada uno, facilitan revisar, probar y deshacer.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 11 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q21",
      "trayecto": "Trayecto 1",
      "topic": "JavaScript básico",
      "number": 21,
      "prompt": "¿Cuál es el resultado de `true && false`?",
      "options": [
        {
          "id": "A",
          "text": "`null`"
        }
      ],
      "correctOptionId": null,
      "explanation": null,
      "status": "incomplete",
      "origin": "platform",
      "sources": [
        "Fuente 11 (imagen no publicada)"
      ],
      "notes": "Fuente recortada: pregunta incompleta, excluida de la práctica."
    },
    {
      "id": "t1-q22",
      "trayecto": "Trayecto 1",
      "topic": "JavaScript básico",
      "number": 22,
      "prompt": "¿Qué valores se consideran «falsy» en JavaScript?",
      "options": [
        {
          "id": "A",
          "text": "Todos los números y todos los textos"
        },
        {
          "id": "B",
          "text": "Solo `false` y `null`"
        },
        {
          "id": "C",
          "text": "Solo `false`"
        },
        {
          "id": "D",
          "text": "`0`, `\"\"` (texto vacío), `null`, `undefined`, `NaN` y `false`"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Cualquier otro valor es «truthy», incluso `\"0\"` (texto) o `[]` (array vacío).",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 12 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q23",
      "trayecto": "Trayecto 1",
      "topic": "JavaScript básico",
      "number": 23,
      "prompt": "¿Qué devuelve `coder.telefono` si el objeto no tiene esa propiedad?",
      "options": [
        {
          "id": "A",
          "text": "`undefined`"
        },
        {
          "id": "B",
          "text": "Lanza un error"
        },
        {
          "id": "C",
          "text": "`null`"
        },
        {
          "id": "D",
          "text": "`0`"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Leer una propiedad que no existe no da error: devuelve `undefined`. El error ocurre si intentas leer algo *dentro* de ese `undefined`, como `coder.telefono.numero`.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 12 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q24",
      "trayecto": "Trayecto 1",
      "topic": "JavaScript básico",
      "number": 24,
      "prompt": "¿Cuál es el resultado de `\"5\" + 3`?",
      "options": [
        {
          "id": "A",
          "text": "`8`"
        },
        {
          "id": "B",
          "text": "`\"8\"`"
        },
        {
          "id": "C",
          "text": "Da error"
        },
        {
          "id": "D",
          "text": "`\"53\"`"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Con `+`, si uno de los lados es texto, JavaScript concatena. Con `-`, `\"5\" - 3` sí daría `2`.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 12 (imagen no publicada)",
        "Fuente 13 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q25",
      "trayecto": "Trayecto 1",
      "topic": "JavaScript básico",
      "number": 25,
      "prompt": "¿Qué diferencia hay entre `while` y `do...while`?",
      "options": [
        {
          "id": "A",
          "text": "No hay diferencia"
        },
        {
          "id": "B",
          "text": "`do...while` ejecuta el bloque al menos una vez antes de revisar la condición"
        },
        {
          "id": "C",
          "text": "`while` ejecuta siempre al menos una vez"
        },
        {
          "id": "D",
          "text": "`do...while` solo sirve con arrays"
        }
      ],
      "correctOptionId": "B",
      "explanation": "En `do...while` la condición se evalúa al final, así que el bloque corre una vez aunque la condición sea falsa desde el inicio.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 13 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q26",
      "trayecto": "Trayecto 1",
      "topic": "Fundamentos de la web, HTML y CSS",
      "number": 26,
      "prompt": "En CSS, ¿qué selecciona el selector nav a?",
      "options": [
        {
          "id": "A",
          "text": "El enlace que se llama nav"
        },
        {
          "id": "B",
          "text": "Los nav que están dentro de un enlace"
        },
        {
          "id": "C",
          "text": "Todos los elementos nav y todos los enlaces de la página"
        },
        {
          "id": "D",
          "text": "Los enlaces que están dentro de un <nav>"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Los selectores descendientes se leen de izquierda a derecha: «los a que están dentro de un nav».",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 13 (imagen no publicada)",
        "Fuente 14 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q27",
      "trayecto": "Trayecto 1",
      "topic": "Fundamentos de la web, HTML y CSS",
      "number": 27,
      "prompt": "Para que tu botón se vea más limpio, quitas el contorno que aparece al navegar con Tab. ¿Qué problema genera?",
      "options": [
        {
          "id": "A",
          "text": "El navegador bloquea el envío del formulario"
        },
        {
          "id": "B",
          "text": "Los lectores de pantalla ya no leen el botón"
        },
        {
          "id": "C",
          "text": "El botón deja de funcionar con el mouse"
        },
        {
          "id": "D",
          "text": "Quien navega con teclado deja de ver dónde está el foco"
        }
      ],
      "correctOptionId": "D",
      "explanation": "El indicador de foco es la guía de quienes navegan con teclado. Si lo quitas, reemplázalo por otro igual de visible.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 14 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q28",
      "trayecto": "Trayecto 1",
      "topic": "Fundamentos de la web, HTML y CSS",
      "number": 28,
      "prompt": "¿Cuál NO es un beneficio de usar etiquetas semánticas?",
      "options": [
        {
          "id": "A",
          "text": "Que la página cambie sus colores automáticamente"
        },
        {
          "id": "B",
          "text": "Que los lectores de pantalla anuncien regiones como «navegación»"
        },
        {
          "id": "D",
          "text": "Que el código sea más fácil de leer y mantener"
        }
      ],
      "correctOptionId": "A",
      "explanation": null,
      "status": "incomplete",
      "origin": "platform",
      "sources": [
        "Fuente 14 (imagen no publicada)",
        "Fuente 15 (imagen no publicada)"
      ],
      "notes": "Fuente recortada: pregunta incompleta, excluida de la práctica."
    },
    {
      "id": "t1-q29",
      "trayecto": "Trayecto 1",
      "topic": "Fundamentos de la web, HTML y CSS",
      "number": 29,
      "prompt": "Muchas personas con lectores de pantalla recorren la página saltando de encabezado en encabezado. ¿Qué buena práctica sigue esa necesidad?",
      "options": [
        {
          "id": "A",
          "text": "Usar varios h1 para que todos los títulos destaquen"
        },
        {
          "id": "B",
          "text": "Un solo h1 y niveles en orden, sin saltos"
        },
        {
          "id": "C",
          "text": "Poner todos los títulos en negrita con <strong>"
        },
        {
          "id": "D",
          "text": "Usar h5 en vez de h2 porque se ve más pequeño"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Los encabezados funcionan como el índice de un libro. Un solo h1 y una jerarquía ordenada permiten recorrer la página con sentido.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 15 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q30",
      "trayecto": "Trayecto 1",
      "topic": "Fundamentos de la web, HTML y CSS",
      "number": 30,
      "prompt": "¿Cuándo es correcto usar una tabla en tu sitio?",
      "options": [
        {
          "id": "A",
          "text": "Para mostrar datos tabulares, como una lista de tarifas por tipo de bicicleta"
        },
        {
          "id": "B",
          "text": "Para dar espacio entre las secciones de la página"
        },
        {
          "id": "C",
          "text": "Para ubicar el menú a la izquierda y el contenido a la derecha"
        },
        {
          "id": "D",
          "text": "Para que la página se vea igual en todos los navegadores"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Las tablas son para datos que se leen en filas y columnas. Para el diseño existe CSS (Flexbox y Grid), que verás más adelante.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 15 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q31",
      "trayecto": "Trayecto 1",
      "topic": "Flexbox, Grid, responsive y Bootstrap",
      "number": 31,
      "prompt": "Desde lg, ¿cuántas columnas col-lg-3 caben en una fila?",
      "options": [
        {
          "id": "A",
          "text": "Dos, porque cada una ocupa la mitad de la fila"
        },
        {
          "id": "B",
          "text": "Doce, porque ese es el total de la grilla"
        },
        {
          "id": "C",
          "text": "Cuatro, porque 12 ÷ 3 = 4"
        },
        {
          "id": "D",
          "text": "Tres, porque el número indica cuántas caben"
        }
      ],
      "correctOptionId": "C",
      "explanation": "El número dice cuántas de las 12 partes ocupa cada columna, no cuántas caben. Proceso: 12 ÷ 3 = 4 columnas por fila.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 15 (imagen no publicada)",
        "Fuente 16 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q32",
      "trayecto": "Trayecto 1",
      "topic": "Flexbox, Grid, responsive y Bootstrap",
      "number": 32,
      "prompt": "¿Cuál es la diferencia de enfoque entre Flexbox y Grid?",
      "options": [
        {
          "id": "A",
          "text": "Flexbox solo sirve para texto; Grid solo sirve para imágenes"
        },
        {
          "id": "B",
          "text": "Flexbox necesita media queries; Grid no las admite"
        },
        {
          "id": "C",
          "text": "Flexbox parte del contenido; Grid parte del layout"
        },
        {
          "id": "D",
          "text": "Flexbox define una cuadrícula; Grid reparte según cada ítem"
        }
      ],
      "correctOptionId": "C",
      "explanation": "En Flexbox los ítems se reparten el espacio según su tamaño; en Grid primero defines la cuadrícula y luego ubicas los elementos. La primera opción los invierte, y ninguno se limita a texto o imágenes.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 16 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q33",
      "trayecto": "Trayecto 1",
      "topic": "Flexbox, Grid, responsive y Bootstrap",
      "number": 33,
      "prompt": "¿A qué equivale grid-template-columns: repeat(4, 1fr)?",
      "options": [
        {
          "id": "A",
          "text": "A cuatro filas iguales de 1fr"
        },
        {
          "id": "B",
          "text": "A 1fr 1fr 1fr 1fr"
        },
        {
          "id": "C",
          "text": "A una sola columna que ocupa 4fr"
        },
        {
          "id": "D",
          "text": "A 1fr 2fr 3fr 4fr"
        }
      ],
      "correctOptionId": "B",
      "explanation": "repeat() evita escribir una por una las columnas del mismo tamaño. Aquí son cuatro columnas iguales: no son filas ni tamaños crecientes.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 16 (imagen no publicada)",
        "Fuente 17 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q34",
      "trayecto": "Trayecto 1",
      "topic": "Flexbox, Grid, responsive y Bootstrap",
      "number": 34,
      "prompt": "Necesitas un estilo de portada que Bootstrap no trae. ¿Cuál es la forma limpia?",
      "options": [
        {
          "id": "A",
          "text": "Copiar toda la hoja de Bootstrap dentro de styles.css"
        },
        {
          "id": "B",
          "text": "Modificar la clase .container para todo el sitio"
        },
        {
          "id": "C",
          "text": "Escribir el estilo dentro de bootstrap.min.css"
        },
        {
          "id": "D",
          "text": "Crear una clase propia, como hero-cafe, y usarla junto a las de Bootstrap"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Las clases propias complementan el framework sin tocarlo. Si modificas sus clases o su archivo, pierdes los cambios al actualizar o rompes otras partes.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 17 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q35",
      "trayecto": "Trayecto 1",
      "topic": "Flexbox, Grid, responsive y Bootstrap",
      "number": 35,
      "prompt": "Tu navbar usa navbar-expand-lg. ¿Cómo se ve a 800 px?",
      "options": [
        {
          "id": "A",
          "text": "Oculta por completo hasta llegar a 992 px"
        },
        {
          "id": "B",
          "text": "Más alta que la navbar de una pantalla de escritorio"
        },
        {
          "id": "C",
          "text": "Con los enlaces colapsados y el botón de menú visible"
        }
      ],
      "correctOptionId": "C",
      "explanation": null,
      "status": "incomplete",
      "origin": "platform",
      "sources": [
        "Fuente 17 (imagen no publicada)"
      ],
      "notes": "Fuente recortada: pregunta incompleta, excluida de la práctica."
    },
    {
      "id": "t1-q36",
      "trayecto": "Trayecto 1",
      "topic": "Tailwind CSS, entrega y repaso del módulo",
      "number": 36,
      "prompt": "La card debe reaccionar al mouse sin mover su contenido. ¿Qué clase usas?",
      "options": [
        {
          "id": "A",
          "text": "hover:p-8"
        },
        {
          "id": "B",
          "text": "hover:shadow-xl"
        },
        {
          "id": "C",
          "text": "hover:mt-4"
        },
        {
          "id": "D",
          "text": "hover:w-full"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Una sombra más fuerte no cambia el tamaño ni la posición. El relleno, el margen y el ancho sí mueven el contenido.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 18 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q37",
      "trayecto": "Trayecto 1",
      "topic": "Tailwind CSS, entrega y repaso del módulo",
      "number": 37,
      "prompt": "¿Qué hace bg-black/50?",
      "options": [
        {
          "id": "A",
          "text": "Fondo negro al 50 % de opacidad"
        },
        {
          "id": "B",
          "text": "Fondo gris de tono 50"
        },
        {
          "id": "C",
          "text": "Fondo negro en la mitad del ancho"
        },
        {
          "id": "D",
          "text": "Fondo negro con un borde de 50 px"
        }
      ],
      "correctOptionId": "A",
      "explanation": "La barra agrega opacidad al color. No tiene que ver con bordes, anchos ni tonos.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 18 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q38",
      "trayecto": "Trayecto 1",
      "topic": "Tailwind CSS, entrega y repaso del módulo",
      "number": 38,
      "prompt": "Tu landing necesita un menú que se abra al tocar un botón. Si usas Tailwind, ¿qué pasa?",
      "options": [
        {
          "id": "A",
          "text": "Es imposible hacer ese menú con Tailwind"
        },
        {
          "id": "B",
          "text": "Tailwind incluye el JavaScript del menú en su paquete"
        }
      ],
      "correctOptionId": null,
      "explanation": null,
      "status": "incomplete",
      "origin": "platform",
      "sources": [
        "Fuente 18 (imagen no publicada)",
        "Fuente 19 (imagen no publicada)"
      ],
      "notes": "Fuente recortada: pregunta incompleta, excluida de la práctica."
    },
    {
      "id": "t1-q39",
      "trayecto": "Trayecto 1",
      "topic": "Tailwind CSS, entrega y repaso del módulo",
      "number": 39,
      "prompt": "Necesitas 2rem de margen arriba. ¿Qué clase usas?",
      "options": [
        {
          "id": "A",
          "text": "mt-2"
        },
        {
          "id": "B",
          "text": "mt-20"
        },
        {
          "id": "C",
          "text": "mt-32"
        },
        {
          "id": "D",
          "text": "mt-8"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Paso 1: 2rem ÷ 0.25rem = 8 unidades. Paso 2: la clase es mt-8. mt-2 da solo 0.5rem.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 19 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q40",
      "trayecto": "Trayecto 1",
      "topic": "Tailwind CSS, entrega y repaso del módulo",
      "number": 40,
      "prompt": "Según el tema de la semana, ¿qué clases centran el contenedor principal y le dejan margen interno a los lados?",
      "options": [
        {
          "id": "A",
          "text": "Solo container"
        },
        {
          "id": "B",
          "text": "flex justify-center"
        },
        {
          "id": "C",
          "text": "container text-center"
        },
        {
          "id": "D",
          "text": "container mx-auto px-4"
        }
      ],
      "correctOptionId": "D",
      "explanation": "En Tailwind, container fija el ancho máximo pero no se centra ni agrega relleno: falta mx-auto px-4. text-center centra el texto, no el bloque.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 19 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q41",
      "trayecto": "Trayecto 1",
      "topic": "IA, ML, aprendizaje profundo e IA generativa",
      "number": 41,
      "prompt": "Tienes un problema de varios pasos: una tienda vende 30 productos al día a $15 y quieres saber cuánto gana en 5 días laborales. ¿Qué técnica mejora el razonamiento?",
      "options": [
        {
          "id": "A",
          "text": "Subir la temperatura por encima de 1.0"
        },
        {
          "id": "B",
          "text": "Chain of Thought: pedirle que piense paso a paso antes de dar la respuesta final"
        },
        {
          "id": "C",
          "text": "Pedir solo la respuesta, lo más corta posible"
        },
        {
          "id": "D",
          "text": "Quitar todo el contexto para no distraerlo"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Pedir el razonamiento paso a paso mejora de forma significativa los problemas matemáticos, lógicos y de varios pasos.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 19 (imagen no publicada)",
        "Fuente 20 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q42",
      "trayecto": "Trayecto 1",
      "topic": "IA, ML, aprendizaje profundo e IA generativa",
      "number": 42,
      "prompt": "En el flujo de un asistente de estudio, ¿qué parte marcarías con R (regla)?",
      "options": [
        {
          "id": "A",
          "text": "Redactar una explicación a partir del material"
        },
        {
          "id": "B",
          "text": "Revisar una respuesta incierta que puede afectar una nota"
        },
        {
          "id": "C",
          "text": "Si la pregunta llega vacía, pedir que la escriban"
        },
        {
          "id": "D",
          "text": "Decidir qué se considera una respuesta dudosa"
        }
      ],
      "correctOptionId": "C",
      "explanation": "Siempre se resuelve igual y es fácil de explicar: es una regla. Redactar es trabajo de un modelo y revisar lo dudoso es de una persona.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 20 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q43",
      "trayecto": "Trayecto 1",
      "topic": "IA, ML, aprendizaje profundo e IA generativa",
      "number": 43,
      "prompt": "¿En cuál de estas tareas suele brillar el aprendizaje profundo?",
      "options": [
        {
          "id": "A",
          "text": "Ordenar tarjetas de menor a mayor"
        },
        {
          "id": "B",
          "text": "Transcribir una nota de voz a texto"
        },
        {
          "id": "C",
          "text": "Sumar el total de un carrito de compras"
        },
        {
          "id": "D",
          "text": "Validar que una pregunta no llegue vacía"
        }
      ],
      "correctOptionId": "B",
      "explanation": "La voz, las imágenes y el texto son datos complejos donde las redes profundas aprenden patrones difíciles de escribir como reglas. Las otras tareas se resuelven con pasos exactos.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 20 (imagen no publicada)",
        "Fuente 21 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q44",
      "trayecto": "Trayecto 1",
      "topic": "IA, ML, aprendizaje profundo e IA generativa",
      "number": 44,
      "prompt": "Un sistema que funciona solo con reglas recibe un caso que nadie escribió (por ejemplo, un tipo de cupón nuevo). ¿Qué pasa?",
      "options": [
        {
          "id": "A",
          "text": "Adivina el patrón más parecido y lo aplica"
        },
        {
          "id": "B",
          "text": "Rechaza todos los demás pedidos para no equivocarse"
        },
        {
          "id": "C",
          "text": "Se reentrena solo y aprende la regla"
        },
        {
          "id": "D",
          "text": "Queda sin resolver hasta que una persona agrega la regla que falta"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Las reglas cubren únicamente lo que alguien pensó. Un caso imprevisto no tiene regla y alguien debe escribirla.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 21 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q45",
      "trayecto": "Trayecto 1",
      "topic": "IA, ML, aprendizaje profundo e IA generativa",
      "number": 45,
      "prompt": "¿Cuál de estas estrategias ayuda a reducir las alucinaciones?",
      "options": [
        {
          "id": "A",
          "text": "Quitar el contexto para que no se confunda"
        },
        {
          "id": "B",
          "text": "Dar contexto específico, usar RAG, bajar la temperatura y escribir prompts claros"
        },
        {
          "id": "C",
          "text": "Pedir respuestas lo más largas posible"
        },
        {
          "id": "D",
          "text": "Subir la temperatura al máximo"
        }
      ],
      "correctOptionId": "B",
      "explanation": "RAG (recuperar información de documentos) le da al modelo material verificable. Una temperatura baja y un prompt claro reducen la improvisación.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 21 (imagen no publicada)",
        "Fuente 22 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q46",
      "trayecto": "Trayecto 1",
      "topic": "Modelos fundacionales, LLM y Transformer",
      "number": 46,
      "prompt": "¿Todo modelo fundacional se usa para generar contenido?",
      "options": [
        {
          "id": "A",
          "text": "No: los fundacionales solo sirven para clasificar y analizar"
        },
        {
          "id": "B",
          "text": "No: también se pueden adaptar a tareas como clasificar"
        },
        {
          "id": "C",
          "text": "Sí: por definición, fundacional y generativo significan lo mismo"
        },
        {
          "id": "D",
          "text": "Sí: un modelo fundacional no se puede adaptar a otras tareas"
        }
      ],
      "correctOptionId": "B",
      "explanation": "El modelo fundacional es el motor y la IA generativa, una de sus funciones principales. También puede adaptarse a tareas no generativas, y eso no significa que solo sirva para ellas.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 22 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q47",
      "trayecto": "Trayecto 1",
      "topic": "Modelos fundacionales, LLM y Transformer",
      "number": 47,
      "prompt": "En «La coach revisó el proyecto de Ana porque ella lo pidió», ¿qué hace la atención con «ella»?",
      "options": [
        {
          "id": "C",
          "text": "La reemplaza por un token desconocido"
        }
      ],
      "correctOptionId": null,
      "explanation": null,
      "status": "incomplete",
      "origin": "platform",
      "sources": [
        "Fuente 22 (imagen no publicada)",
        "Fuente 23 (imagen no publicada)"
      ],
      "notes": "Fuente recortada: pregunta incompleta, excluida de la práctica."
    },
    {
      "id": "t1-q48",
      "trayecto": "Trayecto 1",
      "topic": "Modelos fundacionales, LLM y Transformer",
      "number": 48,
      "prompt": "Dos modelos responden distinto a la misma tarea. ¿Qué es lo más útil para compararlos?",
      "options": [
        {
          "id": "A",
          "text": "Elegir el que suene más seguro al explicar"
        },
        {
          "id": "B",
          "text": "Quedarse con el que respondió más largo"
        },
        {
          "id": "C",
          "text": "Darle después a cada uno una tarea distinta"
        },
        {
          "id": "D",
          "text": "Revisar exactitud, formato y datos inventados con los mismos criterios"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Una comparación justa usa la misma tarea y criterios claros. Ni el largo ni el tono prueban que la respuesta sea correcta.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 23 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q49",
      "trayecto": "Trayecto 1",
      "topic": "Modelos fundacionales, LLM y Transformer",
      "number": 49,
      "prompt": "¿Qué es un modelo fundacional?",
      "options": [
        {
          "id": "A",
          "text": "El primer modelo de IA que se creó en la historia"
        },
        {
          "id": "B",
          "text": "Un modelo entrenado con muchos datos y adaptable a muchas tareas"
        },
        {
          "id": "C",
          "text": "Un modelo que funciona únicamente con reglas escritas a mano"
        },
        {
          "id": "D",
          "text": "Un modelo que solo sirve para una tarea específica"
        }
      ],
      "correctOptionId": "B",
      "explanation": "«Fundacional» significa que sirve de base para tareas distintas, como resumir o traducir. No significa que sea el primero, y su fuerza es justamente no limitarse a una sola tarea.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 23 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t1-q50",
      "trayecto": "Trayecto 1",
      "topic": "Modelos fundacionales, LLM y Transformer",
      "number": 50,
      "prompt": "¿Qué es una alucinación?",
      "options": [
        {
          "id": "A",
          "text": "Un error de conexión con la API"
        },
        {
          "id": "B",
          "text": "Una respuesta convincente, pero con datos inventados"
        }
      ],
      "correctOptionId": "B",
      "explanation": null,
      "status": "incomplete",
      "origin": "platform",
      "sources": [
        "Fuente 23 (imagen no publicada)"
      ],
      "notes": "Fuente recortada: pregunta incompleta, excluida de la práctica."
    },
    {
      "id": "t2-q01",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 1,
      "prompt": "`parMasCercano` primero ordena los precios con `sort` y luego usa dos punteros. ¿Cuál es su complejidad total?",
      "options": [
        {
          "id": "A",
          "text": "O(n²), porque hay dos punteros"
        },
        {
          "id": "B",
          "text": "O(n log n), por el ordenamiento"
        },
        {
          "id": "C",
          "text": "O(log n), porque el arreglo queda ordenado"
        },
        {
          "id": "D",
          "text": "O(n), porque los dos punteros recorren una sola vez"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Los punteros son O(n), pero ordenar cuesta O(n log n), y en la suma se queda el término que más crece. Dos punteros no son dos ciclos anidados, y nada aquí parte el problema a la mitad.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 25 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q02",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 2,
      "prompt": "Con un Map de complementos buscas dos precios que sumen $87.000. Recorres 26.000, 42.000 y 45.000, en ese orden. ¿En qué momento encuentras el par?",
      "options": [
        {
          "id": "A",
          "text": "Nunca, porque el Map solo sirve si el catálogo está ordenado"
        },
        {
          "id": "B",
          "text": "Al llegar a 42.000, porque 87.000 − 42.000 = 45.000 ya está en el Map"
        },
        {
          "id": "C",
          "text": "Al llegar a 26.000, porque es el primer precio que se revisa"
        },
        {
          "id": "D",
          "text": "Al llegar a 45.000, porque 87.000 − 45.000 = 42.000 ya está en el Map"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Traza: con 26.000 falta 61.000 (no está) y se guarda 26.000; con 42.000 falta 45.000 (todavía no está) y se guarda 42.000; con 45.000 falta 42.000, que ya está: ahí aparece el par. El Map no necesita datos ordenados.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 25 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q03",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 3,
      "prompt": "La gerente pregunta «¿qué ciudad nos compra más?». ¿Cuál de las cinco preguntas es la central?",
      "options": [
        {
          "id": "A",
          "text": "Filtrar las ventas de una sola ciudad"
        },
        {
          "id": "B",
          "text": "Agrupar por ciudad y acumular el total de cada grupo"
        },
        {
          "id": "C",
          "text": "Transformar cada venta en su valor con IVA"
        },
        {
          "id": "D",
          "text": "Recorrer solo la primera y la última venta"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Para comparar ciudades hay que agrupar (la clave es la ciudad y el valor, el total) y luego buscar el mayor. Filtrar deja una sola ciudad, el IVA no compara nada y dos ventas no representan el historial.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 25 (imagen no publicada)",
        "Fuente 26 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q04",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 4,
      "prompt": "Con 4.000 ventas, `clientesRecurrentes`, que es O(n²), tardó 2 segundos. ¿Cuánto tardará, aproximadamente, con 8.000?",
      "options": [
        {
          "id": "A",
          "text": "8 segundos"
        },
        {
          "id": "B",
          "text": "16 segundos"
        },
        {
          "id": "C",
          "text": "4 segundos"
        },
        {
          "id": "D",
          "text": "2 segundos"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Al duplicar n el trabajo se multiplica por 4, porque (2n)² = 4n²: 2 s × 4 = 8 s. 4 s sería O(n), 16 s sería multiplicar por 8 (como O(n³)) y 2 s sería O(1).",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 26 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q05",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 5,
      "prompt": "¿Cuál de estos métodos modifica el arreglo original?",
      "options": [
        {
          "id": "A",
          "text": "`sort`"
        },
        {
          "id": "B",
          "text": "`find`"
        },
        {
          "id": "C",
          "text": "`filter`"
        },
        {
          "id": "D",
          "text": "`map`"
        }
      ],
      "correctOptionId": "A",
      "explanation": "`sort` (igual que `push`) cambia el arreglo original. `map` y `filter` devuelven un arreglo nuevo, y `find` solo devuelve un elemento.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 26 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q06",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 6,
      "prompt": "Los totales diarios, en miles, son `[4, 7, 2, 6, 5, 1]`. ¿Cuál es la mejor racha de 3 días consecutivos?",
      "options": [
        {
          "id": "A",
          "text": "15"
        },
        {
          "id": "B",
          "text": "25"
        },
        {
          "id": "C",
          "text": "13"
        },
        {
          "id": "D",
          "text": "12"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Primera ventana: 4 + 7 + 2 = 13. Entra el 6 y sale el 4: 15. Entra el 5 y sale el 7: 13. Entra el 1 y sale el 2: 12. El máximo es 15 (7 + 2 + 6). 25 es la suma de todos los días.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 26 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q07",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 7,
      "prompt": "Al agrupar por `v.ciudad`, «Medellín» y «medellín » quedan en dos grupos. ¿Qué cambio las deja en uno solo?",
      "options": [
        {
          "id": "A",
          "text": "Cambiar el `for...of` por un `forEach`"
        },
        {
          "id": "B",
          "text": "Borrar del historial las ventas mal escritas"
        },
        {
          "id": "C",
          "text": "Ordenar las ventas por ciudad antes de agrupar"
        },
        {
          "id": "D",
          "text": "Usar como clave `v.ciudad.trim().toLowerCase()`"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Normalizar el texto antes de comparar o agrupar junta las dos escrituras. Cambiar el ciclo u ordenar no cambia la clave, y borrar pierde ventas reales.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 27 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q08",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 8,
      "prompt": "¿Qué mide la complejidad temporal de un algoritmo?",
      "options": [
        {
          "id": "A",
          "text": "Cuánta memoria adicional necesita para guardar resultados"
        },
        {
          "id": "B",
          "text": "Cuántas operaciones hace según el tamaño de la entrada"
        },
        {
          "id": "C",
          "text": "Cuántas líneas de código tiene la función"
        },
        {
          "id": "D",
          "text": "Cuántos segundos tarda en el computador de quien lo prueba"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Se mide en operaciones, no en segundos, porque los segundos cambian de una máquina a otra. La memoria es la complejidad espacial, y las líneas de código no dicen cuánto crece el trabajo.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 27 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q09",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 9,
      "prompt": "`totalCiudadCadena` hace `map`, `filter`, `map` y `reduce`; `totalCiudadUnaPasada` usa un solo `for...of` sin arreglos intermedios. ¿Cómo quedan en tiempo y en memoria?",
      "options": [
        {
          "id": "A",
          "text": "Las dos son O(n) en tiempo y O(1) en memoria"
        },
        {
          "id": "B",
          "text": "La de una pasada es O(1) en tiempo, porque no crea arreglos"
        },
        {
          "id": "C",
          "text": "La cadena es O(n⁴) en tiempo, porque encadena cuatro métodos"
        },
        {
          "id": "D",
          "text": "Las dos son O(n) en tiempo; la cadena usa O(n) de memoria y la de una pasada, O(1)"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Cuatro recorridos seguidos son O(4n), que se simplifica a O(n): se suman, no se multiplican. Pero la cadena crea arreglos intermedios (O(n) de memoria) y el acumulador no (O(1)). Recorrer todo nunca es O(1).",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 27 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q10",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 10,
      "prompt": "¿Qué estrategia usas para encontrar la subcadena más larga sin letras repetidas?",
      "options": [
        {
          "id": "A",
          "text": "Dos punteros desde los extremos sobre el texto ordenado"
        },
        {
          "id": "B",
          "text": "Map de complementos con el largo del texto como objetivo"
        },
        {
          "id": "C",
          "text": "Ventana deslizante de tamaño variable, con un Set de las letras de la ventana"
        },
        {
          "id": "D",
          "text": "Fuerza bruta, porque no hay estrategia mejor para textos"
        }
      ],
      "correctOptionId": "C",
      "explanation": null,
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 27 (imagen no publicada)",
        "Fuente 28 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q11",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 11,
      "prompt": "¿Cuál es el orden del método para abordar un reto?",
      "options": [
        {
          "id": "A",
          "text": "Implementar, probar, entender, optimizar, ejemplos y fuerza bruta"
        },
        {
          "id": "B",
          "text": "Fuerza bruta, entender, implementar, ejemplos, optimizar y probar"
        },
        {
          "id": "C",
          "text": "Entender, ejemplos, fuerza bruta, optimizar, implementar y probar"
        },
        {
          "id": "D",
          "text": "Entender, optimizar, implementar, probar, ejemplos y fuerza bruta"
        }
      ],
      "correctOptionId": "C",
      "explanation": "El método (inspirado en Pólya y McDowell) empieza por entender y construir ejemplos, plantea la fuerza bruta, la optimiza y luego implementa y prueba. Las otras programan u optimizan antes de entender.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 28 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q12",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 12,
      "prompt": "En Café Origen, el historial de ventas es un arreglo de objetos. ¿Cuál es la mejor forma de verlo?",
      "options": [
        {
          "id": "A",
          "text": "Como una tabla: cada objeto es una fila y cada propiedad, una columna"
        },
        {
          "id": "B",
          "text": "Como una lista de textos sin estructura que hay que separar"
        },
        {
          "id": "C",
          "text": "Como una matriz de números donde se pierde el nombre de cada dato"
        },
        {
          "id": "D",
          "text": "Como un solo objeto con una propiedad por cada venta"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Un arreglo de objetos es, en esencia, una tabla: cada objeto es una venta (fila) y sus propiedades, como producto, ciudad o valor, son las columnas. Las otras opciones pierden la estructura o el nombre de cada dato.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 28 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q13",
      "trayecto": "Trayecto 2",
      "topic": "Arreglos, Big O y estrategias de resolución",
      "number": 13,
      "prompt": "Tu solución por fuerza bruta funciona, pero es O(n²). ¿Qué pregunta te guía para optimizarla?",
      "options": [
        {
          "id": "A",
          "text": "¿Qué método de arreglo tiene el nombre más corto?"
        },
        {
          "id": "B",
          "text": "¿Qué pasa si quito la validación de los casos borde?"
        },
        {
          "id": "C",
          "text": "¿Cómo la reescribo para que tenga menos líneas?"
        },
        {
          "id": "D",
          "text": "¿Qué información estoy recalculando una y otra vez?"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Optimizar es dejar de repetir trabajo, por ejemplo preguntar «¿ya vi este valor?» recorriendo todo otra vez. Menos líneas o nombres cortos no bajan la complejidad, y quitar validaciones da resultados incorrectos.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 28 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q14",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 14,
      "prompt": "Encolas a Lola, Toby y Mía, desencolas una vez y encolas a Max. ¿Quién queda al frente?",
      "options": [
        {
          "id": "A",
          "text": "Max"
        },
        {
          "id": "B",
          "text": "Toby"
        },
        {
          "id": "C",
          "text": "Mía"
        },
        {
          "id": "D",
          "text": "Lola"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Traza: [Lola, Toby, Mía] → dequeue saca a Lola → [Toby, Mía] → enqueue agrega a Max al final → [Toby, Mía, Max]. El frente es Toby. Lola ya salió y Max entró de último.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 28 (imagen no publicada)",
        "Fuente 29 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q15",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 15,
      "prompt": "Con memoización (un Map de resultados), ¿cuántas veces se calcula `fib(2)` dentro de `fib(6)`?",
      "options": [
        {
          "id": "A",
          "text": "Una sola vez: las demás se leen del Map"
        },
        {
          "id": "B",
          "text": "Ninguna: la memoización se salta los casos pequeños"
        },
        {
          "id": "C",
          "text": "5 veces, igual que sin memoización"
        },
        {
          "id": "D",
          "text": "6 veces, una por cada nivel"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Sin memoización, `fib(6)` calcula `fib(2)` 5 veces. Con el Map, la primera vez se guarda y las demás se leen. La memoización no cambia los casos base: evita repetir trabajo.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 29 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q16",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 16,
      "prompt": "¿Por qué la recursión es natural para el catálogo de servicios de Patitas?",
      "options": [
        {
          "id": "A",
          "text": "Porque los precios son números enteros"
        },
        {
          "id": "B",
          "text": "Porque la recursión siempre es más rápida que un ciclo"
        },
        {
          "id": "C",
          "text": "Porque cada categoría tiene subcategorías con la misma forma y no se sabe cuántos niveles hay"
        },
        {
          "id": "D",
          "text": "Porque el catálogo es una cola de servicios"
        }
      ],
      "correctOptionId": "C",
      "explanation": "Una categoría contiene categorías iguales a ella: la función se llama sobre cada subcategoría a cualquier profundidad. Un ciclo de niveles fijos fallaría con un nivel más. La recursión no es más rápida: es más clara con datos anidados.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 29 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q17",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 17,
      "prompt": "Vas a eliminar la cola de una lista simplemente enlazada que guarda cabeza y cola. ¿Por qué igual hay que recorrerla?",
      "options": [
        {
          "id": "A",
          "text": "Porque hay que encontrar el nodo anterior para dejar su `siguiente` en `null` y volverlo la nueva cola"
        },
        {
          "id": "B",
          "text": "Porque la cola no guarda su dato"
        },
        {
          "id": "C",
          "text": "No hay que recorrerla: con la referencia a la cola es O(1)"
        },
        {
          "id": "D",
          "text": "Porque hay que mover todos los nodos una posición"
        }
      ],
      "correctOptionId": "A",
      "explanation": null,
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 29 (imagen no publicada)",
        "Fuente 30 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q18",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 18,
      "prompt": "Implementas la pila con un arreglo de JavaScript. ¿Qué métodos usas para que apilar y desapilar sean O(1)?",
      "options": [
        {
          "id": "A",
          "text": "`push` y `pop`, que trabajan al final del arreglo"
        },
        {
          "id": "B",
          "text": "`splice` en la mitad del arreglo"
        },
        {
          "id": "C",
          "text": "`unshift` y `shift`, que trabajan al inicio"
        },
        {
          "id": "D",
          "text": "`push` y `shift`"
        }
      ],
      "correctOptionId": "A",
      "explanation": "`push` y `pop` trabajan en el final y no mueven a nadie. `shift` y `unshift` trabajan al inicio y corren todos los elementos (O(n)); `push` con `shift` además sería una cola, no una pila.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 30 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q19",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 19,
      "prompt": "Los turnos de limpieza de las jaulas se repiten en ronda: después del último vuelve el primero. ¿Qué tipo de lista lo representa de forma natural?",
      "options": [
        {
          "id": "A",
          "text": "Una cola de prioridad"
        },
        {
          "id": "B",
          "text": "Doblemente enlazada"
        },
        {
          "id": "C",
          "text": "Circular"
        },
        {
          "id": "D",
          "text": "Simplemente enlazada, con `null` al final"
        }
      ],
      "correctOptionId": "C",
      "explanation": "En la lista circular el último nodo apunta de nuevo al primero: no hay `null` al final, justo como una ronda. La simple termina en `null`, la doble agrega el «anterior» pero también termina, y la de prioridad ordena por urgencia.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 30 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q20",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 20,
      "prompt": "`buscar(condicion)` recorre el historial desde la cabeza. ¿Qué debe devolver si ninguna atención es de vacunación?",
      "options": [
        {
          "id": "A",
          "text": "Lo que deje el ciclo al terminar, aunque sea `undefined`"
        },
        {
          "id": "B",
          "text": "El último dato de la lista"
        },
        {
          "id": "C",
          "text": "`null`, decidido a propósito"
        },
        {
          "id": "D",
          "text": "Un error que detenga el reporte"
        }
      ],
      "correctOptionId": "C",
      "explanation": "Si no lo encuentra, devuelve `null` de forma explícita, y el reporte muestra «sin registro». El último dato sería una respuesta falsa, dejar lo que salga es un error silencioso y el reporte no debe caerse por un caso esperado.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 30 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q21",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 21,
      "prompt": "En el mismo caso (Coco general a las 8:00; Bruno general 8:02; Sasha urgencia 8:12; Pepa urgencia 8:15; 20 minutos por atención y urgencias primero), ¿cuántos minutos espera Bruno?",
      "options": [
        {
          "id": "A",
          "text": "20"
        },
        {
          "id": "B",
          "text": "18"
        },
        {
          "id": "C",
          "text": "38"
        },
        {
          "id": "D",
          "text": "58"
        }
      ],
      "correctOptionId": "D",
      "explanation": null,
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 30 (imagen no publicada)",
        "Fuente 31 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q22",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 22,
      "prompt": "¿Qué significa que una lista enlazada no necesite memoria contigua?",
      "options": [
        {
          "id": "A",
          "text": "Que cada nodo se guarda en un archivo distinto"
        },
        {
          "id": "B",
          "text": "Que los nodos pueden estar en cualquier lugar de la memoria, unidos por referencias, y la lista crece sin tamaño fijo"
        },
        {
          "id": "C",
          "text": "Que la lista ocupa siempre menos memoria que un arreglo"
        },
        {
          "id": "D",
          "text": "Que solo puede guardar números, no objetos"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Cada nodo puede estar en cualquier lugar: las referencias los unen. Por eso la lista es dinámica y no tiene tamaño fijo. Guarda cualquier dato, no siempre ocupa menos (cada nodo guarda además su referencia) y no tiene que ver con archivos.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 31 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q23",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 23,
      "prompt": "En el historial de Patitas, ¿qué operación es O(1) en la lista enlazada (con cabeza y cola) y O(n) en un arreglo?",
      "options": [
        {
          "id": "A",
          "text": "Acceder a la atención número k"
        },
        {
          "id": "B",
          "text": "Agregar una atención al inicio"
        },
        {
          "id": "C",
          "text": "Buscar la última vacunación"
        },
        {
          "id": "D",
          "text": "Agregar una atención al final"
        }
      ],
      "correctOptionId": "B",
      "explanation": "En la lista se cambian dos referencias; en el arreglo hay que correr todos los elementos una posición. Acceder por posición es al revés (O(1) en el arreglo), agregar al final es O(1) en ambos y buscar es O(n) en ambos.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 31 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q24",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 24,
      "prompt": "En el editor de Patitas haces: agregar A, agregar B, deshacer, agregar C y rehacer. ¿Cómo queda el historial?",
      "options": [
        {
          "id": "A",
          "text": "A, C"
        },
        {
          "id": "B",
          "text": "A, B, C"
        },
        {
          "id": "C",
          "text": "A, C, B"
        },
        {
          "id": "D",
          "text": "A, B"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Traza: [A] → [A, B] → deshacer quita B y lo pasa a la pila de rehacer → agregar C deja [A, C] y vacía la pila de rehacer → rehacer no tiene nada que aplicar. Queda A, C. Volver a meter B rompería la regla de cualquier editor.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 31 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q25",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 25,
      "prompt": "¿Por qué el líder técnico pide una cola con nodos en vez de un arreglo con `push` y `shift`?",
      "options": [
        {
          "id": "A",
          "text": "Porque `push` es O(n) en los arreglos"
        },
        {
          "id": "B",
          "text": "Porque los arreglos no pueden guardar objetos de turnos"
        },
        {
          "id": "C",
          "text": "Porque `shift()` mueve todos los elementos una posición (O(n)) y con nodos desencolar es O(1)"
        },
        {
          "id": "D",
          "text": "Porque con nodos la cola atiende primero al último que llegó"
        }
      ],
      "correctOptionId": "C",
      "explanation": null,
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 31 (imagen no publicada)",
        "Fuente 32 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q26",
      "trayecto": "Trayecto 2",
      "topic": "Listas enlazadas, pilas, colas y recursión",
      "number": 26,
      "prompt": "Una cola guardada en un arreglo de tamaño fijo va dejando posiciones vacías al inicio a medida que atiende. ¿Qué tipo de cola reutiliza esas posiciones?",
      "options": [
        {
          "id": "A",
          "text": "La cola circular: el final da la vuelta al inicio del arreglo"
        },
        {
          "id": "B",
          "text": "La pila"
        },
        {
          "id": "C",
          "text": "La cola de prioridad"
        },
        {
          "id": "D",
          "text": "La lista doblemente enlazada"
        }
      ],
      "correctOptionId": "A",
      "explanation": "En la cola circular el final da la vuelta y ocupa las posiciones que dejaron los atendidos, sin desperdiciar memoria. La de prioridad ordena por urgencia, la pila es LIFO y la lista doble no usa un arreglo fijo.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 32 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q27",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 27,
      "prompt": "En Asistencias (CoderID en la columna D), la columna Clan usa =BUSCARX(D2;Coders!A:A;Coders!C:C). ¿Qué hace?",
      "options": [
        {
          "id": "A",
          "text": "Copia toda la columna C de Coders dentro de la hoja Asistencias"
        },
        {
          "id": "B",
          "text": "Cuenta cuántos coders de la columna A de Coders pertenecen al clan de D2"
        },
        {
          "id": "C",
          "text": "Busca el clan de D2 en la columna C de Coders y devuelve su CoderID"
        },
        {
          "id": "D",
          "text": "Busca el CoderID de D2 en la columna A de Coders y trae el clan de la columna C"
        }
      ],
      "correctOptionId": "D",
      "explanation": "BUSCARX busca el valor de D2 (el CoderID) en Coders!A:A y devuelve lo que está en la misma fila de Coders!C:C, que es el clan. No cuenta ni copia columnas completas.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 32 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q28",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 28,
      "prompt": "¿Cuál es el orden correcto del ciclo del análisis de datos?",
      "options": [
        {
          "id": "A",
          "text": "Preguntar, analizar, obtener, visualizar, limpiar, decidir"
        },
        {
          "id": "B",
          "text": "Obtener, analizar, visualizar, preguntar, limpiar, decidir"
        },
        {
          "id": "C",
          "text": "Obtener, limpiar, preguntar, analizar, decidir, visualizar"
        },
        {
          "id": "D",
          "text": "Preguntar, obtener, limpiar, analizar, visualizar, decidir"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Todo empieza con una pregunta de negocio clara y termina en una decisión. Sin la pregunta no sabes qué datos buscar, y limpiar va antes de analizar para que los cálculos no salgan mal.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 32 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q29",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 29,
      "prompt": "Antes de empezar, el módulo pide poner la configuración regional de Sheets en Colombia. ¿Qué cambia en las fórmulas?",
      "options": [
        {
          "id": "A",
          "text": "Las funciones se escriben en inglés, como VLOOKUP"
        },
        {
          "id": "B",
          "text": "Los porcentajes se redondean a números enteros"
        },
        {
          "id": "C",
          "text": "Las fechas se guardan como texto y no como fecha"
        },
        {
          "id": "D",
          "text": "Los argumentos se separan con punto y coma (;)"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Con la configuración regional de Colombia las fórmulas usan ; para separar los argumentos, como en =PROMEDIO.SI(E:E;\"Tarde\";G:G). Las funciones van en español, como BUSCARX, y la configuración no convierte fechas ni redondea.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 32 (imagen no publicada)",
        "Fuente 33 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q30",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 30,
      "prompt": "¿Qué gráfico usas para comparar el % de asistencia entre los clanes?",
      "options": [
        {
          "id": "A",
          "text": "Tarjeta con un solo valor"
        },
        {
          "id": "B",
          "text": "Tabla con mapa de calor por coder"
        },
        {
          "id": "C",
          "text": "Barras, ordenadas de menor a mayor"
        },
        {
          "id": "D",
          "text": "Serie temporal semanal"
        }
      ],
      "correctOptionId": "C",
      "explanation": "Las barras sirven para comparar clanes o días, ordenadas de menor a mayor. La serie temporal muestra la tendencia, la tarjeta un solo KPI y la tabla con mapa de calor el detalle por coder.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 33 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q31",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 31,
      "prompt": "En la hoja Asistencias, ¿por qué se guarda el CoderID y no el nombre ni la jornada del coder?",
      "options": [
        {
          "id": "A",
          "text": "Porque Sheets no deja escribir nombres en una hoja con validación"
        },
        {
          "id": "B",
          "text": "Porque la Ley 1581 prohíbe guardar la jornada de un coder"
        },
        {
          "id": "C",
          "text": "Porque esos datos viven en Coders y se traen con BUSCARX usando la clave"
        },
        {
          "id": "D",
          "text": "Porque así las fórmulas de la hoja KPIs se calculan más rápido"
        }
      ],
      "correctOptionId": "C",
      "explanation": "El nombre, el clan y la jornada viven en la hoja Coders; en Asistencias solo va la clave. Con ella BUSCARX trae lo que haga falta. La validación no impide escribir nombres y la ley no habla de jornadas.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 33 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q32",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 32,
      "prompt": "¿Qué campo calculado de Data Studio marca con 1 los registros puntuales?",
      "options": [
        {
          "id": "A",
          "text": "CASE WHEN Estado IN (\"Presente\",\"Tarde\") THEN 1 ELSE 0 END"
        },
        {
          "id": "B",
          "text": "CASE WHEN Estado = \"Tarde\" THEN 1 ELSE 0 END"
        },
        {
          "id": "C",
          "text": "CASE WHEN Estado = \"Presente\" THEN 1 ELSE 0 END"
        },
        {
          "id": "D",
          "text": "CASE WHEN Estado <> \"Ausente\" THEN 1 ELSE 0 END"
        }
      ],
      "correctOptionId": "C",
      "explanation": null,
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 33 (imagen no publicada)",
        "Fuente 34 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q33",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 33,
      "prompt": "¿Qué validación pide la práctica guiada para la columna CoderID de la hoja Asistencias?",
      "options": [
        {
          "id": "A",
          "text": "Una lista desde la hoja Coders"
        },
        {
          "id": "B",
          "text": "Una regla de hora, como en HoraLlegada"
        },
        {
          "id": "C",
          "text": "Un número entero entre 1 y 30"
        },
        {
          "id": "D",
          "text": "Una lista desde la hoja Catalogos"
        }
      ],
      "correctOptionId": "A",
      "explanation": "CoderID se valida con una lista desde Coders, para registrar solo coders que existen. Catalogos alimenta la lista de Estado, la regla de hora es para HoraLlegada y los CoderID son códigos como C001, no números.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 34 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q34",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 34,
      "prompt": "Conectas la hoja Asistencias y la serie temporal semanal no muestra nada coherente. Según el módulo, ¿qué revisas primero?",
      "options": [
        {
          "id": "A",
          "text": "Que el TL tenga permiso de lector sobre el informe"
        },
        {
          "id": "B",
          "text": "Que el informe use una paleta neutra con un color de acento"
        },
        {
          "id": "C",
          "text": "Que la columna Fecha quede como tipo Fecha en la fuente de datos"
        },
        {
          "id": "D",
          "text": "Que la hoja tenga exactamente 360 registros, ni uno más"
        }
      ],
      "correctOptionId": "C",
      "explanation": "El error más común es que Fecha no quede como tipo Fecha en la fuente de datos, y sin eso la serie temporal no agrupa por semana. La cantidad de registros, la paleta y los permisos no afectan el tipo del campo.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 34 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q35",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 35,
      "prompt": "¿Qué datos de los coders van en la base de datos «Riwi Asistencia»?",
      "options": [
        {
          "id": "A",
          "text": "El documento de identidad como CoderID, porque es único"
        },
        {
          "id": "B",
          "text": "Nombre real y teléfono, para poder contactarlos"
        },
        {
          "id": "C",
          "text": "Datos reales, siempre que la hoja quede protegida"
        },
        {
          "id": "D",
          "text": "Solo datos ficticios, sin documentos ni teléfonos"
        }
      ],
      "correctOptionId": "D",
      "explanation": "El módulo trabaja solo con datos ficticios, sin documentos ni teléfonos, como lo pide la Ley 1581 de 2012 de protección de datos personales. Proteger la hoja o usar el documento como clave no cambia esa regla.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 34 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q36",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 36,
      "prompt": "¿Qué calcula =PROMEDIO.SI(Asistencias!E:E;\"Tarde\";Asistencias!G:G) en la hoja KPIs?",
      "options": [
        {
          "id": "A",
          "text": "Cuántos registros de la columna E tienen el estado Tarde"
        },
        {
          "id": "B",
          "text": "El porcentaje de registros que llegaron tarde en la semana"
        },
        {
          "id": "C",
          "text": "El promedio de minutos de retraso de todos los registros de la hoja"
        },
        {
          "id": "D",
          "text": "El promedio de minutos de retraso, solo de los registros con estado Tarde"
        }
      ],
      "correctOptionId": "D",
      "explanation": null,
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 34 (imagen no publicada)",
        "Fuente 35 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q37",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 37,
      "prompt": "¿Cuándo conviene un gráfico de anillo en el dashboard?",
      "options": [
        {
          "id": "A",
          "text": "Para el detalle por coder, con lo crítico resaltado"
        },
        {
          "id": "B",
          "text": "Para ver si la asistencia mejora semana a semana"
        },
        {
          "id": "C",
          "text": "Para comparar a los 30 coders ordenados por ausencias"
        },
        {
          "id": "D",
          "text": "Solo con pocas categorías, como los 4 estados"
        }
      ],
      "correctOptionId": "D",
      "explanation": "El anillo muestra partes de un todo y solo se lee bien con pocas categorías. La tendencia va en serie temporal, el detalle por coder en tabla con mapa de calor y la comparación de muchos elementos en barras.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 35 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q38",
      "trayecto": "Trayecto 2",
      "topic": "Google Sheets como base de datos y dashboard en Data Studio",
      "number": 38,
      "prompt": "Según el módulo, ¿cómo se organiza una hoja de cálculo para usarla como base de datos?",
      "options": [
        {
          "id": "A",
          "text": "Una hoja por cada coder, con todas sus asistencias y notas en filas"
        },
        {
          "id": "B",
          "text": "Una hoja por clan, con el nombre del coder repetido en cada registro"
        },
        {
          "id": "C",
          "text": "Una sola hoja grande, con una columna por sesión y las fórmulas al final"
        },
        {
          "id": "D",
          "text": "Una tabla por entidad, una fila por registro y claves que las relacionan"
        }
      ],
      "correctOptionId": "D",
      "explanation": "La hoja como base de datos lleva una tabla por entidad, una fila por registro, claves que las relacionan y un catálogo con los valores permitidos. Las otras opciones mezclan entidades o repiten datos.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 35 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q39",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 39,
      "prompt": "En % Asistencia = DIVIDE(CALCULATE([Registros], Asistencias[Estado] IN {\"Presente\",\"Tarde\"}), [Registros]), ¿qué hace CALCULATE?",
      "options": [
        {
          "id": "A",
          "text": "Divide los registros entre el número de coders del clan"
        },
        {
          "id": "B",
          "text": "Crea una columna nueva con 1 o 0 en cada fila de Asistencias"
        },
        {
          "id": "C",
          "text": "Suma los minutos de retraso de los registros Presente y Tarde"
        },
        {
          "id": "D",
          "text": "Cuenta los registros cambiando el filtro a solo Presente o Tarde"
        }
      ],
      "correctOptionId": "D",
      "explanation": "CALCULATE evalúa [Registros] cambiando el filtro: solo cuenta los registros «Presente» o «Tarde». No suma minutos, no crea columnas y la división la hace DIVIDE.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 35 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q40",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 40,
      "prompt": "Desde Asistencias haces «Agrupar por» CoderID. ¿Qué obtienes?",
      "options": [
        {
          "id": "A",
          "text": "Una fila por sesión con el número de coders presentes y tarde"
        },
        {
          "id": "B",
          "text": "Una fila por coder con total de registros, asistencias, ausencias y promedio de MinutosTarde"
        },
        {
          "id": "C",
          "text": "Una fila por clan con su % de asistencia y su nota promedio"
        },
        {
          "id": "D",
          "text": "La misma tabla de registros, ahora ordenada por CoderID"
        }
      ],
      "correctOptionId": "B",
      "explanation": "Agrupar por CoderID deja una fila por coder con los cálculos que pides: total de registros, asistencias (suma de Asistio), ausencias y promedio de MinutosTarde. No agrupa por sesión ni por clan, y no se queda con todos los registros.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 35 (imagen no publicada)",
        "Fuente 36 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q41",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 41,
      "prompt": "Las notas de un grupo son 4,5; 4,4; 4,6; 4,5 y 0,5 (un coder no presentó). ¿Qué medida describe mejor la nota típica?",
      "options": [
        {
          "id": "A",
          "text": "La mediana, 4,6, porque es el valor del centro de la lista"
        },
        {
          "id": "B",
          "text": "La dispersión, porque mide qué tan separadas están las notas"
        },
        {
          "id": "C",
          "text": "La mediana, 4,5, porque no se deja mover por el valor extremo"
        },
        {
          "id": "D",
          "text": "La media, 3,7, porque tiene en cuenta todas las notas"
        }
      ],
      "correctOptionId": "C",
      "explanation": "Media: (4,5 + 4,4 + 4,6 + 4,5 + 0,5) / 5 = 18,5 / 5 = 3,7, arrastrada por el 0,5. Mediana: se ordenan (0,5; 4,4; 4,5; 4,5; 4,6) y el centro es 4,5. El 4,6 sale de no ordenar la lista, y la dispersión mide qué tan separados están los datos, no la nota típica.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 36 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q42",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 42,
      "prompt": "En el gráfico de dispersión, los coders que más asisten tienen mejor nota y =COEF.DE.CORREL() da una relación positiva. ¿Qué escribes en la interpretación?",
      "options": [
        {
          "id": "A",
          "text": "Asistir causa la mejor nota, así que basta con subir la asistencia de todos"
        },
        {
          "id": "B",
          "text": "La nota causa la asistencia: los coders con buenas notas van más a clase"
        },
        {
          "id": "C",
          "text": "No se puede concluir nada, porque los datos del proyecto son ficticios"
        },
        {
          "id": "D",
          "text": "Hay una relación entre asistencia y nota que vale la pena investigar, sin afirmar la causa"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Correlación no es causalidad: que dos cosas suban juntas no prueba que una cause la otra, y puede haber otras causas. Que los datos sean ficticios no impide practicar cómo leer una relación.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 36 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q43",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 43,
      "prompt": "Tienes las evaluaciones de dos grupos en dos CSV con las mismas columnas y las quieres en una sola tabla. ¿Qué usas en Power Query?",
      "options": [
        {
          "id": "A",
          "text": "Columna condicional"
        },
        {
          "id": "B",
          "text": "Combinar consultas"
        },
        {
          "id": "C",
          "text": "Anexar consultas"
        },
        {
          "id": "D",
          "text": "Agrupar por"
        }
      ],
      "correctOptionId": "C",
      "explanation": null,
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 36 (imagen no publicada)",
        "Fuente 37 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q44",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 44,
      "prompt": "En el esquema estrella de «Riwi Alerta Temprana», ¿cuáles son tablas de hechos?",
      "options": [
        {
          "id": "A",
          "text": "Asistencias y Evaluaciones"
        },
        {
          "id": "B",
          "text": "Clanes y Evaluaciones"
        },
        {
          "id": "C",
          "text": "Calendario y Coders"
        },
        {
          "id": "D",
          "text": "Coders y Clanes"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Los hechos registran lo que pasa, con muchas filas, una por evento: Asistencias y Evaluaciones. Coders, Clanes y Calendario son dimensiones: describen quién, dónde y cuándo.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 37 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q45",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 45,
      "prompt": "¿Qué cuenta la medida Registros = COUNTROWS(Asistencias)?",
      "options": [
        {
          "id": "A",
          "text": "Los coders distintos que tienen al menos un registro"
        },
        {
          "id": "B",
          "text": "Solo los registros con estado Presente"
        },
        {
          "id": "C",
          "text": "Las filas de Asistencias, es decir, el total de registros"
        },
        {
          "id": "D",
          "text": "Las columnas que tiene la tabla Asistencias"
        }
      ],
      "correctOptionId": "C",
      "explanation": "COUNTROWS cuenta las filas de una tabla y es la base de casi todos los KPIs. No cuenta coders distintos, no filtra por estado (para eso está CALCULATE) y no cuenta columnas.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 37 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q46",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 46,
      "prompt": "Tu equipo necesita que varias personas editen la BD a la vez y conectarla con Google Forms y Data Studio. ¿Qué herramienta encaja mejor?",
      "options": [
        {
          "id": "A",
          "text": "Excel de escritorio con Power Query"
        },
        {
          "id": "B",
          "text": "Excel en la web con Power Query"
        },
        {
          "id": "C",
          "text": "Power BI Desktop"
        },
        {
          "id": "D",
          "text": "Google Sheets"
        }
      ],
      "correctOptionId": "D",
      "explanation": "Google Sheets está en la nube, deja trabajar a varias personas a la vez y se conecta con Forms y Data Studio. En Excel colaborar exige OneDrive o SharePoint, Power Query solo está en el escritorio y Power BI no es para capturar datos.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 37 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q47",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 47,
      "prompt": "¿Qué diferencia hay entre una columna calculada y una medida en DAX?",
      "options": [
        {
          "id": "A",
          "text": "La columna se calcula fila por fila y se guarda; la medida se calcula al momento según los filtros"
        },
        {
          "id": "B",
          "text": "La medida solo sirve en tarjetas y la columna solo sirve en matrices"
        },
        {
          "id": "C",
          "text": "La columna se escribe en DAX y la medida se escribe en Power Query"
        },
        {
          "id": "D",
          "text": "La medida se calcula fila por fila y se guarda; la columna se calcula al momento según los filtros"
        }
      ],
      "correctOptionId": "A",
      "explanation": "La columna se calcula fila por fila y queda guardada en la tabla. La medida se calcula en el momento, según los filtros del tablero, por eso los KPIs van como medidas. Las dos se escriben en DAX y sirven en cualquier visual.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 37 (imagen no publicada)",
        "Fuente 38 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q48",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 48,
      "prompt": "En la columna Estado llegan valores como « tarde» y «AUSENTE». ¿Qué pasos de Power Query los arreglan?",
      "options": [
        {
          "id": "A",
          "text": "Recortar, poner mayúscula inicial y reemplazar los valores mal escritos"
        },
        {
          "id": "B",
          "text": "Cambiar el tipo de la columna Estado a número decimal"
        },
        {
          "id": "C",
          "text": "Anexar la tabla Ingles debajo de la tabla Asistencias"
        },
        {
          "id": "D",
          "text": "Agrupar por CoderID y sumar los estados de cada coder"
        }
      ],
      "correctOptionId": "A",
      "explanation": "Recortar quita los espacios, la mayúscula inicial iguala la escritura y reemplazar corrige lo que siga mal. Agrupar, anexar o cambiar el tipo a número no limpian el texto.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 38 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q49",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 49,
      "prompt": "Con la misma regla (Alto: asistencia < 80 % o nota < 3,0; Medio: asistencia < 90 % o nota < 3,5), un coder tiene 95 % de asistencia y nota 2,8. ¿Qué riesgo tiene?",
      "options": [
        {
          "id": "A",
          "text": "Medio"
        },
        {
          "id": "B",
          "text": "Alto"
        },
        {
          "id": "C",
          "text": "Bajo"
        },
        {
          "id": "D",
          "text": "Medio, porque la asistencia compensa la nota"
        }
      ],
      "correctOptionId": "B",
      "explanation": "La nota 2,8 es menor que 3,0, así que ya cumple una condición de Alto: con «o» basta una. La buena asistencia no compensa. Por eso la asistencia sola no basta para medir el riesgo.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 38 (imagen no publicada)"
      ],
      "notes": null
    },
    {
      "id": "t2-q50",
      "trayecto": "Trayecto 2",
      "topic": "Power Query en Excel y tablero en Power BI",
      "number": 50,
      "prompt": "Calendario = ADDCOLUMNS(CALENDAR(MIN(Asistencias[Fecha]), MAX(Asistencias[Fecha])), ...). ¿Qué fechas tiene?",
      "options": [
        {
          "id": "A",
          "text": "Solo los días en que hubo sesión registrada en Asistencias"
        },
        {
          "id": "B",
          "text": "Todos los días del año en curso, de enero a diciembre"
        },
        {
          "id": "C",
          "text": "Solo las fechas en que hubo evaluaciones en el grupo"
        },
        {
          "id": "D",
          "text": "Todos los días desde la primera hasta la última fecha de Asistencias"
        }
      ],
      "correctOptionId": "D",
      "explanation": "CALENDAR crea una fila por día entre la fecha mínima y la máxima de Asistencias, incluidos los días sin sesión. No usa el año completo ni las fechas de Evaluaciones.",
      "status": "verified",
      "origin": "platform",
      "sources": [
        "Fuente 38 (imagen no publicada)"
      ],
      "notes": null
    }
  ],
  "coverage": [
    {
      "file": "Fuente 01 (imagen no publicada)",
      "kind": "instructions",
      "questionIds": [],
      "notes": null
    },
    {
      "file": "Fuente 02 (imagen no publicada)",
      "kind": "summary",
      "questionIds": [],
      "notes": null
    },
    {
      "file": "Fuente 03 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q01",
        "t1-q02",
        "t1-q03"
      ],
      "notes": null
    },
    {
      "file": "Fuente 04 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q03",
        "t1-q04",
        "t1-q05"
      ],
      "notes": null
    },
    {
      "file": "Fuente 05 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q06",
        "t1-q07",
        "t1-q08"
      ],
      "notes": null
    },
    {
      "file": "Fuente 06 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q08",
        "t1-q09",
        "t1-q10"
      ],
      "notes": null
    },
    {
      "file": "Fuente 07 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q10",
        "t1-q11",
        "t1-q12"
      ],
      "notes": null
    },
    {
      "file": "Fuente 08 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q11",
        "t1-q12",
        "t1-q13"
      ],
      "notes": null
    },
    {
      "file": "Fuente 09 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q13",
        "t1-q14",
        "t1-q15"
      ],
      "notes": null
    },
    {
      "file": "Fuente 10 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q16",
        "t1-q17",
        "t1-q18"
      ],
      "notes": null
    },
    {
      "file": "Fuente 11 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q19",
        "t1-q20",
        "t1-q21"
      ],
      "notes": null
    },
    {
      "file": "Fuente 12 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q22",
        "t1-q23",
        "t1-q24"
      ],
      "notes": null
    },
    {
      "file": "Fuente 13 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q24",
        "t1-q25",
        "t1-q26"
      ],
      "notes": null
    },
    {
      "file": "Fuente 14 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q26",
        "t1-q27",
        "t1-q28"
      ],
      "notes": null
    },
    {
      "file": "Fuente 15 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q28",
        "t1-q29",
        "t1-q30",
        "t1-q31"
      ],
      "notes": null
    },
    {
      "file": "Fuente 16 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q31",
        "t1-q32",
        "t1-q33"
      ],
      "notes": null
    },
    {
      "file": "Fuente 17 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q33",
        "t1-q34",
        "t1-q35"
      ],
      "notes": null
    },
    {
      "file": "Fuente 18 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q36",
        "t1-q37",
        "t1-q38"
      ],
      "notes": null
    },
    {
      "file": "Fuente 19 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q38",
        "t1-q39",
        "t1-q40",
        "t1-q41"
      ],
      "notes": null
    },
    {
      "file": "Fuente 20 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q41",
        "t1-q42",
        "t1-q43"
      ],
      "notes": null
    },
    {
      "file": "Fuente 21 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q43",
        "t1-q44",
        "t1-q45"
      ],
      "notes": null
    },
    {
      "file": "Fuente 22 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q45",
        "t1-q46",
        "t1-q47"
      ],
      "notes": null
    },
    {
      "file": "Fuente 23 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t1-q47",
        "t1-q48",
        "t1-q49",
        "t1-q50"
      ],
      "notes": null
    },
    {
      "file": "Fuente 24 (imagen no publicada)",
      "kind": "instructions",
      "questionIds": [],
      "notes": null
    },
    {
      "file": "Fuente 25 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q01",
        "t2-q02",
        "t2-q03"
      ],
      "notes": null
    },
    {
      "file": "Fuente 26 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q03",
        "t2-q04",
        "t2-q05",
        "t2-q06"
      ],
      "notes": null
    },
    {
      "file": "Fuente 27 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q07",
        "t2-q08",
        "t2-q09",
        "t2-q10"
      ],
      "notes": null
    },
    {
      "file": "Fuente 28 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q10",
        "t2-q11",
        "t2-q12",
        "t2-q13",
        "t2-q14"
      ],
      "notes": null
    },
    {
      "file": "Fuente 29 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q14",
        "t2-q15",
        "t2-q16",
        "t2-q17"
      ],
      "notes": null
    },
    {
      "file": "Fuente 30 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q17",
        "t2-q18",
        "t2-q19",
        "t2-q20",
        "t2-q21"
      ],
      "notes": null
    },
    {
      "file": "Fuente 31 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q21",
        "t2-q22",
        "t2-q23",
        "t2-q24",
        "t2-q25"
      ],
      "notes": null
    },
    {
      "file": "Fuente 32 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q25",
        "t2-q26",
        "t2-q27",
        "t2-q28",
        "t2-q29"
      ],
      "notes": null
    },
    {
      "file": "Fuente 33 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q29",
        "t2-q30",
        "t2-q31",
        "t2-q32"
      ],
      "notes": null
    },
    {
      "file": "Fuente 34 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q32",
        "t2-q33",
        "t2-q34",
        "t2-q35",
        "t2-q36"
      ],
      "notes": null
    },
    {
      "file": "Fuente 35 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q36",
        "t2-q37",
        "t2-q38",
        "t2-q39",
        "t2-q40"
      ],
      "notes": null
    },
    {
      "file": "Fuente 36 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q40",
        "t2-q41",
        "t2-q42",
        "t2-q43"
      ],
      "notes": null
    },
    {
      "file": "Fuente 37 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q43",
        "t2-q44",
        "t2-q45",
        "t2-q46",
        "t2-q47"
      ],
      "notes": null
    },
    {
      "file": "Fuente 38 (imagen no publicada)",
      "kind": "questions",
      "questionIds": [
        "t2-q47",
        "t2-q48",
        "t2-q49",
        "t2-q50"
      ],
      "notes": null
    }
  ],
  "summary": {
    "dedup": {
      "sourceScreenshots": 38,
      "uniqueQuestions": 100,
      "verified": 91,
      "incomplete": 9
    }
  }
};
