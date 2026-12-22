/**
 * escena.js — las partes cinematográficas del juego.
 *
 *  - introJefe(): viñetas estilo manga antes de pelear con el jefe del distrito.
 *  - animarPortada(): la escena que corre sola en la pantalla de inicio.
 *  - galeriaPersonajes(): las tarjetas con los bichos que el alumno va a encontrar.
 *
 * Nada de esto afecta a la lógica del juego: si se quita, el juego sigue andando.
 */
import { pintar, miniatura, medida } from "./sprites.js";
import { Audio } from "./audio.js";

/* ==============================================================
   1. VIÑETAS DEL JEFE
   ============================================================== */
const capa = document.getElementById("manga");

export function introJefe({ nombre, sprite, distrito, retos }, alTerminar) {
  let cerrado = false;
  const cerrar = () => {
    if (cerrado) return;
    cerrado = true;
    capa.classList.remove("visible");
    capa.hidden = true;
    capa.innerHTML = "";
    clearTimeout(temporizador);
    alTerminar();
  };

  capa.innerHTML = `
    <div class="manga-tiras">
      <div class="vineta v1">
        <div class="lineas"></div>
        <span class="texto">Algo grande se mueve al final de ${distrito}…</span>
      </div>
      <div class="vineta v2">
        <div class="lineas rapidas"></div>
        <span class="retrato" id="manga-jefe"></span>
        <span class="nombre">${nombre}</span>
      </div>
      <div class="vineta v3">
        <span class="retrato chico" id="manga-jose"></span>
        <span class="texto">«${retos} preguntas y cae.»</span>
      </div>
      <div class="estampa">¡A PELEAR!</div>
    </div>
    <button class="saltar">Saltar ▸</button>`;

  capa.querySelector("#manga-jefe").appendChild(miniatura(sprite, 5));
  capa.querySelector("#manga-jose").appendChild(miniatura("jose_quieto", 5));
  capa.hidden = false;
  setTimeout(() => capa.classList.add("visible"), 16);   // deja que aplique la transición

  // golpes de sonido acompañando cada viñeta
  [0, 550, 1100].forEach((ms, i) => setTimeout(() => Audio.tono(160 + i * 90, 0.18, "square", 0.05), ms));
  setTimeout(() => Audio.golpe(), 1750);

  capa.addEventListener("click", cerrar, { once: true });
  const temporizador = setTimeout(cerrar, 2900);
}

/* ==============================================================
   2. ESCENA ANIMADA DE LA PORTADA
   ============================================================== */
