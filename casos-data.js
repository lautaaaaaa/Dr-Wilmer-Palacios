/* ════════════════════════════════════════════════════════════════════
   Dr. Wilmer Palacios. Galería de casos.

   Este es el ÚNICO archivo que hay que tocar para agregar casos nuevos.
   Copiar el último bloque, cambiar los datos y listo: la galería, los
   filtros y el contador se actualizan solos.

   Campos:
     id        · identificador corto, sirve para el ancla de la URL.
     titulo    · una línea. Sale del texto del Dr., no se inventa.
     fotos     · nombres de archivo dentro de assets/casos/, EN ORDEN.
                 Cada foto ya trae el antes (izq.) y el después (der.).
     tipo      · 'primaria' | 'secundaria' | null   (null = no lo dice)
     abordaje  · 'abierto'  | 'cerrado'    | null
     injerto   · 'costal'   | 'septal'     | 'sin-injerto' | null
     postop    · SOLO el tiempo entre el antes y el después, en meses o años,
                 ej. '7 meses post op'. Si el Dr. no lo dice va null y no
                 sale etiqueta. Nunca una fecha suelta ('2024').
     desc      · descripción del Dr., tal cual la publicó (sin hashtags,
                 y traducida al español si la escribió en inglés).
                 Los saltos de línea se respetan como párrafos.

   No hace falta medir las fotos: la galería las muestra dentro de una
   caja 4:3 sin recortarlas, sea cual sea su proporción.

   IMPORTANTE: si un dato no está en la descripción del Dr., va null.
   No se completa "a ojo": el filtro simplemente no muestra ese caso.
   ════════════════════════════════════════════════════════════════════ */

