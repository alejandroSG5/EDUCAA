const educaData = {
  levels: [
    {
      id: "rendimiento",
      title: "Falla de Rendimiento",
      icon: "⚡",
      questions: [
        {
          id: "q_rend_1",
          problem: "Un cliente trae su PC y menciona que está muy lenta. Tú decides limpiar archivos y desinstalar programas que no usa para que no falle en el futuro.",
          q: "¿Qué tipo de servicio técnico es, preventivo o correctivo?",
          options: [
            "Es mantenimiento correctivo porque ya está lenta.",
            "Es mantenimiento de hardware exclusivo.",
            "Es mantenimiento preventivo.",
            "Es formateo de bajo nivel.",
            "Es un servicio de actualización de BIOS.",
            "Es mantenimiento lógico destructivo."
          ],
          correct: 2,
          example: "Explicación: El mantenimiento preventivo se adelanta a las fallas críticas. Como aún enciende y funciona, limpiar el sistema evita que colapse después."
        },
        {
          id: "q_rend_2",
          problem: "La PC tarda demasiado en abrir múltiples pestañas del navegador y los programas se congelan al usarlos simultáneamente.",
          q: "¿Por qué añadir memoria RAM ayudaría a resolver este problema?",
          options: [
            "Porque la RAM limpia los virus automáticamente.",
            "Porque la RAM actúa como espacio de trabajo rápido para programas abiertos.",
            "Porque aumenta la capacidad de guardar fotos y videos.",
            "Porque enfría el procesador reduciendo los tirones.",
            "Porque la RAM mejora la resolución gráfica de la pantalla.",
            "Porque repara los sectores dañados del disco duro."
          ],
          correct: 1,
          example: "Explicación: Imagina la RAM como una mesa de trabajo. Si abres muchos programas (libros), necesitas una mesa más grande para no ir lento."
        },
        {
          id: "q_rend_3",
          problem: "El problema de rendimiento se presenta en una Laptop ultradelgada (Ultrabook) del 2023.",
          q: "Si el problema se presenta en la laptop, ¿es posible aumentar la RAM?",
          options: [
            "Sí, todas las laptops permiten aumentar la RAM sin problemas.",
            "No, las laptops nunca han permitido cambiar la RAM.",
            "Depende, muchas laptops modernas traen la RAM soldada a la placa.",
            "Sí, conectando una USB especial que funciona como RAM.",
            "Solo si se le cambia también el disco duro al mismo tiempo.",
            "Sí, pero solo si es de la marca Apple."
          ],
          correct: 2,
          example: "Explicación: Aunque las laptops convencionales tienen ranuras SO-DIMM, muchas ultrabooks recientes sueldan la RAM directamente a la tarjeta madre para ahorrar espacio, impidiendo su actualización."
        },
        {
          id: "q_rend_4",
          problem: "Quieres comprar más RAM, pero antes necesitas estar seguro de que tu PC puede aceptarla y tiene espacio.",
          q: "¿Cómo saber que es posible aumentar la RAM?",
          options: [
            "Pesando la computadora para ver si es pesada.",
            "Abriendo el administrador de tareas y borrando procesos.",
            "Instalando un antivirus para que analice la placa base.",
            "Buscando el modelo en internet o usando software como CPU-Z.",
            "Midiento el voltaje del cargador de la laptop.",
            "Tocando la parte inferior para ver si se calienta."
          ],
          correct: 3,
          example: "Explicación: Programas gratuitos como CPU-Z te muestran la pestaña 'SPD' donde puedes ver cuántas ranuras (slots) tiene tu tarjeta madre y cuántas están vacías."
        },
        {
          id: "q_rend_5",
          problem: "El disco de la computadora está lleno de archivos basura, caché y programas que el cliente instaló pero ya no usa.",
          q: "¿Qué programa podrías usar para eliminar archivos y programas instalados de forma segura?",
          options: [
            "Microsoft Word o Excel.",
            "Adobe Photoshop.",
            "CCleaner o Revo Uninstaller.",
            "Google Chrome.",
            "VLC Media Player.",
            "WinRAR o 7-Zip."
          ],
          correct: 2,
          example: "Explicación: CCleaner borra archivos temporales y caché, mientras que Revo Uninstaller elimina programas y borra todos los rastros que dejan en el registro de Windows."
        }
      ]
    },
    {
      id: "software",
      title: "Falla de Software",
      icon: "💻",
      questions: [
        {
          id: "q_soft_1",
          problem: "El navegador cambia su página de inicio solo y la PC muestra publicidad emergente incluso sin estar navegando.",
          q: "¿Qué es un spyware?",
          options: [
            "Un programa que acelera el internet.",
            "Un programa espía que roba información y muestra anuncios sin permiso.",
            "Una actualización de seguridad de Windows.",
            "Un tipo de disco duro virtual.",
            "Una herramienta para hacer copias de seguridad.",
            "Un cable interno de la tarjeta madre."
          ],
          correct: 1,
          example: "Explicación: El spyware se instala a escondidas, rastrea tus hábitos de navegación para vender tus datos a agencias de publicidad o para robar contraseñas."
        },
        {
          id: "q_soft_2",
          problem: "Instalaste un nuevo teclado gamer pero los botones especiales de luces y macros no funcionan.",
          q: "¿Qué es un driver (controlador)?",
          options: [
            "Un virus que controla el mouse remotamente.",
            "Una pieza de metal que sostiene el teclado.",
            "Un software que enseña a Windows a comunicarse con un hardware.",
            "Un programa para descargar videos de internet.",
            "Una memoria especial dentro de la impresora.",
            "El botón físico de encendido de la PC."
          ],
          correct: 2,
          example: "Explicación: El driver es un 'traductor'. Sin el driver específico del fabricante, Windows solo sabrá usar las teclas básicas, pero no las luces ni los macros del teclado."
        },
        {
          id: "q_soft_3",
          problem: "El sistema operativo de una PC está muy dañado, falta el archivo 'ntoskrnl.exe' pero el cliente tiene fotos importantes que no quiere perder.",
          q: "¿Qué diferencia existe entre reparar y formatear Windows?",
          options: [
            "Ambas borran todos los datos sin excepción.",
            "Reparar arregla archivos de sistema conservando tus datos; Formatear borra todo el disco duro.",
            "Formatear es más rápido y guarda tus archivos, reparar los elimina.",
            "Reparar es solo para laptops y formatear para computadoras de escritorio.",
            "No hay diferencia, son dos palabras para lo mismo.",
            "Formatear instala antivirus, reparar instala Office."
          ],
          correct: 1,
          example: "Explicación: La reparación sobreescribe los archivos vitales de Windows dañados. El formateo destruye el sistema de archivos completo, ideal para empezar desde cero si hay virus incurables."
        },
        {
          id: "q_soft_4",
          problem: "Un usuario no tiene dinero para comprar más RAM física, pero Windows le lanza errores de 'Memoria Insuficiente'.",
          q: "¿Cómo agregar memoria virtual a la PC?",
          options: [
            "Conectando un monitor más grande a la placa base.",
            "Descargando más memoria RAM desde una página web.",
            "A través de las 'Opciones avanzadas de rendimiento' en las propiedades del sistema.",
            "Limpiando el polvo de las memorias con una goma de borrar.",
            "Cambiando el fondo de pantalla por uno de color negro.",
            "Apretando las teclas CTRL + ALT + SUPR repetidamente."
          ],
          correct: 2,
          example: "Explicación: En Windows puedes asignar una parte de tu disco duro (Archivo de paginación) para que actúe como RAM de emergencia. Es más lento, pero evita que los programas se cierren de golpe."
        }
      ]
    },
    {
      id: "virus",
      title: "Virus y Amenazas",
      icon: "🦠",
      questions: [
        {
          id: "q_vir_1",
          problem: "Descargaste un archivo pirata y de pronto tus documentos cambiaron de nombre y se abren programas solos.",
          q: "¿Qué es un virus informático?",
          options: [
            "Un error de fábrica en el monitor.",
            "Un código malicioso diseñado para alterar el sistema y autoreplicarse.",
            "Un problema exclusivo del internet por cable.",
            "Un desgaste natural de los circuitos de la PC.",
            "Un sobrecalentamiento del disco duro.",
            "Un programa creado por Microsoft para actualizar Windows."
          ],
          correct: 1,
          example: "Explicación: Actúa como un virus biológico: infecta archivos sanos (huésped), toma el control de funciones y busca esparcirse a memorias USB o por red."
        },
        {
          id: "q_vir_2",
          problem: "Necesitas recomendar un software de protección básica para un usuario doméstico que no quiere pagar licencias.",
          q: "Menciona un antivirus que recomendarías a los usuarios y explica por qué.",
          options: [
            "Ares, porque descarga música rápido.",
            "Windows Defender, porque es gratuito, ligero y ya viene integrado en Windows.",
            "CCleaner, porque limpia los virus del teclado.",
            "Photoshop, porque edita los virus visualmente.",
            "WinRAR, porque comprime los virus para que no salgan.",
            "No instalar ninguno, porque todos son falsos."
          ],
          correct: 1,
          example: "Explicación: Windows Defender ha evolucionado hasta convertirse en una de las mejores opciones del mercado: no tiene anuncios, se actualiza solo y no consume tantos recursos como otros antivirus gratuitos de terceros."
        },
        {
          id: "q_vir_3",
          problem: "Al revisar el interior del gabinete de una computadora, notas que hay un olor a tabaco y polvo muy denso y pegajoso.",
          q: "¿Por qué debes evitar la exposición de humo a la PC?",
          options: [
            "Porque marea al usuario al usarla.",
            "Porque el humo decolora la pantalla del monitor.",
            "Porque deja residuos pegajosos que atrapan polvo en los ventiladores y causan sobrecalentamiento.",
            "Porque el humo entra al disco duro y borra los datos magnéticos.",
            "Porque hace que el teclado se vuelva más ruidoso.",
            "Porque atrae virus informáticos por internet."
          ],
          correct: 2,
          example: "Explicación: El alquitrán del cigarro crea una película adherente sobre las aspas de los coolers y disipadores. El polvo normal se pega formando una capa gruesa casi imposible de quitar con solo aire comprimido."
        }
      ]
    },
    {
      id: "hdd",
      title: "Disco Duro",
      icon: "💽",
      questions: [
        {
          id: "q_hdd_1",
          problem: "El cliente quiere saber dónde se quedan guardados sus documentos de Word cuando apaga la computadora.",
          q: "¿Qué es un disco duro (HDD) y cuál es su función?",
          options: [
            "Es la memoria temporal que se borra al apagar.",
            "Es el componente encargado de dar video a la pantalla.",
            "Es la unidad de almacenamiento permanente de programas, archivos y sistema operativo.",
            "Es el ventilador principal del equipo.",
            "Es la batería que mantiene la hora del sistema.",
            "Es el chip que realiza las operaciones matemáticas."
          ],
          correct: 2,
          example: "Explicación: A diferencia de la RAM, el disco duro utiliza platos magnéticos giratorios para almacenar la información de manera persistente aunque no haya energía eléctrica."
        },
        {
          id: "q_hdd_2",
          problem: "La computadora hace un sonido constante de clics metálicos (tap-tap) y no inicia Windows.",
          q: "Explique la diferencia entre fallo lógico y fallo físico en un HDD.",
          options: [
            "Fallo lógico es la falta de voltaje; físico es la falta de internet.",
            "Fallo lógico es daño en el sistema de archivos (reparable); físico es daño mecánico en piezas (requiere cambio).",
            "Fallo lógico significa que la tarjeta gráfica se quemó; físico es que el monitor se rompió.",
            "Fallo lógico es exceso de polvo; físico es un virus.",
            "No hay diferencia, ambos se solucionan formateando.",
            "Fallo lógico ocurre solo en Laptops; físico solo en PC de escritorio."
          ],
          correct: 1,
          example: "Explicación: El sonido 'tap-tap' indica un fallo FÍSICO grave (la aguja lectora choca contra el plato). Un fallo lógico sería, por ejemplo, que el índice NTFS se corrompa por un apagón."
        },
        {
          id: "q_hdd_3",
          problem: "Windows advierte que el disco podría fallar pronto y te pide respaldar la información. Quieres verificar si esto es cierto.",
          q: "¿Qué es el análisis S.M.A.R.T. y qué información proporciona?",
          options: [
            "Es un programa para descargar música.",
            "Es un sistema de autodiagnóstico del disco que avisa de sectores dañados y problemas mecánicos inminentes.",
            "Es una herramienta de Windows para cambiar el fondo de pantalla.",
            "Es un protocolo de red para conexiones de alta velocidad.",
            "Es el manual de usuario del fabricante.",
            "Es el comando para borrar archivos temporales."
          ],
          correct: 1,
          example: "Explicación: S.M.A.R.T. monitorea internamente errores de lectura/escritura, temperatura y tiempo de giro. Si sus valores son rojos, el disco está a punto de morir irreparablemente."
        },
        {
          id: "q_hdd_4",
          problem: "Un usuario no encuentra cómo recuperar las fotos que borró por accidente de la papelera de reciclaje.",
          q: "¿Qué herramientas permiten recuperar archivos eliminados accidentalmente?",
          options: [
            "Photoshop y Paint.",
            "Microsoft Word y Excel.",
            "Recuva, EaseUS Data Recovery o Disk Drill.",
            "VLC y Windows Media Player.",
            "El administrador de tareas de Windows.",
            "Google Chrome e Internet Explorer."
          ],
          correct: 2,
          example: "Explicación: Cuando borras un archivo, el sistema solo lo marca como 'espacio disponible'. Estos programas escanean a bajo nivel el disco para rescatar los datos antes de que sean sobreescritos por archivos nuevos."
        }
      ]
    },
    {
      id: "ram",
      title: "Memoria RAM",
      icon: "🧠",
      questions: [
        {
          id: "q_ram_1",
          problem: "El cliente estaba escribiendo su tesis, se fue la luz, y al encender la PC el documento no estaba guardado.",
          q: "¿Por qué la RAM es considerada memoria volátil?",
          options: [
            "Porque es muy pequeña físicamente.",
            "Porque puede explotar si se calienta.",
            "Porque pierde absolutamente toda la información que contiene al cortarse la energía eléctrica.",
            "Porque guarda los datos para siempre en la nube.",
            "Porque su precio cambia mucho en el mercado.",
            "Porque es la encargada de dar video."
          ],
          correct: 2,
          example: "Explicación: La RAM necesita energía constante para retener los unos y ceros. Sin electricidad, se 'borra' instantáneamente. Por eso debes guardar en el disco duro (permanente) frecuentemente."
        },
        {
          id: "q_ram_2",
          problem: "Compraste una memoria RAM DDR4 nueva, pero no encaja en la placa base vieja que usaba DDR3.",
          q: "¿Qué significa DDR y por qué ocurre este problema?",
          options: [
            "Disco Duro Rápido; porque los cables son distintos.",
            "Double Data Rate; son generaciones tecnológicas físicamente incompatibles para evitar quemaduras por voltajes diferentes.",
            "Datos Directos Reales; es un error de Windows.",
            "Dispositivo de Red; no encaja por la antena WiFi.",
            "Download Data Rate; es la velocidad del internet.",
            "Doble Dimensión Real; las memorias son más grandes ahora."
          ],
          correct: 1,
          example: "Explicación: La muesca inferior (el hoyito en los contactos de la RAM) cambia de lugar en cada generación (DDR3, DDR4, DDR5) para evitar que por accidente conectes una memoria de diferente voltaje y quemes la placa."
        },
        {
          id: "q_ram_3",
          problem: "La computadora se reinicia sola y tira un error de Pantalla Azul (BSOD) constantemente, sospechas que es la memoria.",
          q: "¿Qué herramienta de Windows permite diagnosticar problemas de memoria?",
          options: [
            "El panel de control de sonido.",
            "Diagnóstico de memoria de Windows (mdsched.exe).",
            "La calculadora.",
            "El bloc de notas.",
            "El liberador de espacio en disco.",
            "El administrador de dispositivos Bluetooth."
          ],
          correct: 1,
          example: "Explicación: Al ejecutar mdsched.exe, Windows programará un reinicio. Antes de cargar el sistema operativo, hará pruebas de estrés de lectura y escritura a la RAM para encontrar chips dañados."
        },
        {
          id: "q_ram_4",
          problem: "Tienes una memoria RAM que da errores y quieres hacerle un mantenimiento básico a ver si se soluciona.",
          q: "¿Cómo limpiar correctamente los módulos de memoria RAM?",
          options: [
            "Lavándolos con agua y jabón.",
            "Pasando suavemente un borrador de goma blanco por los contactos dorados para quitar la oxidación.",
            "Raspando los contactos con una navaja de metal.",
            "Sumergiéndolos en aceite lubricante.",
            "Limpiando los chips negros con cera para autos.",
            "Metíendolos al microondas por 10 segundos."
          ],
          correct: 1,
          example: "Explicación: El borrador retira suavemente la capa de sulfato, suciedad o grasa (de los dedos) en los contactos dorados sin rayarlos. Luego usas una brocha para quitar los restos de goma."
        }
      ]
    },
    {
      id: "motherboard",
      title: "Tarjeta Madre y Video",
      icon: "🎛️",
      questions: [
        {
          id: "q_mob_1",
          problem: "Estás armando una PC pieza por pieza y debes colocar el procesador en su lugar correcto.",
          q: "¿Qué es el socket del procesador en la tarjeta madre?",
          options: [
            "El puerto USB donde se conecta el mouse.",
            "La ranura donde va la tarjeta de video.",
            "El zócalo o cama física específica donde se inserta el microprocesador.",
            "El cable de la fuente de poder.",
            "La batería redonda que guarda la hora.",
            "La luz LED que indica que hay internet."
          ],
          correct: 2,
          example: "Explicación: Existen diferentes sockets dependiendo de la marca y generación (ej: LGA 1700 para Intel, AM5 para AMD). Un procesador AM5 jamás entrará físicamente en una placa Intel."
        },
        {
          id: "q_mob_2",
          problem: "Al encender la computadora antigua, te das cuenta de que la fecha dice '01/01/2005' y se perdió la configuración de arranque.",
          q: "¿Qué ocurre si la batería CMOS está descargada?",
          options: [
            "La pantalla se vuelve a blanco y negro.",
            "El disco duro se formatea automáticamente.",
            "El BIOS pierde sus ajustes guardados (hora, fecha, orden de arranque) cada vez que se desconecta la PC.",
            "El teclado deja de escribir vocales.",
            "La fuente de poder explota.",
            "Se quema el procesador por sobrecalentamiento."
          ],
          correct: 2,
          example: "Explicación: La pequeña pila de reloj (CR2032) en la placa base proporciona un goteo de energía mínimo al chip CMOS para que mantenga la hora y los parámetros vivos mientras la PC está desenchufada."
        },
        {
          id: "q_vid_1",
          problem: "El cliente quiere jugar títulos AAA modernos en calidad Ultra y resolución 4K sin trabas.",
          q: "¿Qué función cumple la VRAM en una Tarjeta de Video Dedicada?",
          options: [
            "Es la memoria que guarda los archivos de Word.",
            "Es el ventilador de la tarjeta gráfica.",
            "Es la memoria de video que almacena texturas de alta resolución listas para ser dibujadas en pantalla.",
            "Es el cable HDMI que va al monitor.",
            "Es el controlador que permite conectar audífonos.",
            "Es la pasta térmica del procesador gráfico."
          ],
          correct: 2,
          example: "Explicación: Entre mayor sea la resolución (4K) y la calidad de las texturas en un juego, más pesadas son. Si la VRAM (ej. 8GB) se llena, el juego empezará a usar la RAM normal, causando severos tirones de rendimiento."
        }
      ]
    },
    {
      id: "fuente_cpu",
      title: "Fuente y Procesador",
      icon: "🔌",
      questions: [
        {
          id: "q_pow_1",
          problem: "Vas a comprar una fuente de alimentación y ves algunas muy baratas y otras caras que dicen '80 PLUS Bronze'.",
          q: "¿Qué es la certificación 80 PLUS?",
          options: [
            "Significa que pesa 80 libras.",
            "Garantiza que la fuente tiene 80 conectores diferentes.",
            "Un sello que asegura al menos un 80% de eficiencia energética, desperdiciando menos energía en forma de calor.",
            "Que la fuente durará exactamente 80 meses.",
            "Que solo funciona en países con clima a 80 grados Fahrenheit.",
            "Significa que cuesta 80 dólares."
          ],
          correct: 2,
          example: "Explicación: Una fuente sin certificación ('genérica') toma 500W de la pared para dar 300W a tu PC, perdiendo el resto en calor. Una 80 PLUS es eficiente, estable y protege contra picos de voltaje."
        },
        {
          id: "q_pow_2",
          problem: "La computadora no hace absolutamente nada al presionar el botón de encendido. Quieres verificar si la fuente está muerta o viva antes de comprar otra.",
          q: "¿Cómo verificar si la fuente está entregando energía usando la prueba del clip (Paperclip test)?",
          options: [
            "Metiendo el clip en el tomacorriente de la pared.",
            "Golpeando la fuente con el clip.",
            "Desconectando todo, y puenteando el pin verde con uno negro (tierra) en el conector de 24 pines.",
            "Abriendo la fuente y uniendo todos los cables con el clip.",
            "Metiendo el clip en el ventilador para que no gire.",
            "Calentando el clip y pegándolo al procesador."
          ],
          correct: 2,
          example: "Explicación: El pin verde manda la señal de encendido a la fuente. Al hacer puente con la tierra (negro), la fuente encenderá su ventilador si aún funciona y recibe energía. (Nota: siempre desconectada de la placa madre al hacer esto)."
        },
        {
          id: "q_cpu_1",
          problem: "El cliente nota que después de 10 minutos de jugar, la computadora se vuelve lentísima y luego se apaga repentinamente para protegerse.",
          q: "¿Qué sucede si la pasta térmica del microprocesador está seca o mal aplicada?",
          options: [
            "El procesador trabajará más rápido por el calor.",
            "No sucede nada, es solo un adorno.",
            "El calor no se transfiere al disipador, provocando Thermal Throttling (baja drástica de velocidad) o apagado térmico.",
            "La computadora se llena de virus de calor.",
            "La pantalla muestra los colores invertidos.",
            "Los ventiladores dejan de girar completamente."
          ],
          correct: 2,
          example: "Explicación: El metal del procesador y el metal del disipador tienen imperfecciones microscópicas. La pasta térmica rellena los huecos de aire (que es mal conductor) para transferir el calor eficientemente."
        }
      ]
    }
  ]
};