export function animarPortada(lienzo) {
  const ctx = lienzo.getContext("2d");
  const A = lienzo.width, H = lienzo.height;
  const SUELO = H - 26;
  let t = 0, corriendo = true;

  // objetos que cruzan la escena
  const monedas = [0, 1, 2].map((i) => ({ x: 180 + i * 260, y: SUELO - 74 }));
  const bichos = [
    { x: 320, sprite: "gaviota" },
    { x: 700, sprite: "cono" },
  ];

  function cuadro() {
    if (!corriendo) return;
    t++;
    const desp = t * 1.7;   // la escena se desplaza sola

    // cielo del amanecer
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1b2b52"); g.addColorStop(0.6, "#4a6ea8"); g.addColorStop(1, "#f0b26b");
    ctx.fillStyle = g; ctx.fillRect(0, 0, A, H);

    // cerros y grúas al fondo
    for (let i = 0; i < 8; i++) {
      const x = (i * 190 - (desp * 0.25) % 190 + A + 190) % (A + 380) - 190;
      ctx.fillStyle = "#243b56";
      ctx.fillRect(x + 30, SUELO - 96, 7, 96);
      ctx.fillRect(x + 30, SUELO - 100, 74, 6);
      ctx.fillStyle = "#2f6b8f";
      ctx.fillRect(x + 110, SUELO - 34, 40, 20);
      ctx.fillStyle = "#c14a22";
      ctx.fillRect(x + 110, SUELO - 54, 40, 20);
    }

    // piso
    ctx.fillStyle = "#5d6b78"; ctx.fillRect(0, SUELO, A, H - SUELO);
    ctx.fillStyle = "#8fa3b0"; ctx.fillRect(0, SUELO, A, 5);
    for (let i = 0; i < 30; i++) {
      const x = (i * 61 - desp % 61 + A) % (A + 61) - 30;
      ctx.fillStyle = "rgba(0,0,0,.16)";
      ctx.fillRect(x, SUELO + 12, 9, 5);
    }

    // monedas girando
    monedas.forEach((m, i) => {
      const x = (m.x - desp % (A + 300) + A + 300) % (A + 300) - 60;
      const gira = Math.floor((t + i * 9) / 9) % 4;
      pintar(ctx, gira === 2 ? "moneda_b" : "moneda_a", x, m.y + Math.sin((t + i * 20) / 20) * 3);
    });

    // bichos con su globito
    bichos.forEach((b, i) => {
      const x = (b.x - desp % (A + 400) + A + 400) % (A + 400) - 60;
      const flota = Math.sin((t + i * 30) / 16) * 2;
      pintar(ctx, b.sprite, x, SUELO - 26 + flota, true);
      ctx.fillStyle = "rgba(18,16,42,.85)";
      ctx.fillRect(x + 8, SUELO - 44 + flota, 14, 12);
      ctx.fillStyle = "#ffd166";
      ctx.font = "bold 11px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText("?", x + 15, SUELO - 34 + flota);
      ctx.textAlign = "left";
    });

    // José corriendo en el sitio, con saltitos cada cierto rato
    const cicloSalto = t % 200;
    const salto = cicloSalto < 40 ? -Math.sin((cicloSalto / 40) * Math.PI) * 54 : 0;
    const enAire = salto < -1;
    const sprite = enAire ? "jose_salta" : (Math.floor(t / 6) % 2 ? "jose_paso_a" : "jose_paso_b");
    const m = medida(sprite);
    pintar(ctx, sprite, 96, SUELO - m.alto + salto);

    // garúa
    ctx.strokeStyle = "rgba(200,225,255,.30)"; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 40; i++) {
      const x = (i * 137 + t * 2.4) % (A + 40) - 20;
      const y = (i * 71 + t * 7) % H;
      ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 9);
    }
    ctx.stroke();

    requestAnimationFrame(cuadro);
  }
  cuadro();

  return () => { corriendo = false; };
}

/* ==============================================================
   3. TARJETAS DE PERSONAJES
   ============================================================== */