window.CASOS = [
  {
    id: 'caso-01',
    titulo: 'Rinoplastia primaria',
    fotos: ['Caso01a.jpg', 'Caso01b.jpg', 'Caso01c.jpg', 'Caso01d.jpg', 'Caso01e.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '2 meses post op',
    desc: 'Rinoplastia primaria, fotos pre y postoperatoria, 2 meses post operada. Es muy pronto para ver resultados estéticos definitivos. En este caso ha habido un proceso desinflamatorio importante que me motivó a publicarlo.\nEn su foto de frente vemos una pirámide nasal con una punta bulbosa, la cual estructuralmente se afinó, definiéndola y cambiando así la forma de la base nasal. También vemos asimetría en sus alas nasales, las cuales se corrigen mejorándolas en un porcentaje. En su foto de perfil presenta un dorso alto (giba); al realizar la gibectomía o trabajo del dorso, la piel que lo cubre tiende a perder tensión y se relaja, lo que se refleja con el tiempo en el cierre de la apertura ocular a expensas del párpado inferior, dando una apariencia natural.\nAl sonreír, la paciente expone las encías superiores (sonrisa gingival). Es importante diagnosticarla e informarle a la paciente que puede ser tratada quirúrgicamente por razones funcionales y estéticas; en este caso se le realizó el descenso del labio superior, dando como resultado una sonrisa dental (no en todos los casos se consiguen estos resultados). Este procedimiento, junto a las modificaciones estructurales de la nariz, nos permite conseguir naturalidad y belleza en los resultados.\nLa rinoplastia estructural que hoy día practicamos tiene como objetivos: optimizar la función nasal (respirar bien), crear una apariencia natural acorde a los deseos del paciente, y que los resultados conseguidos perduren en el tiempo.'
  },
  {
    id: 'caso-02',
    titulo: 'Rinoplastia secundaria con injerto costal',
    fotos: ['Caso02a.jpg', 'Caso02b.jpg', 'Caso02c.jpg', 'Caso02d.jpg'],
    tipo: 'secundaria', abordaje: 'abierto', injerto: 'costal',
    postop: '7 meses post op',
    desc: 'Rinoplastia secundaria. Abordaje abierto. Toma de injerto costal. 7 meses post operada.\nEn este caso se buscó crear una apariencia natural acorde a los deseos de la paciente, así como también optimizando su función nasal. En la foto de frente y perfil vemos como resultado la continuidad simétrica de las líneas estéticas ceja-dorso-punta, con rotación caudal de su punta, creando un dorso continuo, reduciendo el ángulo nasolabial y a la vez evitando la exposición exagerada de las narinas. Se buscó la simetría entre los cartílagos lobulares con una punta nasal más definida, triangularizando así su base nasal y consiguiendo mejorar la simetría de sus narinas.\nEl objetivo más importante en toda rinoplastia es proveerle resultados satisfactorios y definitivos a largo plazo a la paciente, así que tendremos que esperar con paciencia un mínimo de 2 años para garantizar sus resultados; a veces hasta por 3 y 4 años seguimos viendo cambios.'
  },
  {
    id: 'caso-03',
    titulo: 'Rinoseptoplastia primaria',
    fotos: ['Caso03a.jpg', 'Caso03b.jpg', 'Caso03c.jpg', 'Caso03d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Rinoseptoplastia primaria. Los cambios quirúrgicos que se hicieron en este caso buscaron crear una nariz que armonizara con el rostro, dándole una apariencia natural, aunque los cambios fueron tan sutiles que parece que no hubiese sido operada.'
  },
  {
    id: 'caso-04',
    titulo: 'Rinoseptoplastia',
    fotos: ['Caso04a.jpg', 'Caso04b.jpg', 'Caso04c.jpg', 'Caso04d.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: '1 año post op',
    desc: 'Proveer resultados satisfactorios a largo plazo es uno de los objetivos principales al realizar una rinoseptoplastia, porque la cicatrización de la nariz es muy lenta.\nEsta paciente está en su primer año postoperatorio. Todavía esperamos al segundo año para ver que se complete gran parte de su cicatrización y tomarle nuevas fotos, aunque por 5 o más años podemos seguir viendo cambios fotográficos de la nariz.'
  },
  {
    id: 'caso-05',
    titulo: 'Rinoseptoplastia',
    fotos: ['Caso05a.jpg', 'Caso05b.jpg', 'Caso05c.jpg', 'Caso05d.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: '9 meses post op',
    desc: 'Fotos preoperatoria y a los 9 meses postoperatorio, con buena evolución en su cicatrización y definición.\nEl objetivo en toda rinoseptoplastia es proveerle al paciente resultados satisfactorios a largo plazo, y eso solo lo dará el tiempo (entre 2 y 3 años). De ahí la importancia del seguimiento fotográfico. 2023.'
  },
  {
    id: 'caso-06',
    titulo: 'Rinoseptoplastia',
    fotos: ['Caso06a.jpg', 'Caso06b.jpg', 'Caso06c.jpg', 'Caso06d.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: null,
    desc: 'Los objetivos principales de una rinoseptoplastia son:\n1 · Optimizar la función nasal.\n2 · Crear una apariencia natural acorde a los deseos del paciente y a lo que uno sugiera que ayude en su armonía facial.\n3 · Proveer resultados satisfactorios a largo plazo, ya que la nariz cicatriza muy lentamente. Para ello, el seguimiento fotográfico por más de 3 años es muy importante.'
  },
  {
    id: 'caso-07',
    titulo: 'Rinoplastia primaria estructural',
    fotos: ['Caso07a.jpg', 'Caso07b.jpg', 'Caso07c.jpg', 'Caso07d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '3 años post op',
    desc: 'Rinoplastia primaria estructural. Antes y después, 3 años postoperatorio.'
  },
  {
    id: 'caso-08',
    titulo: 'Rinoseptoplastia primaria por abordaje externo',
    fotos: ['Caso08a.jpg', 'Caso08b.jpg', 'Caso08c.jpg', 'Caso08d.jpg'],
    tipo: 'primaria', abordaje: 'abierto', injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia primaria por abordaje externo, 2 años post op.\nLlevar un registro fotográfico de nuestros pacientes antes de la cirugía y después, en las diferentes proyecciones (frente, perfil, 3/4 o perfil selfie y base), es importante para ver la evolución de nuestro trabajo por mínimo 2 años. Así podremos saber nuestros verdaderos resultados y poder corregir detalles de ser necesario, lo que nos permite proveerle resultados satisfactorios a largo plazo.\nVer resultados inmediatos después de la cirugía nos dice un porcentaje de cómo quedó la cirugía, pero el verdadero resultado lo dará el tiempo.'
  },
  {
    id: 'caso-09',
    titulo: 'Rinoseptoplastia estructural ultrasónica',
    fotos: ['Caso09a.jpg', 'Caso09b.jpg', 'Caso09c.jpg', 'Caso09d.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: null,
    desc: 'Rinoseptoplastia estructural ultrasónica: resultados naturales y armónicos.'
  },
  {
    id: 'caso-10',
    titulo: 'Rinoseptoplastia primaria ultrasónica',
    fotos: ['Caso10a.jpg', 'Caso10b.jpg', 'Caso10c.jpg', 'Caso10d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Rinoseptoplastia primaria ultrasónica. Servicio de Otorrinolaringología, Centro Médico Docente La Trinidad, Caracas, 2024.'
  },
  {
    id: 'caso-11',
    titulo: 'Rinoseptoplastia secundaria',
    fotos: ['Caso11a.jpg', 'Caso11b.jpg', 'Caso11c.jpg', 'Caso11d.jpg'],
    tipo: 'secundaria', abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia secundaria, 2 años post op.\nBuscar resultados naturales en narices ya operadas, donde las estructuras ya fueron modificadas, es el objetivo que deseamos conseguir, y que se mantengan en el tiempo hasta que termine la cicatrización.'
  },
  {
    id: 'caso-12',
    titulo: 'Rinoseptoplastia primaria',
    fotos: ['Caso12a.jpg', 'Caso12b.jpg', 'Caso12c.jpg', 'Caso12d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia primaria, 2 años post op.\nLos cambios que vemos desde las diferentes proyecciones: empezando desde la base nasal, donde buscamos esa triangularidad de la punta nasal cuando la nariz es de forma bulbosa (siempre que el grosor de la piel lo permita); un perfil recto donde la punta le gane al dorso en altura, dándole naturalidad; una foto de tres cuartos (perfil social) donde la línea ceja, dorso y punta presenta una continuidad suave y delicada; y en la proyección de frente vemos cómo se afinó la punta.\nLo que se busca al realizar este tipo de cirugía es proveer resultados satisfactorios a largo plazo en las diferentes proyecciones fotográficas. La espera de dos años como mínimo es importante para tomar dichas fotos y ver resultados definitivos.'
  },
  {
    id: 'caso-13',
    titulo: 'Rinoseptoplastia primaria con técnica Let Down',
    fotos: ['Caso13a.jpg', 'Caso13b.jpg', 'Caso13c.jpg', 'Caso13d.jpg'],
    tipo: 'primaria', abordaje: 'cerrado', injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia primaria, 2 años post op. Se realizó un abordaje cerrado y se practicó la técnica de Let Down, con el fin de hacer un descenso del dorso nasal dejando un dorso recto normal masculino, ampliando las fosas nasales en sentido lateral, permitiendo la corrección del septum nasal y la apertura de las válvulas nasales internas. La piel de los párpados inferiores regresa relajadamente, permitiendo el cierre del párpado inferior: como pueden apreciar, los ojos ya tienen un aspecto más normal.\nEstos son los casos donde lo funcional es estético. Aunque al paciente solo le interesaba una buena respiración nasal, el cambio estético debía realizarse para dicho fin. La respiración es nasal, no bucal.\nCon el tiempo el paciente puede experimentar una mejora en el avance del mentón, al volver a tener una deglución típica o normal. Por eso sugiero, antes de hacerle una mentoplastia de avance, dejar unos dos años de observación, y más aún si son personas jóvenes.'
  },
  {
    id: 'caso-14',
    titulo: 'Rinoseptoplastia primaria en nariz torcida',
    fotos: ['Caso14a.jpg', 'Caso14b.jpg', 'Caso14c.jpg', 'Caso14d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia primaria. La nariz torcida es el gran reto para cualquier cirujano de nariz: lograr, con las diferentes técnicas quirúrgicas, alinear la pirámide nasal y que esos resultados perduren en el tiempo. 2 años post op.'
  },
  {
    id: 'caso-15',
    titulo: 'Rinoseptoplastia primaria',
    fotos: ['Caso15a.jpg', 'Caso15b.jpg', 'Caso15c.jpg', 'Caso15d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia primaria, 2 años post op, creando un resultado satisfactorio a largo plazo.'
  },
  {
    id: 'caso-16',
    titulo: 'Rinoseptoplastia',
    fotos: ['Caso16a.jpg', 'Caso16b.jpg', 'Caso16c.jpg', 'Caso16d.jpg', 'Caso16e.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: null,
    desc: 'Yo siempre busco, al realizar una rinoseptoplastia, tres objetivos:\n1 · Optimizar la función nasal.\n2 · Buscar resultados estéticos acorde a los deseos del paciente y a lo que el cirujano sugiera.\n3 · Proveer resultados satisfactorios a largo plazo (mínimo a 2 años).'
  },
  {
    id: 'caso-17',
    titulo: 'Rinoseptoplastia primaria y mentoplastia',
    fotos: ['Caso17a.jpg', 'Caso17b.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Rinoseptoplastia primaria y mentoplastia, buscando armonía en los tercios faciales. Trabajo en equipo.'
  },
  {
    id: 'caso-18',
    titulo: 'Rinoseptoplastia secundaria',
    fotos: ['Caso18a.jpg', 'Caso18b.jpg', 'Caso18c.jpg', 'Caso18d.jpg'],
    tipo: 'secundaria', abordaje: null, injerto: null,
    postop: '4 años post op',
    desc: 'Rinoseptoplastia secundaria, 4 años post op, buscando naturalidad en el resultado a largo plazo.'
  },
  {
    id: 'caso-19',
    titulo: 'Rinoseptoplastia con descenso de la punta nasal',
    fotos: ['Caso19a.jpg', 'Caso19b.jpg', 'Caso19c.jpg', 'Caso19d.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: '3 años post op',
    desc: 'Rinoseptoplastia, 3 años post op. Existen varias técnicas para disminuir la proyección de la punta nasal. En este caso en particular descendí las cruras mediales y las suturé a la espina nasal del maxilar, dándole una forma natural a la base.'
  },
  /* ── CASO 20 · FALTA EL TEXTO DEL DR. ──────────────────────────────────
     El Dr. mandó estas fotos por correo el 01/12/2026, sin descripción.
     Es una cirugía primaria (lo dijo Lauti al pasar las fotos); el resto
     de los campos van en null porque no los sabemos.

     Las fotos conservan la letra con la que él las nombró; el orden del
     array las acomoda como en el resto de la galería: frente, tres
     cuartos, perfil, perfil sonriendo y base.

     NO PUBLICAR hasta reemplazar el desc por el texto que mande el Dr.  */
  {
    id: 'caso-20',
    titulo: 'Rinoseptoplastia estructural ultrasónica',
    fotos: ['Caso20a.jpg', 'Caso20c.jpg', 'Caso20d.jpg', 'Caso20e.jpg', 'Caso20b.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Rinoseptoplastia estructural ultrasónica: resultados naturales y armónicos.'
  },
  /* ── CASO 21 ───────────────────────────────────────────────────────────
     Fotos que mandó el Dr. por correo el 07/12/2026 (él las nombró A1..A4;
     acá van en el orden del resto de la galería: frente, tres cuartos,
     perfil y base). El texto lo mandó por WhatsApp el 07/12/2026 a las
     23:30 y va tal cual, sin los emojis con los que encabezó el mensaje.

     La mentoplastia la hizo el cirujano maxilofacial, no el Dr. Palacios:
     eso queda explícito en el texto y no se toca.                       */
  {
    id: 'caso-21',
    titulo: 'Rinoseptoplastia estructural · armonía facial',
    fotos: ['Caso21a.jpg', 'Caso21b.jpg', 'Caso21c.jpg', 'Caso21d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Paciente con secuelas de respiración bucal, piel gruesa y retrognatia, con inconformidad por el desequilibrio entre los tercios faciales.\nPara lograr un resultado natural, funcional y estable en el tiempo, se combinó una rinoseptoplastia estructural —fundamental en pieles gruesas y vía aérea nasal— con una mentoplastia realizada junto al cirujano maxilofacial Dr. Paul Maurette, equilibrando el perfil y el tercio inferior del rostro.\nA los 2 años de evolución, se aprecia mayor armonía facial y un contorno más equilibrado una vez completado el asentamiento de los tejidos.\nLos resultados pueden variar según cada paciente.'
  },
  /* ── CASO 22 EN ADELANTE ───────────────────────────────────────────────
     De Instagram. Los que el Dr. publicó en inglés están traducidos.    */
  {
    id: 'caso-22',
    titulo: 'Rinoseptoplastia secundaria por abordaje externo',
    fotos: ['Caso22a.jpg', 'Caso22b.jpg', 'Caso22c.jpg', 'Caso22d.jpg', 'Caso22e.jpg', 'Caso22f.jpg'],
    tipo: 'secundaria', abordaje: 'abierto', injerto: null,
    postop: '2 meses post op',
    desc: 'Rinoseptoplastia secundaria, 2 meses post op.\nTrabajo de la punta nasal por abordaje externo: proyección, rotación cefálica, refinamiento de la punta y relación ala-columela 1:1. Esperamos que la recuperación y la cicatrización hagan el resto, hasta obtener una definición más permanente a los dos años.'
  },
  {
    id: 'caso-23',
    titulo: 'Nariz torcida',
    fotos: ['Caso23a.jpg', 'Caso23b.jpg', 'Caso23c.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'La nariz torcida, 2 años post op. Uno de los mayores desafíos del cirujano es alinear la pirámide nasal.'
  },
  {
    id: 'caso-24',
    titulo: 'Rinoseptoplastia',
    fotos: ['Caso24a.jpg', 'Caso24b.jpg', 'Caso24c.jpg', 'Caso24d.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: '3 años post op',
    desc: 'Rinoseptoplastia, 3 años post op.\nHay rostros, como en este caso, donde los tercios faciales están armónicos pero la nariz tiene pequeños detalles, como una punta poco definida, que al definirla y rotarla ligeramente nos da un aspecto de naturalidad en los resultados.'
  },
  {
    id: 'caso-25',
    titulo: 'Rinoseptoplastia',
    fotos: ['Caso25a.jpg', 'Caso25b.jpg', 'Caso25c.jpg', 'Caso25d.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia, 2 años post op.\n1 · Optimizar la función nasal.\n2 · Crear una apariencia estética natural.\n3 · Proveer resultados satisfactorios a largo plazo.\nSon los principales objetivos en mi mente para realizar una cirugía nasal y obtener buenos resultados.'
  },
  {
    id: 'caso-26',
    titulo: 'Rinoseptoplastia secundaria por abordaje externo',
    fotos: ['Caso26a.jpg', 'Caso26b.jpg', 'Caso26c.jpg', 'Caso26d.jpg', 'Caso26e.jpg'],
    tipo: 'secundaria', abordaje: 'abierto', injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia secundaria por abordaje externo, 2 años post op.\nPodemos apreciar en este caso cómo, trabajando detalladamente el dorso, buscando la continuidad de esa línea imaginaria ceja, dorso, punta, y definiendo la punta nasal, logramos armonía y belleza, subiendo así su autoestima.'
  },
  {
    id: 'caso-27',
    titulo: 'Rinoseptoplastia secundaria con retiro de implante',
    fotos: ['Caso27a.jpg', 'Caso27b.jpg', 'Caso27c.jpg', 'Caso27d.jpg', 'Caso27e.jpg', 'Caso27f.jpg'],
    tipo: 'secundaria', abordaje: null, injerto: null,
    postop: '3 años post op',
    desc: 'Rinoseptoplastia secundaria, 3 años post op.\nSe trabajó una punta nasal de piel gruesa, buscando definición en las diferentes proyecciones. En su cirugía anterior, las estructuras anatómicas habían sido modificadas y alteradas por la mala colocación de un implante, que fue retirado. Aun así, se logró naturalidad en los resultados.'
  },
  {
    id: 'caso-28',
    titulo: 'Rinoseptoplastia primaria',
    fotos: ['Caso28a.jpg', 'Caso28b.jpg', 'Caso28c.jpg', 'Caso28d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '3 años post op',
    desc: 'Rinoseptoplastia primaria, 3 años post op.'
  },
  {
    id: 'caso-29',
    titulo: 'Rinoseptoplastia secundaria',
    fotos: ['Caso29a.jpg', 'Caso29b.jpg', 'Caso29c.jpg', 'Caso29d.jpg'],
    tipo: 'secundaria', abordaje: null, injerto: null,
    postop: '1 año y medio post op',
    desc: 'En una rinoseptoplastia secundaria, el trabajo es desarmar un tejido ya cicatrizado, donde las estructuras anatómicas ya han sido resecadas y modificadas, para luego reconstruir con injertos y armar, poniendo las estructuras en su posición natural, con una consecuente mejoría de la misma, siempre incluyendo la parte funcional. 1 año y medio post op.\n“Es mejor cirujano el que previene que el que sabe corregir”.'
  },
  {
    id: 'caso-30',
    titulo: 'Rinoseptoplastia',
    fotos: ['Caso30a.jpg', 'Caso30b.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia, 2 años post op. Fotos de perfil y de tres cuartos (perfil social).'
  },
  {
    id: 'caso-31',
    titulo: 'Rinoseptoplastia secundaria',
    fotos: ['Caso31a.jpg', 'Caso31b.jpg', 'Caso31c.jpg', 'Caso31d.jpg'],
    tipo: 'secundaria', abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia secundaria, 2 años post op.\nComo siempre decía mi maestro: “Es mejor cirujano el que previene que el que sabe corregir”. Dr. Fausto López Infantes, de México, a quien le debo gran parte de mi aprendizaje en el área de la rinología y de la vida.'
  },
  {
    id: 'caso-32',
    titulo: 'Rinoseptoplastia primaria en pirámide nasal desviada',
    fotos: ['Caso32a.jpg', 'Caso32b.jpg', 'Caso32c.jpg', 'Caso32d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '4 años post op',
    desc: 'Rinoseptoplastia primaria, 4 años post op.\nProveer resultados satisfactorios a largo plazo es uno de los objetivos principales de esta cirugía, buscando que en las cuatro proyecciones fotográficas principales veamos esos cambios.\nEn las desviaciones acentuadas de la pirámide nasal, como en este caso, buscamos alinearla al centro para armonizar el rostro. Pero hay que tomar en cuenta en el preoperatorio que pueden existir asimetrías faciales, sobre todo del tercio inferior de la cara (mordidas cruzadas, desviación de la línea media, etc.), que no nos permitirán visualizar un rostro simétrico, y que la corrección de la pirámide nasal no será de un 100%. Al paciente se le deben informar con claridad estos detalles, por sus expectativas.'
  },
  {
    id: 'caso-33',
    titulo: 'Rinoseptoplastia primaria',
    fotos: ['Caso33a.jpg', 'Caso33b.jpg', 'Caso33c.jpg', 'Caso33d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '1 año post op',
    desc: 'Rinoseptoplastia primaria, 1 año post op.\nPodemos ver en este caso clínico cómo, en el desarrollo facial, el dorso nasal subió para formar la giba, lo que hace que la piel del párpado inferior también descienda y abra más los ojos, haciendo que se vean más sobresaltados. Al realizar la gibectomía o un descenso del dorso, esa piel vuelve a su posición natural, permitiendo que los ojos luzcan con una forma más natural. Junto a las modificaciones nasales, podemos conseguir naturalidad y belleza en los resultados.\nLa cirugía nasal, tanto funcional como estética, en mi concepto tiene como objetivos: respirar, armonizar y belleza (BHB).'
  },
  {
    id: 'caso-34',
    titulo: 'Rinoseptoplastia primaria',
    fotos: ['Caso34a.jpg', 'Caso34b.jpg', 'Caso34c.jpg', 'Caso34d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia primaria, 2 años post op.\nPodemos observar, en la foto de frente, la continuidad bilateral de la línea imaginaria ceja, dorso, punta nasal, igual que en su perfil social 3/4; y un perfil recto donde la punta le gana en altura al dorso de forma natural, triangularizando así la base nasal.\nSe trata siempre de buscar naturalidad en los resultados a largo plazo, permitiendo que la cicatrización sea tu aliada y no tu enemiga.'
  },
  {
    id: 'caso-35',
    titulo: 'Rinoseptoplastia primaria',
    fotos: ['Caso35a.jpg', 'Caso35b.jpg', 'Caso35c.jpg', 'Caso35d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '1 año post op',
    desc: 'Rinoseptoplastia primaria, 1 año post op.'
  },
  {
    id: 'caso-36',
    titulo: 'Rinoseptoplastia primaria con aumento del radix',
    fotos: ['Caso36a.jpg', 'Caso36b.jpg', 'Caso36c.jpg', 'Caso36d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia primaria, 2 años post op. Se aumentó el radix, buscando equilibrio entre el tercio superior y el medio.'
  },
  {
    id: 'caso-37',
    titulo: 'Rinoplastia primaria con relleno del radix',
    fotos: ['Caso37a.jpg', 'Caso37b.jpg', 'Caso37c.jpg', 'Caso37d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: 'septal',
    postop: '2 años post op',
    desc: 'Rinoplastia primaria, 2 años post op.\nBuscamos la armonía facial equilibrando los tercios del rostro, como en este caso, al rellenar con cartílago septal triturado la región del radix (el límite entre la frente y la nariz). Antes de la cirugía analizamos, diagnosticamos y diseñamos un plan quirúrgico a partir de la construcción fotográfica. Muchas veces, al rellenar el radix, tendemos a eliminar la giba en ese espacio y así logramos belleza, que desde mi punto de vista se obtiene armonizando el rostro y equilibrando los tercios faciales.\nPor eso, mi objetivo principal al realizar una rinoplastia es optimizar la función nasal y crear una nariz de apariencia natural, de acuerdo con los deseos del paciente y con mis sugerencias. Además, si para lograr esa armonía hiciera falta una mentoplastia que equilibre el tercio inferior, también forma parte del diagnóstico.\nComo la nariz necesita mucho tiempo para cicatrizar bien y mostrar resultados definitivos, los resultados a largo plazo se documentan mejor con un seguimiento fotográfico de al menos dos años, que nos permite observar la evolución de nuestro trabajo.'
  },
  {
    id: 'caso-38',
    titulo: 'Rinoplastia primaria en nariz mestiza',
    fotos: ['Caso38a.jpg', 'Caso38b.jpg', 'Caso38c.jpg', 'Caso38d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '1 año post op',
    desc: 'Rinoplastia primaria, nariz mestiza, 1 año post op. Todavía falta más cicatrización, lo que nos impide ver resultados definitivos, como que se defina más la punta nasal.'
  },
  {
    id: 'caso-39',
    titulo: 'Rinoseptoplastia primaria',
    fotos: ['Caso39a.jpg', 'Caso39b.jpg', 'Caso39c.jpg', 'Caso39d.jpg'],
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: '3 años post op',
    desc: 'Rinoseptoplastia primaria, 3 años post op.'
  },
  {
    id: 'caso-40',
    titulo: 'Rinoplastia primaria de punta bulbosa',
    fotos: ['Caso40a.jpg', 'Caso40b.jpg', 'Caso40c.jpg'],
    tipo: 'primaria', abordaje: 'abierto', injerto: null,
    postop: '2 años post op',
    desc: 'Rinoplastia primaria, punta bulbosa, abordaje externo, 2 años post op.'
  },
  {
    id: 'caso-41',
    titulo: 'Rinoseptoplastia secundaria por colapso valvular',
    fotos: ['Caso41a.jpg', 'Caso41b.jpg', 'Caso41c.jpg'],
    tipo: 'secundaria', abordaje: null, injerto: null,
    postop: '2 años post op',
    desc: 'Rinoseptoplastia secundaria, 2 años post op. Presentaba pinzamientos alares con colapsos valvulares.'
  },
  {
    id: 'caso-42',
    titulo: 'Rinoplastia',
    fotos: ['Caso42a.jpg', 'Caso42b.jpg', 'Caso42c.jpg', 'Caso42d.jpg'],
    tipo: null, abordaje: null, injerto: null,
    postop: '3 años post op',
    desc: 'Antes y después, 3 años post op.'
  },
  {
    id: 'caso-43',
    titulo: 'Rinoseptoplastia secundaria con camuflaje del dorso nasal',
    fotos: ['Caso43a.jpg', 'Caso43b.jpg', 'Caso43c.jpg'],
    tipo: 'secundaria', abordaje: null, injerto: null,
    postop: '4 años post op',
    desc: 'Rinoseptoplastia secundaria, 4 años post op. Se colocó un camuflaje de Permacol de 1 mm de espesor en el dorso nasal para regularizarlo.'
  },
  {
    id: 'caso-44',
    titulo: 'Rinoplastia secundaria por colapso valvular bilateral',
    fotos: ['Caso44a.jpg', 'Caso44b.jpg', 'Caso44c.jpg'],
    tipo: 'secundaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Rinoplastia secundaria. Presentaba colapsos valvulares bilaterales por retracción cicatrizal.'
  },
  {
    id: 'caso-45',
    titulo: 'Rinoplastia primaria por abordaje cerrado y mentoplastia',
    fotos: ['Caso45a.jpg', 'Caso45b.jpg', 'Caso45c.jpg', 'Caso45d.jpg'],
    tipo: 'primaria', abordaje: 'cerrado', injerto: null,
    postop: '1 año post op',
    desc: 'Rinoplastia primaria por abordaje cerrado y mentoplastia, equilibrando los tercios faciales. 1 año post op.'
  },
  // ─── VIDEOS ───
  // video: archivo en assets/casos (CasoNN.mp4). Al lado van CasoNN-ficha.jpg (portada
  // 4:3 de la tarjeta) y CasoNN-video.jpg (portada del video entero).
  // medidas: ancho y alto del video. encuadre: x, y, ancho y alto del pedazo que se ve
  // en la tarjeta, en píxeles del video. En "Ver caso completo" se ve sin recortar.
  {
    id: 'caso-46',
    titulo: 'Rinoseptoplastia primaria',
    video: 'Caso46.mp4', medidas: [720, 1280], encuadre: [90, 436, 540, 405], duracion: '0:44',
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Rinoseptoplastia primaria, preoperatorio y postoperatorio. Agosto de 2025.'
  },
  {
    id: 'caso-47',
    titulo: 'Rinoseptoplastia primaria estructural ultrasónica',
    video: 'Caso47.mp4', medidas: [720, 1280], encuadre: [0, 320, 720, 540], duracion: '0:24',
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Rinoseptoplastia primaria estructural ultrasónica en paciente masculino.\nMis principales objetivos al realizar una cirugía nasal son optimizar la función nasal, crear una apariencia estética natural y proveer resultados satisfactorios a largo plazo, ya que la cicatrización definitiva de la nariz es muy lenta.\nCirugía realizada en compañía del Dr. Jesús Franco. Junio de 2026.'
  },
  {
    id: 'caso-48',
    titulo: 'Rinoplastia primaria de preservación',
    video: 'Caso48.mp4', medidas: [720, 1280], encuadre: [90, 436, 540, 405], duracion: '0:38',
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Resultados que preservan la identidad.\nEn esta rinoplastia primaria de preservación logramos reestructurar y refinar el dorso y la punta nasal, manteniendo intactos los ligamentos y la anatomía natural de la paciente. El resultado es un perfil armónico, funcional y en perfecto equilibrio con sus facciones.\nCirugía realizada en compañía del Dr. Jesús Franco. Junio de 2026.'
  },
  {
    id: 'caso-49',
    titulo: 'Rinoseptoplastia primaria híbrida',
    video: 'Caso49.mp4', medidas: [720, 1280], encuadre: [90, 436, 540, 405], duracion: '0:38',
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Rinoseptoplastia primaria en paciente femenina. Se realizó dorso de preservación y punta estructural, buscando función, armonía y belleza en los resultados.\nCirugía realizada en conjunto con el Dr. Jesús Franco. Agosto de 2026.'
  },
  {
    id: 'caso-50',
    titulo: 'Rinoseptoplastia primaria híbrida',
    video: 'Caso50.mp4', medidas: [720, 1280], encuadre: [90, 436, 540, 405], duracion: '0:44',
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Conservar la naturalidad sin perder precisión. Les comparto el antes y después de esta rinoseptoplastia híbrida, un procedimiento en el que combinamos lo mejor de dos mundos.\nPreservación de dorso: mantenemos la estructura anatómica natural del puente nasal para lograr perfilados suaves, armónicos, y evitar la apariencia de nariz operada.\nPunta estructurada: trabajamos con un soporte firme y definitivo que garantiza definición, simetría y estabilidad con el paso del tiempo.\nEl objetivo principal de la técnica híbrida no es solo transformar el perfil, sino asegurar una función respiratoria óptima manteniendo intacta la identidad facial.\nCirugía realizada con el Dr. Jesús Franco. Agosto de 2026.'
  },
  {
    id: 'caso-51',
    titulo: 'Rinoseptoplastia primaria híbrida con injerto costal',
    video: 'Caso51.mp4', medidas: [720, 1280], encuadre: [90, 436, 540, 405], duracion: '0:33',
    tipo: 'primaria', abordaje: null, injerto: 'costal',
    postop: null,
    desc: 'Paciente masculino que presentaba una rinoseptodesviación severa a la izquierda, que afectaba seriamente su respiración, su armonía facial y, así, su calidad de vida.\nPara corregir una estructura con tanta tensión y devolver la función respiratoria, el Dr. Jesús Franco y mi persona realizamos una rinoseptoplastia híbrida utilizando injerto de cartílago costal. Logramos centrar el eje nasal, reconstruir el tabique de forma estable y devolver una vía aérea completamente funcional, dándole un perfil armónico.\nLa cirugía estética y funcional nasal no busca transformar rostros, sino devolver la armonía y la salud respiratoria. Agosto de 2026.'
  },
  {
    id: 'caso-52',
    titulo: 'Rinoseptoplastia primaria híbrida con injerto costal',
    video: 'Caso52.mp4', medidas: [720, 1280], encuadre: [90, 436, 540, 405], duracion: '0:40',
    tipo: 'primaria', abordaje: null, injerto: 'costal',
    postop: null,
    desc: 'El Dr. Jesús Franco y mi persona les presentamos el caso de un paciente masculino que operamos juntos. Llegó con una septodesviación obstructiva severa que le impedía respirar con normalidad. Al evaluarlo, nos encontramos con un reto adicional: contaba con muy poco cartílago septal disponible para la reconstrucción.\nPara resolver tanto el problema funcional como la parte estética, recurrimos al injerto de cartílago costal. Este recurso nos brindó el soporte estructural necesario para corregir la vía aérea y, al mismo tiempo, modelar un dorso recto, firme y varonil.\nEl resultado: una función respiratoria plenamente restablecida y una estética armónica, natural y respetuosa con sus rasgos masculinos.'
  },
  {
    id: 'caso-53',
    titulo: 'Rinoplastia con preservación de dorso y punta estructural',
    video: 'Caso53.mp4', medidas: [960, 720], encuadre: [0, 0, 960, 720], duracion: '0:12',
    tipo: null, abordaje: null, injerto: null,
    postop: null,
    desc: 'Preservación, estructura y armonía: el arte de la rinoplastia moderna. Les comparto este cambio inmediato en quirófano, donde implementamos técnicas de preservación de dorso y cirugía estructural de la punta nasal.\nAlineación de la pirámide nasal: conseguimos rectificar el eje nasal para lograr un dorso simétrico, continuo y armónico desde la vista lateral.\nPreservación del dorso: mantenemos las estructuras anatómicas naturales del dorso, logrando una transición suave y reduciendo el traumatismo quirúrgico.\nManejo estructural de la punta: se redefinieron los cartílagos para darle mejor soporte, definición y rotación, proyectando una punta limpia y proporcionada en la vista de perfil.\nEl resultado habla por sí solo: un dorso rectificado y una punta refinada que encaja de forma natural con el resto del rostro.\nCirugía realizada en compañía del Dr. Jesús Franco. Agosto de 2026.'
  },
  {
    id: 'caso-54',
    titulo: 'Rinoplastia primaria con preservación dorsal y punta estructural',
    video: 'Caso54.mp4', medidas: [1276, 718], encuadre: [160, 0, 957, 718], duracion: '0:43',
    tipo: 'primaria', abordaje: null, injerto: null,
    postop: null,
    desc: 'Hoy les comparto un caso de rinoplastia primaria donde el protagonista es el respeto por lo natural. Partimos de una premisa fundamental: respetar la anatomía original y construir estabilidad a largo plazo.\nOptamos por una preservación dorsal combinada con un abordaje de punta estructural, lo que nos permitió conservar la continuidad de las líneas estéticas dorsales sin sacrificar el soporte valvular ni la función respiratoria. Al trabajar la punta con criterio estructural, logramos una proyección natural y una rotación caudal precisa, afinando la transición entre el dorso, la punta y la base nasal.\nEl objetivo no es imponer un molde artificial, sino acompañar la arquitectura facial del paciente para alcanzar un resultado armónico, natural y estéticamente bello que resista el paso del tiempo.\nSiempre en compañía del Dr. Jesús Franco. Noviembre de 2026.'
  }
];