const FICHAS = [
  { sprite: "jose_quieto", nombre: "José", texto: "Tú. Corre, salta y responde." },
  { sprite: "gaviota", nombre: "La Gaviota que Cree que la Población es Solo Gente", texto: "Se olvida del «u objetos»: un conjunto de botellas o de laptops también es población." },
  { sprite: "contenedor", nombre: "El Contenedor que Cree que Infinito Quiere Decir Sin Fin", texto: "Infinita no es que no se acaben: es que no puedes contarlos con exactitud." },
  { sprite: "megafono", nombre: "El Megáfono que Quiere Preguntarle a Todos", texto: "Si pruebas todos los panetones no queda ninguno que vender. A veces la muestra es la única salida." },
  { sprite: "ancla", nombre: "El Ancla que Encuesta Siempre en el Mismo Sitio", texto: "Clavada en la puerta de su casa. Eso es muestra dirigida, y puede salir sesgada." },
  { sprite: "boya", nombre: "La Boya que Mira un Punto y Cree que Vio el Mar", texto: "Representativa es tener las características importantes de la población, proporciones incluidas." },
  { sprite: "chaleco", nombre: "El Chaleco que Confunde a Quien Estudia con Quien Responde", texto: "Si la población es un conjunto de laptops, la unidad elemental es una laptop y el alumno solo informa." },
  { sprite: "tablilla", nombre: "La Tablilla que Cree que la Lista es la Muestra", texto: "El marco muestral es la lista de donde se saca la muestra. No es la muestra ni es siempre la población." },
  { sprite: "pulpo", nombre: "El Pulpo del Censo", texto: "Jefe del puerto: insiste en censar hasta el último panetón." },
  { sprite: "paloma", nombre: "Paloma Presumida", texto: "Confunde estratos con conglomerados." },
  { sprite: "combi", nombre: "La Combi Polietápica", texto: "Jefa del malecón: cambia de ruta en cada etapa." },
  { sprite: "cuy", nombre: "Cuy Cualitativo", texto: "Cree que todo número mide algo." },
  { sprite: "torito", nombre: "El Torito de las Escalas", texto: "Jefe de la plaza: confunde intervalo con razón." },
  { sprite: "flor", nombre: "La Flor sin Título", texto: "Dibuja tablas y gráficos preciosos, pero sin título." },
  { sprite: "ardilla", nombre: "La Ardilla del Pastel", texto: "Quiere un gráfico circular hasta para las jerárquicas." },
  { sprite: "monumento", nombre: "El Monumento sin Leyenda", texto: "Jefe de Jesús María: compara dos grupos y no rotula ninguno." },
  { sprite: "globo", nombre: "El Globo Asimétrico", texto: "Nunca sabe hacia qué lado se le fue la colita." },
  { sprite: "diana", nombre: "La Diana Bimodal", texto: "Tiene dos modas y jura que la distribución es unimodal." },
  { sprite: "payaso", nombre: "El Payaso de un Solo Plano", texto: "Jefe de Lince: mete dos grupos discretos en el mismo plano cartesiano." },
  { sprite: "maletin", nombre: "El Maletín Redondeado", texto: "Redondea el TIC como se le antoja y deja datos fuera." },
  { sprite: "cafe", nombre: "El Café Acumulado", texto: "Confunde la frecuencia simple con la acumulada." },
  { sprite: "ejecutivo", nombre: "El Ejecutivo de los Tallos", texto: "Jefe de San Isidro: nunca sabe dónde partir el número." },
  { sprite: "parapente", nombre: "El Parapente sin Cerrar", texto: "Su polígono se queda abierto y no sabe por qué." },
  { sprite: "cangrejo", nombre: "El Cangrejo de las Marcas", texto: "Lee el rango en las marcas de clase y se queda corto." },
  { sprite: "gato", nombre: "El Gato Superpuesto", texto: "Jefe de Miraflores: compara dos grupos tapando un histograma con el otro." },
  { sprite: "guitarra", nombre: "La Guitarra de Chabuca", texto: "Toca las notas una por una y nunca las suma: su ojiva sale sin acumular." },
  { sprite: "aerosol", nombre: "El Aerosol de la Bajada", texto: "Pinta murales cuesta abajo y le sale una ojiva que decrece." },
  { sprite: "cajon", nombre: "El Cajón al Revés", texto: "Se sienta encima y ya no distingue el «menor que» del «mayor que»." },
  { sprite: "bohemio", nombre: "El Bohemio del Puente", texto: "Jefe de Barranco: cuando el punto no cae en la reja, pide un deseo en vez de interpolar." },
  { sprite: "bote", nombre: "El Bote de la Herradura", texto: "Como la bahía, va y vuelve: cree que el eje del tiempo también puede ir para atrás." },
  { sprite: "red", nombre: "La Red de un Solo Eje", texto: "Echa litros y soles a la misma red, cuando eso pedía un gráfico de doble eje." },
  { sprite: "pelicano", nombre: "El Pelícano de Villa", texto: "Se posa en cualquier orden, y así mismo arma su Pareto." },
  { sprite: "pescador", nombre: "El Pescador sin Prioridad", texto: "Jefe de Chorrillos: jala toda la red de un tirón sin elegir qué problema vale la pena arreglar." },
  { sprite: "carretilla", nombre: "La Carretilla Desnivelada", texto: "Carga todo de un lado: con un solo dato atípico se le va el promedio." },
  { sprite: "ladrillo", nombre: "El Ladrillo sin Peso", texto: "Promedia lotes de distinto tamaño como si todos pesaran igual." },
  { sprite: "casco", nombre: "El Casco Desordenado", texto: "Quiere al del medio de la fila, pero nunca forma la fila." },
  { sprite: "capataz", nombre: "El Capataz del Grupo Residencial", texto: "Jefe de Villa El Salvador: busca el centro contando manzanas, no familias." },
  { sprite: "maniqui", nombre: "El Maniquí Amodal", texto: "En su vitrina todos los modelos se venden igualito, así que ninguno es el más usual." },
  { sprite: "carrete", nombre: "El Carrete de Dos Colores", texto: "Dos intervalos empatan en el fi más alto y él insiste en que la moda es una sola." },
  { sprite: "tijera", nombre: "La Tijera del Intervalo", texto: "Corta con el TIC del intervalo de al lado y le sale una moda fuera de sitio." },
  { sprite: "jalador", nombre: "El Jalador de la Galería", texto: "Jefe de La Victoria: le sube lo mismo a todos los precios y jura que las medidas no se mueven." },
  { sprite: "boleto", nombre: "El Boleto sin Ordenar", texto: "Pide el dato de la posición 6 sin haber hecho antes la cola de menor a mayor." },
  { sprite: "tarjeta", nombre: "La Tarjeta del Porcentaje", texto: "Le preguntan por el P45 y responde «45»: confunde el valor del cuantil con su porcentaje." },
  { sprite: "tope", nombre: "El Tope del Cien", texto: "Se para en el final de la vía y jura que ahí todavía hay un percentil 100." },
  { sprite: "tren", nombre: "El Tren sin Interpolar", texto: "Jefe de San Juan de Lurigancho: la posición le sale 3,25 y él se baja en la estación 3." },
  { sprite: "piedra", nombre: "La Piedra del Huaico", texto: "Baja sola por la quebrada y con ese único dato le infla el rango a todo el valle." },
  { sprite: "termometro", nombre: "El Termómetro sin Comparar", texto: "Pone dos desviaciones estándar lado a lado sin fijarse en que los promedios son distintos." },
  { sprite: "cinta", nombre: "La Cinta al Cuadrado", texto: "Mide en metros y jura que la varianza también sale en metros." },
  { sprite: "chacarero", nombre: "El Chacarero de la Constante", texto: "Jefe de Chaclacayo: le suma lo mismo a cada planta y jura que ahora su chacra quedó más dispersa." },
  { sprite: "neblina", nombre: "La Neblina de una Sola Ladera", texto: "Ve la colita de un lado y bautiza la asimetría del otro." },
  { sprite: "lucuma", nombre: "La Lúcuma sin Raíz", texto: "Le dan la varianza y la mete a la fórmula de Pearson sin sacarle la raíz." },
  { sprite: "caballo", nombre: "El Caballo de los Dos Pasos", texto: "Tiene dos modas y aun así quiere que le calculen el coeficiente de Pearson." },
  { sprite: "guia", nombre: "El Guía de las Lomas", texto: "Jefe de Pachacámac: te sube a medir qué tan paradita está la puntita sin revisar si el cerro tiene una sola." },
  { sprite: "sombrilla", nombre: "La Sombrilla del Medio", texto: "Planta su sombrilla en el promedio y jura que ahí adentro va la línea de la mediana." },
  { sprite: "flotador", nombre: "El Flotador sin el 1,5", texto: "Arma los límites con el puro recorrido intercuartílico y se olvida de multiplicarlo por 1,5." },
  { sprite: "yate", nombre: "El Yate Fondeado Lejos", texto: "Se ancló fuera de los límites y aun así cree que el bigote se estira hasta él." },
  { sprite: "salvavidas", nombre: "El Salvavidas de la Bahía", texto: "Jefe de Ancón: decide a ojo quién se salió del grupo en vez de calcular los límites." },
  { sprite: "varilla", nombre: "La Varilla del Promedio Simple", texto: "Suma los porcentajes y los divide entre los años, como si el crecimiento se sumara." },
  { sprite: "mezcladora", nombre: "La Mezcladora sin Factor", texto: "Echa los porcentajes crudos a la raíz en vez de los índices de crecimiento." },
  { sprite: "escalera", nombre: "La Escalera que no Resta el Uno", texto: "Se queda con el índice y lo canta como si ya fuera la tasa de crecimiento." },
  { sprite: "maestro", nombre: "El Maestro de Obra del Cono Norte", texto: "Jefe de Los Olivos: saca el promedio de crecimiento sumando y dividiendo, y por eso su edificio nunca cuadra." },
  { sprite: "colibri", nombre: "El Colibrí que se Sale del Mapa", texto: "Geoglifo de Nazca: cree que un evento puede tener más elementos que su propio espacio muestral." },
  { sprite: "mono", nombre: "El Mono de la Cola Infinita", texto: "Jura que todo espacio muestral infinito es continuo, y se olvida de los infinitos numerables." },
  { sprite: "arana", nombre: "La Araña de las Patas Cruzadas", texto: "Ve que la intersección de los tres es vacía y de ahí concluye que son excluyentes de dos en dos." },
  { sprite: "astronauta", nombre: "El Astronauta Desubicado", texto: "Mete el conjunto vacío y todo omega dentro de una partición, que es justo lo que no puede entrar." },
  { sprite: "puquio", nombre: "El Puquio que Suma de Más", texto: "Junta los dos conjuntos sin restar lo que comparten, y termina contando dos veces lo mismo." },
  { sprite: "piloto", nombre: "El Piloto del Sobrevuelo", texto: "Jefe de Nazca: es el único que ve el dibujo entero desde arriba, y aun así cuenta mal los casos." },
  { sprite: "friso", nombre: "El Friso de los Peces Volteados", texto: "Chan Chan: usa combinatorias cuando el orden sí importa, y el friso le sale igualito al revés." },
  { sprite: "panuelo", nombre: "La Pañoleta de la Marinera", texto: "Usa permutaciones cuando el orden no importa, y cuenta el mismo grupo muchas veces." },
  { sprite: "vasija", nombre: "La Vasija del Mismo Diseño", texto: "Con elementos repetidos no divide entre los factoriales de lo que se repite." },
  { sprite: "adobe", nombre: "El Adobe del Signo Más", texto: "Cuando hay dos grupos y hay que elegir de los dos, suma en lugar de multiplicar." },
  { sprite: "perro", nombre: "El Perro Sin Pelo de la Huaca", texto: "No se fija si el nombre vuelve a la bolsa o no, y mezcla el con reemplazo con el sin reemplazo." },
  { sprite: "curaca", nombre: "El Curaca de Chan Chan", texto: "Jefe de Trujillo: manda tejer el friso sin decidir antes si cambiar el orden cambia el diseño." },
  { sprite: "paiche", nombre: "El Paiche del Porcentaje", texto: "Belén: canta la probabilidad en porcentaje cuando en Esta 1 va siempre en decimales." },
  { sprite: "charapa", nombre: "La Charapa que No Devuelve", texto: "Saca y no repone, pero sigue calculando como si todo volviera a la bolsa." },
  { sprite: "pequepeque", nombre: "El Peque-Peque de los Denominadores", texto: "Con reemplazo le baja el denominador en cada saque, cuando ahí el total no se mueve." },
  { sprite: "saco", nombre: "El Saco del «Al Menos Uno»", texto: "Se pone a sumar caso por caso en vez de irse por el complemento, que es una sola resta." },
  { sprite: "camucamu", nombre: "El Camu Camu del Orden", texto: "El enunciado dice «uno tras otro» y él igual mete combinatorias." },
  { sprite: "billete", nombre: "El Billete de Diez Marcos", texto: "Alemania: escribe N(mu; sigma) poniendo la desviación donde va la VARIANZA. Si te dan desviación 9, la notación lleva 9 al cuadrado." },
  { sprite: "balanza", nombre: "La Balanza sin Estandarizar", texto: "Entra a la tabla con la X cruda, sin pasarla antes a Z con la fórmula (X menos mu) sobre sigma, y con dos decimales." },
  { sprite: "espejo", nombre: "El Espejo de la Simetría", texto: "Usa el truco P(Z mayor que z) = P(Z menor que menos z) y le da vuelta el signo. El apunte prefiere el complemento justamente por eso." },
  { sprite: "jarra", nombre: "La Jarra que Suma en Vez de Restar", texto: "En un intervalo junta las dos áreas acumuladas en lugar de restarlas, y le sale una probabilidad mayor que 1." },
  { sprite: "birrete", nombre: "El Birrete que Estandariza de Más", texto: "Pasa el cuartil o el decil a Z sin necesidad: el cuantil ya trae su probabilidad metida en el nombre." },
  { sprite: "telegrafo", nombre: "El Telégrafo al Revés", texto: "En el proceso inverso arranca de la X, cuando lo que hay que hacer es ir de la probabilidad a la Z y recién ahí despejar la X." },
  { sprite: "astronomo", nombre: "El Astrónomo de Gotinga", texto: "Jefe de Alemania: mide la misma estrella mil veces y no se decide dónde cortar la curva para quedarse con el área que le piden." },
  { sprite: "dado", nombre: "El Dado del Cinco o Más", texto: "Basilea: le piden «un número mayor o igual a 5» y cuenta un solo caso favorable, cuando el 5 y el 6 son dos." },
  { sprite: "moneda", nombre: "La Moneda que Cambia de Peso", texto: "Cree que la probabilidad de éxito puede ir cambiando de una prueba a otra, y en Bernoulli tiene que quedarse constante." },
  { sprite: "tambor", nombre: "El Tambor de la Fasnacht", texto: "Jura que el golpe anterior le cambia el siguiente. En Bernoulli las pruebas son independientes: una no influye en la otra." },
  { sprite: "basilisco", nombre: "El Basilisco sin Requisitos", texto: "El bicho del escudo de Basilea: mete todo en la fórmula binomial sin revisar antes si se cumplen los cuatro requisitos." },
  { sprite: "frasco", nombre: "El Frasco de la Fórmula Rota", texto: "Escribe la función de probabilidad cambiando de sitio los exponentes, o se olvida del combinatorio que va adelante." },
  { sprite: "boticario", nombre: "El Boticario de Basilea", texto: "Jefe de Basilea: tiene la fórmula pero no sabe sacarle la media, la varianza ni la utilidad esperada." },
  { sprite: "ruleta", nombre: "La Ruleta de Pascal", texto: "París: cree que la variable aleatoria es el resultado mismo, cuando es la FUNCIÓN que le pone un número a cada resultado." },
  { sprite: "cronometro", nombre: "El Cronómetro de la Gare", texto: "Marca tiempos con decimales y jura que eso se cuenta: lo que se MIDE es continuo y lo que se CUENTA es discreto." },
  { sprite: "croupier", nombre: "El Caballero de Méré", texto: "El jugador que en 1654 le llevó sus dados a Pascal. Jura que lo que ya salió cambia lo que viene: con reemplazo, cada tirada arranca de cero." },
  { sprite: "mesa", nombre: "La Mesa que No Suma Uno", texto: "Reparte probabilidades que no suman 1, o que se salen del rango de 0 a 1, y sigue repartiendo como si nada." },
  { sprite: "ficha", nombre: "La Ficha del Hueco", texto: "Calcula el valor esperado dejando el casillero vacío de la tabla, sin despejarlo primero con la suma igual a 1." },
  { sprite: "banquero", nombre: "El Banquero del Palais-Royal", texto: "Jefe de París: cuando a la variable se le multiplica o se le suma algo, recalcula todo desde cero en vez de usar las propiedades." },
  { sprite: "casero", nombre: "El Casero de Belén", texto: "Jefe de Iquitos: te vende del saco sin dejarte mirar adentro, y encima cuenta mal lo que queda." },
  { sprite: "arpa", nombre: "El Arpa Desafinada", texto: "Irlanda: confunde el PARÁMETRO, que sale de la población entera y es único, con el ESTIMADOR, que sale de una muestra y cambia según cuál te tocó." },
  { sprite: "cuchara", nombre: "La Cuchara de una Sola Prueba", texto: "Prueba un vaso y ya cree saber cómo salió la tanda: no ve que la distribución muestral se arma mirando MUCHAS muestras, no una." },
  { sprite: "cebada", nombre: "La Cebada que No Promedia", texto: "No se cree que el promedio de todos los promedios muestrales dé clavada la media poblacional, aunque el salón de cuatro lo muestre con seis muestras." },
  { sprite: "espuma", nombre: "La Espuma que No Baja", texto: "Cree que agrandar la muestra parte el error en la misma proporción, cuando abajo va la RAÍZ: cuadruplicar n solo lo achica a la mitad." },
  { sprite: "barril", nombre: "El Barril que No Se Repone", texto: "Muestrea sin reemplazo y se olvida del factor de corrección por población finita, que siempre es menor que 1 y por eso achica el error." },
  { sprite: "duende", nombre: "El Duende que No Cree en el Teorema", texto: "Si la variable no es normal se rinde, en vez de invocar el Teorema Central del Límite, que con n grande le arregla el promedio igual." },
  { sprite: "cervecero", nombre: "El Cervecero de Saint James’s Gate", texto: "Jefe de Irlanda: tiene que decidir sobre la tanda entera con el vaso que tiene en la mano, y se le mezclan el error estándar y la desviación de la población." },
  { sprite: "columna", nombre: "La Columna que Calcula en vez de Estimar", texto: "Grecia: la inferencial no calcula, ESTIMA parámetros, y solo con una muestra aleatoria. La que calcula exacto es la descriptiva." },
  { sprite: "lechuza", nombre: "La Lechuza que Cree en un Solo Número", texto: "La estimación puntual es exacta pero menos confiable. El intervalo da un rango y es más confiable." },
  { sprite: "anfora", nombre: "El Ánfora que Derrama Varianza", texto: "Un buen estimador es insesgado, eficiente, consistente y suficiente. Menos varianza es más eficiencia." },
  { sprite: "corintio", nombre: "El Capitel que Se Olvida de la Raíz", texto: "El error estándar de la media es σ/√n: con σ = 4 y n = 64 da 0,5, y el intervalo queda en [19,02 ; 20,98]." },
  { sprite: "rayo", nombre: "El Rayo que Usa Z para Todo", texto: "Sin la varianza poblacional va T con n − 1. Y si te dan la población N, se añade el factor (N − n)/(N − 1)." },
  { sprite: "olivo", nombre: "El Olivo que No Saca la Proporción", texto: "El error de la proporción es √(p(1 − p)/n): con 780 de 1000 al 90%, el intervalo es [0,7585 ; 0,8015]." },
  { sprite: "oraculo", nombre: "El Oráculo del Intervalo", texto: "Jefe de Grecia: pide pasar el intervalo a cantidades redondeando hacia afuera y concluir con la diferencia de medias y de proporciones." },
  { sprite: "samovar", nombre: "El Samovar que Habla de la Muestra", texto: "Rusia: el intervalo habla de la POBLACIÓN. Con 95% de confianza, el verdadero valor de la media está entre esos dos límites." },
  { sprite: "oso", nombre: "El Oso que Se Cree Seguro al 95%", texto: "Nada asegura al 100% que el parámetro esté adentro. El nivel de confianza es 1 − α, y α es el riesgo que se acepta." },
  { sprite: "matrioshka", nombre: "La Matrioshka que No Abre el Enunciado", texto: "Si piden la cantidad de edificios, adentro hay una proporción: primero su intervalo y después se multiplica por N." },
  { sprite: "termoruso", nombre: "El Termómetro que Usa Z sin Permiso", texto: "Si no conoces la varianza de la población, que es lo que casi siempre pasa, va T y no Z." },
  { sprite: "ajedrez", nombre: "La Torre que Se Olvida del Factor", texto: "Si te dan la población y la muestra es sin reemplazo, va el factor de corrección. Si no te la dan, se asume con reemplazo." },
  { sprite: "sputnik", nombre: "El Sputnik que No Lee la Pregunta", texto: "La tabla da las viviendas de más de 10 años; si te piden las de un máximo de 10, son las que faltan: el complemento." },
  { sprite: "zar", nombre: "El Zar que Decreta Quién Es Mayor", texto: "Jefe de Rusia: en una diferencia, quien manda es el signo de los límites. Si el cero queda adentro, nadie puede decretar nada." },
  { sprite: "valija", nombre: "La Valija que Pone el Igual en la Alterna", texto: "Argentina: los signos con igual (≥, ≤, =) van en la Hp. La Ha lleva <, > o ≠." },
  { sprite: "recibo", nombre: "El Recibo que Habla de la Muestra", texto: "Las hipótesis son sobre la población: μ o π, nunca x̄ ni p. La muestra solo da los datos para probarla." },
  { sprite: "molinete", nombre: "El Molinete que No Mira a Dónde Apunta", texto: "La región de rechazo está donde apunta la Ha: si dice <, a la izquierda; si dice >, a la derecha; si dice ≠, a los dos lados." },
  { sprite: "changuito", nombre: "El Changuito que No Parte el Alfa", texto: "Si la prueba es bilateral, el α se reparte en dos colas: con α = 0,10, cada lado se lleva 0,05." },
  { sprite: "bandoneon", nombre: "El Bandoneón que Concluye lo que No Le Piden", texto: "La decisión es sobre la Hp; la conclusión responde lo que pregunta el examen, aunque eso esté en la Ha." },
  { sprite: "gancho", nombre: "El Gancho que Confunde los Errores", texto: "Rechazar algo verdadero es error tipo I (α). Aceptar algo falso es error tipo II (β)." },
  { sprite: "oficial", nombre: "El Árbitro que Puede Equivocarse", texto: "Jefe de Argentina: pide decidir con el Z calculado y clasificar el error cuando aparece el valor real." },
  { sprite: "pinguino", nombre: "El Pingüino que Pide Normalidad para Todo", texto: "Sudáfrica: la paramétrica pide datos cuantitativos y normales, y es más exacta. La no paramétrica sirve para cualquier distribución y para datos cualitativos, pero es aproximada." },
  { sprite: "vuvuzela", nombre: "La Vuvuzela que No Escucha el Valor P", texto: "En un reporte de RStudio basta el p-value: si es menor que α se rechaza la Hp; si es mayor o igual, se acepta." },
  { sprite: "cascosa", nombre: "El Casco que Lee la Proporción al Revés", texto: "Un prop.test con p-value grande no rechaza: no hay evidencia para la alterna que dice el reporte." },
  { sprite: "protea", nombre: "La Protea que Se Olvida del Factor", texto: "Con 51 empresas de 550, n/N = 0,09 ≥ 0,05: va el factor de corrección (N − n)/(N − 1)." },
  { sprite: "cabria", nombre: "La Cabria que No Sabe Qué Error Cometió", texto: "Se rechazó π ≤ 0,6 y el valor real era 0,58, que encaja con la Hp: se rechazó algo verdadero, error tipo I." },
  { sprite: "rand", nombre: "El Rand que Compara sin Restar", texto: "Al comparar dos grupos se escribe la diferencia: μP − μA ≠ 0 o πA − πD > 0,10." },
  { sprite: "estadistico", nombre: "El Estadístico de las Dos Muestras", texto: "Jefe de Sudáfrica: pide comparar dos regiones, dos distritos y dos tipos de analistas." },
  { sprite: "anillo", nombre: "El Anillo que Mide Fuerza con la Covarianza", texto: "Saturno: de la covarianza solo importa el signo. Puede valer 10,51 o −6666,6: no dice qué tan fuerte es la relación." },
  { sprite: "sonda", nombre: "La Sonda que Se Sale del Menos Uno al Uno", texto: "Pearson va de −1 a 1, no tiene unidades y tiene el mismo signo que la covarianza." },
  { sprite: "asteroide", nombre: "El Asteroide que Confunde Relación con Causa", texto: "Pearson dice el tipo y la fuerza de la relación, pero nada sobre la dependencia: que dos cosas se muevan juntas no dice que una cause a la otra." },
  { sprite: "cristal", nombre: "El Cristal que Ve Cero y Dice Nada", texto: "Pearson cercano a cero puede ser que no hay relación, o que la relación no es lineal, por ejemplo exponencial." },
  { sprite: "gusano", nombre: "El Gusano que Usa Pearson para Todo", texto: "Pearson es para dos variables cuantitativas y normales. Spearman usa posiciones: sirve para cualitativas jerárquicas y no le afectan los atípicos." },
  { sprite: "medusa", nombre: "La Medusa que No Ve el Valor Atípico", texto: "Pearson es sensible a los valores atípicos: un solo dato raro lo puede torcer. Spearman, que usa posiciones, no se deja engañar." },
  { sprite: "reysaturno", nombre: "El Rey del Orden", texto: "Jefe de Saturno: pide calcular e interpretar un Pearson, elegir entre Pearson y Spearman, y ordenar datos empatados." },
  { sprite: "lentes", nombre: "Los Lentes que Confunden Pendiente con Intercepto", texto: "Júpiter: en ŷ = b0 + b1X, b0 es el intercepto y b1 la pendiente, el coeficiente de regresión: cuánto cambia Y en promedio si X sube en 1." },
  { sprite: "boletoj", nombre: "El Boleto que No Ve Desaparecer el Error", texto: "El modelo estadístico tiene error; el matemático trabaja con el promedio de Y, y como el promedio de los errores es cero, el error ya no aparece." },
  { sprite: "cajota", nombre: "La Cajota que Cambia los Signos", texto: "El coeficiente de regresión, el de Pearson y la covarianza siempre tienen el mismo signo." },
  { sprite: "escalonj", nombre: "La Escalera que Lee Mal el R Cuadrado", texto: "El r² va de 0 a 1, solo positivo, y dice qué % de la variabilidad de Y explica X. Pearson en valor absoluto es su raíz." },
  { sprite: "dni", nombre: "El DNI que Usa Pearson para Todo", texto: "Pearson pide dos variables cuantitativas continuas y normales. Con escalas de 1 a 7 o datos jerárquicos va Spearman." },
  { sprite: "lunita", nombre: "La Lunita que No Minimiza los Cuadrados", texto: "Mínimos cuadrados: la recta pasa por donde la suma de los errores al cuadrado es la mínima posible." },
  { sprite: "jupiterino", nombre: "El Señor de la Recta", texto: "Jefe de Júpiter: pide sacar Pearson de un r², la recta con matrices y las propiedades de X´X." },
];

export function galeriaPersonajes(contenedor) {
  contenedor.innerHTML = "";
  FICHAS.forEach((f, i) => {
    const t = document.createElement("figure");
    t.className = "ficha";
    t.style.animationDelay = `${i * 90}ms`;
    t.appendChild(miniatura(f.sprite, 3));
    t.insertAdjacentHTML("beforeend",
      `<figcaption><b>${f.nombre}</b><span>${f.texto}</span></figcaption>`);
    contenedor.appendChild(t);
  });
}
