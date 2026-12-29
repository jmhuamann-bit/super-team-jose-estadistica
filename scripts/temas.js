/**
 * temas.js — la identidad visual de cada distrito.
 *
 * Un tema decide TODO lo que hace que un distrito se sienta distinto:
 * cielo, arquitectura de fondo, vegetación, clima, colores del suelo,
 * qué bichos aparecen y cómo se llaman.
 *
 * Para crear un distrito nuevo: agrega una entrada acá y apunta a ella
 * desde el JSON del nivel con "tema": "nombreDelTema".
 */
import { CFG } from "./config.js";

const T = CFG.TILE;

/* Utilidad: repite un elemento de fondo a lo largo del nivel con parallax. */
function repetir(ctx, cam, paso, factor, dibujo) {
  const desfase = (cam * factor) % paso;
  for (let i = -1; i < Math.ceil(CFG.ANCHO_VISTA / paso) + 2; i++) {
    dibujo(i * paso - desfase, i);
  }
}

export const TEMAS = {
  /* =========================================================
     CALLAO — puerto al amanecer, garúa fina, grúas y contenedores
     ========================================================= */
  puerto: {
    nombre: "Puerto",
    cielo: [[0, "#1b2b52"], [0.45, "#3f5f8f"], [0.75, "#c98a5e"], [0.79, "#2a3346"], [1, "#101826"]],
    suelo: { cara: "#5d6b78", borde: "#8fa3b0", tierra: "#3b4650", plataforma: "#c96a3c", plataformaBorde: "#e89a63" },
    acento: "#38bdf8",
    bichos: ["gaviota", "contenedor", "megafono", "ancla", "boya", "chaleco", "tablilla"],
    nombresBichos: [
      "La Gaviota que Cree que la Población es Solo Gente",
      "El Contenedor que Cree que Infinito Quiere Decir Sin Fin",
      "El Megáfono que Quiere Preguntarle a Todos",
      "El Ancla que Encuesta Siempre en el Mismo Sitio",
      "La Boya que Mira un Punto y Cree que Vio el Mar",
      "El Chaleco que Confunde a Quien Estudia con Quien Responde",
      "La Tablilla que Cree que la Lista es la Muestra",
    ],
    andares: ["vuela", "guardia", "patrulla", "guardia", "salta", "patrulla", "veloz"],
    jefe: "pulpo",
    nombreJefe: "El Pulpo del Censo",

    fondo(ctx, cam, t) {
      // mar al fondo
      ctx.fillStyle = "#20406b";
      ctx.fillRect(0, 300, CFG.ANCHO_VISTA, 84);
      for (let i = 0; i < 26; i++) {
        const x = (i * 63 - (cam * 0.12) % 63 + 800) % 860 - 30;
        const y = 312 + ((i * 17) % 60);
        ctx.fillStyle = "rgba(255,255,255,.18)";
        ctx.fillRect(x, y, 16, 2);
      }
      // barcos lejanos
      repetir(ctx, cam, 420, 0.18, (x) => {
        ctx.fillStyle = "#16233d";
        ctx.fillRect(x + 40, 292, 78, 14);
        ctx.fillRect(x + 62, 274, 10, 18);
        ctx.fillRect(x + 82, 280, 6, 12);
      });
      // grúas del puerto
      repetir(ctx, cam, 260, 0.42, (x) => {
        ctx.fillStyle = "#243b56";
        ctx.fillRect(x + 30, 232, 9, 152);
        ctx.fillRect(x + 30, 226, 104, 8);
        ctx.fillRect(x + 124, 234, 6, 30);
        ctx.fillStyle = "#ff9f45";
        ctx.fillRect(x + 26, 220, 17, 8);
      });
      // faro (queda al fondo, sobre la línea del horizonte)
      repetir(ctx, cam, 900, 0.3, (x) => {
        ctx.fillStyle = "#f2f6ff"; ctx.fillRect(x + 700, 244, 16, 92);
        ctx.fillStyle = "#ff5470";
        ctx.fillRect(x + 700, 262, 16, 9); ctx.fillRect(x + 700, 286, 16, 9);
        ctx.fillStyle = "#ffd166"; ctx.fillRect(x + 702, 234, 12, 10);
      });
      // pila de contenedores
      repetir(ctx, cam, 190, 0.62, (x, i) => {
        const cols = ["#2f6b8f", "#c14a22", "#3f7d5c", "#8f5da8"];
        for (let k = 0; k < 4; k++) {
          const cx = x + 20 + (k % 2) * 52, cy = 336 - Math.floor(k / 2) * 26;
          ctx.fillStyle = cols[(i + k) % cols.length];
          ctx.fillRect(cx, cy, 48, 24);
          ctx.fillStyle = "rgba(0,0,0,.25)";
          ctx.fillRect(cx, cy + 20, 48, 4);
        }
      });
    },

    clima(ctx, t) {
      // garúa chalaca: líneas finas y diagonales
      ctx.strokeStyle = "rgba(200,225,255,.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 70; i++) {
        const x = (i * 137 + t * 2.2) % 860 - 30;
        const y = (i * 71 + t * 6.5) % 500;
        ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 9);
      }
      ctx.stroke();
      // banda de neblina
      ctx.fillStyle = "rgba(226,236,255,.10)";
      ctx.fillRect(0, 250 + Math.sin(t / 90) * 6, CFG.ANCHO_VISTA, 60);
    },
  },

  /* =========================================================
     SAN MIGUEL — parque frente al mar, sol, cometas y áreas verdes
     ========================================================= */
  parque: {
    nombre: "Parque",
    cielo: [[0, "#2f8fd6"], [0.5, "#6cc4ec"], [0.82, "#bfe8f7"], [1, "#e8f6c9"]],
    suelo: { cara: "#8a6a48", borde: "#5ec46a", tierra: "#5f452e", plataforma: "#9aa7c7", plataformaBorde: "#d8e2ff" },
    acento: "#4ade80",
    bichos: ["paloma", "colador", "pecosa", "cometa", "capas", "chismosa", "cono"],
    nombresBichos: [
      "La Paloma que Quiere Censar a Todo el Mundo",
      "El Colador que Confunde el Proceso con lo que Queda",
      "La Cara Pecosa a la que se le Pierde un Muestreo",
      "La Cometa que Cree que sin Azar Nada Representa",
      "La Torta de Capas que Dice Estrato y Piensa Conglomerado",
      "La Chismosa que no Sabe que Ella es la Informante",
      "El Cono que le Echa la Culpa al Encuestador",
    ],
    andares: ["patrulla", "veloz", "salta", "vuela", "guardia", "guardia", "patrulla"],
    jefe: "combi",
    nombreJefe: "La Combi Polietápica",

    fondo(ctx, cam, t) {
      // sol
      ctx.fillStyle = "rgba(255,231,150,.95)";
      ctx.beginPath(); ctx.arc(690, 92, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,231,150,.18)";
      ctx.beginPath(); ctx.arc(690, 92, 54, 0, Math.PI * 2); ctx.fill();
      // mar al fondo
      ctx.fillStyle = "#2f8fd6";
      ctx.fillRect(0, 296, CFG.ANCHO_VISTA, 30);
      // cometas en el cielo
      repetir(ctx, cam, 340, 0.15, (x, i) => {
        const cy = 70 + ((i * 53) % 90) + Math.sin(t / 40 + i) * 8;
        const cx = x + 120;
        ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80"][i % 3];
        ctx.beginPath();
        ctx.moveTo(cx, cy - 10); ctx.lineTo(cx + 10, cy); ctx.lineTo(cx, cy + 12); ctx.lineTo(cx - 10, cy);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(cx, cy + 12); ctx.quadraticCurveTo(cx - 14, cy + 34, cx + 4, cy + 52); ctx.stroke();
      });
      // edificios del malecón
      repetir(ctx, cam, 200, 0.45, (x, i) => {
        const alto = 90 + ((i * 37) % 60);
        ctx.fillStyle = ["#e8e2d2", "#f4d9c0", "#dce6ef"][i % 3];
        ctx.fillRect(x + 24, 326 - alto, 96, alto);
        ctx.fillStyle = "rgba(90,110,130,.55)";
        for (let fy = 326 - alto + 12; fy < 316; fy += 20)
          for (let fx = x + 34; fx < x + 112; fx += 20) ctx.fillRect(fx, fy, 10, 12);
        ctx.fillStyle = "#c9553f";
        ctx.fillRect(x + 20, 326 - alto - 8, 104, 8);
      });
      // arboleda del parque
      repetir(ctx, cam, 150, 0.68, (x, i) => {
        const bx = x + 40, by = 350 - (i % 2) * 8;
        ctx.fillStyle = "#6b4a2c"; ctx.fillRect(bx + 12, by, 8, 34);
        ctx.fillStyle = i % 2 ? "#3f9d55" : "#4fbb63";
        ctx.beginPath(); ctx.arc(bx + 16, by - 6, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.15)";
        ctx.beginPath(); ctx.arc(bx + 9, by - 13, 9, 0, Math.PI * 2); ctx.fill();
      });
    },

    clima(ctx, t) {
      // hojitas y destellos que cruzan la pantalla
      for (let i = 0; i < 22; i++) {
        const x = (i * 191 - t * 1.4) % 860 - 30;
        const y = 60 + ((i * 83) % 300) + Math.sin(t / 30 + i) * 14;
        ctx.fillStyle = i % 3 ? "rgba(120,220,140,.55)" : "rgba(255,240,170,.65)";
        ctx.fillRect(x, y, 5, 4);
      }
    },
  },

  /* =========================================================
     PUEBLO LIBRE — plaza colonial al mediodía, casonas y palmeras
     ========================================================= */
  plaza: {
    nombre: "Plaza",
    cielo: [[0, "#5fb2e8"], [0.55, "#9ad6f2"], [0.85, "#ffe9c2"], [1, "#f7d9a0"]],
    suelo: { cara: "#c9a877", borde: "#e8cfa0", tierra: "#8f7448", plataforma: "#b8543f", plataformaBorde: "#e08f74" },
    acento: "#ff9f45",
    bichos: ["lupa", "cuadro", "farol", "gaseosa", "carnet", "paloma", "cuy"],
    nombresBichos: [
      "La Lupa que Busca la Variable",
      "El Cuadro Mal Llenado",
      "El Farol que Cree que Cero es Nada",
      "La Gaseosa que se Cree Continua",
      "El Carnet que Finge Ser Número",
      "La Paloma que Confunde Muestra con Población",
      "El Cuy que no Sabe su Edad",
    ],
    andares: ["vuela", "guardia", "patrulla", "salta", "veloz", "vuela", "patrulla"],
    jefe: "torito",
    nombreJefe: "El Torito de las Escalas",

    fondo(ctx, cam, t) {
      // sol de mediodía bien alto
      ctx.fillStyle = "rgba(255,244,200,.95)";
      ctx.beginPath(); ctx.arc(120, 62, 30, 0, Math.PI * 2); ctx.fill();
      // cerros secos al fondo
      for (let i = 0; i < 10; i++) {
        const hx = i * 300 - (cam * 0.2) % 3000;
        ctx.fillStyle = "#c2a882";
        ctx.beginPath();
        ctx.moveTo(hx, 330); ctx.lineTo(hx + 130, 214); ctx.lineTo(hx + 260, 330);
        ctx.closePath(); ctx.fill();
      }
      // casonas coloniales con balcones y teja
      repetir(ctx, cam, 210, 0.45, (x, i) => {
        const alto = 110 + ((i * 41) % 46);
        const cuerpo = ["#f4e7d2", "#f2d6b8", "#e8dcc0"][i % 3];
        ctx.fillStyle = cuerpo;
        ctx.fillRect(x + 20, 330 - alto, 118, alto);
        ctx.fillStyle = "#a8452c";                       // techo de teja
        ctx.fillRect(x + 12, 330 - alto - 12, 134, 12);
        ctx.fillStyle = "#7a5c3a";                       // balcón de madera
        ctx.fillRect(x + 36, 330 - alto + 30, 86, 26);
        ctx.fillStyle = "#3d2c1a";
        for (let bx = x + 40; bx < x + 118; bx += 10) ctx.fillRect(bx, 330 - alto + 34, 4, 18);
        ctx.fillStyle = "#5b7d99";                       // portón
        ctx.fillRect(x + 62, 330 - 42, 34, 42);
      });
      // palmeras de la plaza
      repetir(ctx, cam, 160, 0.66, (x, i) => {
        const px = x + 50, py = 352 - (i % 2) * 6;
        ctx.fillStyle = "#8a6a3f";
        ctx.fillRect(px + 8, py - 46, 7, 46);
        ctx.fillStyle = i % 2 ? "#3f9d55" : "#4fbb63";
        for (let k = -2; k <= 2; k++) {
          ctx.beginPath();
          ctx.ellipse(px + 11 + k * 13, py - 50, 15, 6, k * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      // banderitas de fiesta cruzando la plaza
      repetir(ctx, cam, 240, 0.55, (x) => {
        ctx.strokeStyle = "rgba(60,40,20,.5)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 150); ctx.quadraticCurveTo(x + 120, 178, x + 240, 150); ctx.stroke();
        for (let k = 1; k < 8; k++) {
          const bx = x + k * 30, by = 150 + Math.sin((k / 8) * Math.PI) * 26;
          ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80", "#38bdf8"][k % 4];
          ctx.beginPath();
          ctx.moveTo(bx, by); ctx.lineTo(bx + 9, by); ctx.lineTo(bx + 4, by + 12);
          ctx.closePath(); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // polvillo dorado flotando en el aire caliente
      for (let i = 0; i < 26; i++) {
        const x = (i * 173 + t * 0.6) % 860 - 30;
        const y = 90 + ((i * 97) % 280) + Math.sin(t / 40 + i) * 10;
        ctx.fillStyle = "rgba(255,226,160,.55)";
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  /* =========================================================
     JESÚS MARÍA — Campo de Marte por la tarde: jacarandás en flor,
     las torres de la Residencial San Felipe y jardines geométricos
     ========================================================= */
  campo: {
    nombre: "Campo",
    cielo: [[0, "#3d5a9e"], [0.42, "#7f8fd0"], [0.78, "#e2a6c8"], [1, "#ffd9b0"]],
    suelo: { cara: "#6f8f4a", borde: "#9ed46b", tierra: "#4a5b30", plataforma: "#8f7bbd", plataformaBorde: "#c9b6ef" },
    acento: "#c084fc",
    bichos: ["flor", "banca", "ardilla"],
    nombresBichos: ["La Flor sin Título", "La Banca Descuadrada", "La Ardilla del Pastel"],
    jefe: "monumento",
    nombreJefe: "El Monumento sin Leyenda",

    fondo(ctx, cam, t) {
      // sol bajo de la tarde
      ctx.fillStyle = "rgba(255,214,170,.95)";
      ctx.beginPath(); ctx.arc(610, 150, 38, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,196,150,.16)";
      ctx.beginPath(); ctx.arc(610, 150, 66, 0, Math.PI * 2); ctx.fill();

      // torres de la Residencial San Felipe: bloques altos y parejos
      repetir(ctx, cam, 260, 0.32, (x, i) => {
        const alto = 150 + ((i * 53) % 70);
        ctx.fillStyle = ["#b9b0a4", "#a8a396", "#c6bcae"][i % 3];
        ctx.fillRect(x + 30, 330 - alto, 78, alto);
        // ventanas en rejilla, algunas ya encendidas
        for (let fy = 330 - alto + 14; fy < 318; fy += 18) {
          for (let fx = x + 38; fx < x + 102; fx += 16) {
            const encendida = ((fx + fy + i * 7) % 5) === 0;
            ctx.fillStyle = encendida ? "rgba(255,214,140,.9)" : "rgba(70,80,96,.6)";
            ctx.fillRect(fx, fy, 9, 11);
          }
        }
      });

      // jacarandás en flor: copa morada y tronco delgado
      repetir(ctx, cam, 145, 0.66, (x, i) => {
        const bx = x + 36, by = 352 - (i % 2) * 10;
        ctx.fillStyle = "#5b4630"; ctx.fillRect(bx + 13, by - 34, 6, 34);
        ctx.fillStyle = i % 2 ? "#8b5cf6" : "#a678f0";
        ctx.beginPath(); ctx.arc(bx + 16, by - 42, 20, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 3, by - 34, 13, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 29, by - 34, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.16)";
        ctx.beginPath(); ctx.arc(bx + 9, by - 50, 8, 0, Math.PI * 2); ctx.fill();
      });

      // jardines geométricos del parque, en franjas horizontales
      repetir(ctx, cam, 96, 0.82, (x, i) => {
        ctx.fillStyle = ["#e05f8f", "#ffd166", "#f2f6ff"][i % 3];
        for (let k = 0; k < 4; k++) ctx.fillRect(x + 10 + k * 18, 362 - (i % 2) * 4, 9, 5);
        ctx.fillStyle = "#4c6b33";
        ctx.fillRect(x + 6, 368 - (i % 2) * 4, 82, 4);
      });
    },

    clima(ctx, t) {
      // pétalos de jacarandá cayendo en diagonal
      for (let i = 0; i < 24; i++) {
        const x = (i * 167 - t * 0.9) % 860 - 30;
        const y = (50 + i * 89 + t * 0.7) % 380;
        ctx.fillStyle = i % 4 ? "rgba(168,120,240,.6)" : "rgba(255,214,180,.65)";
        ctx.fillRect(x, y, 4, 6);
      }
    },
  },

  /* =========================================================
     LINCE — feria de noche: carpa de circo, rueda de la fortuna,
     guirnaldas de focos y confeti en el aire
     ========================================================= */
  feria: {
    nombre: "Feria",
    cielo: [[0, "#140d2e"], [0.45, "#2b1b58"], [0.8, "#5b2a72"], [1, "#a3486b"]],
    suelo: { cara: "#7a4a8f", borde: "#c98adf", tierra: "#3f2455", plataforma: "#e0b23c", plataformaBorde: "#ffe28a" },
    acento: "#ffd166",
    bichos: ["globo", "diana", "algodon"],
    nombresBichos: ["El Globo Asimétrico", "La Diana Bimodal", "El Algodón de Barras"],
    jefe: "payaso",
    nombreJefe: "El Payaso de un Solo Plano",

    fondo(ctx, cam, t) {
      // luna y estrellas
      ctx.fillStyle = "rgba(255,247,214,.95)";
      ctx.beginPath(); ctx.arc(690, 74, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1b1240";
      ctx.beginPath(); ctx.arc(700, 66, 22, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 40; i++) {
        const x = (i * 197 - (cam * 0.05)) % 900 - 20;
        const y = 20 + ((i * 71) % 200);
        const brillo = 0.35 + 0.45 * Math.abs(Math.sin(t / 30 + i));
        ctx.fillStyle = `rgba(255,255,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }

      // rueda de la fortuna al fondo
      repetir(ctx, cam, 520, 0.22, (x) => {
        const cx = x + 150, cy = 208, r = 72;
        ctx.strokeStyle = "rgba(255,209,102,.75)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2 + t / 120;
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke();
          ctx.fillStyle = ["#ff5470", "#ffd166", "#4ade80", "#38bdf8"][k % 4];
          ctx.fillRect(cx + Math.cos(a) * r - 5, cy + Math.sin(a) * r - 5, 10, 10);
        }
        ctx.strokeStyle = "rgba(200,160,90,.6)";
        ctx.beginPath(); ctx.moveTo(cx - 26, 330); ctx.lineTo(cx, cy);
        ctx.lineTo(cx + 26, 330); ctx.stroke();
      });

      // carpas de circo a rayas
      repetir(ctx, cam, 230, 0.48, (x, i) => {
        const bx = x + 30, base = 330, alto = 96 + ((i * 29) % 26);
        ctx.fillStyle = i % 2 ? "#d94f6b" : "#e0396b";
        ctx.beginPath();
        ctx.moveTo(bx + 62, base - alto - 26);
        ctx.lineTo(bx + 124, base); ctx.lineTo(bx, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,245,225,.85)";
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(bx + 62, base - alto - 26);
          ctx.lineTo(bx + 20 + k * 34, base); ctx.lineTo(bx + 32 + k * 34, base);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = "#ffd166";
        ctx.beginPath(); ctx.arc(bx + 62, base - alto - 30, 5, 0, Math.PI * 2); ctx.fill();
      });

      // guirnaldas de focos cruzando la feria
      repetir(ctx, cam, 250, 0.7, (x) => {
        ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 172); ctx.quadraticCurveTo(x + 125, 214, x + 250, 172); ctx.stroke();
        for (let k = 1; k < 9; k++) {
          const p = k / 9;
          const fx = x + 250 * p;
          const fy = 172 + Math.sin(p * Math.PI) * 40;
          const on = ((k + Math.floor(t / 18)) % 3) !== 0;
          ctx.fillStyle = on ? ["#ffd166", "#ff8fab", "#8ef2c0"][k % 3] : "rgba(120,110,150,.5)";
          ctx.beginPath(); ctx.arc(fx, fy, 3.5, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // confeti cayendo y girando
      for (let i = 0; i < 30; i++) {
        const x = (i * 149 + Math.sin(t / 40 + i) * 22) % 860 - 20;
        const y = (i * 73 + t * 1.1) % 400;
        ctx.fillStyle = ["rgba(255,209,102,.75)", "rgba(255,143,171,.75)", "rgba(142,242,192,.7)", "rgba(139,180,255,.7)"][i % 4];
        const ancho = 3 + (i % 2) * 2;
        ctx.fillRect(x, y, ancho, 5);
      }
    },
  },

  /* =========================================================
     SAN ISIDRO — el distrito financiero al mediodía: torres de
     vidrio, los olivos del Olivar y garúa fina de Lima
     ========================================================= */
  torres: {
    nombre: "Torres",
    cielo: [[0, "#8fa8c4"], [0.45, "#b6c8db"], [0.8, "#d8e3ec"], [1, "#eef3f7"]],
    suelo: { cara: "#8d99a6", borde: "#5f8f52", tierra: "#5b6470", plataforma: "#3f6f9e", plataformaBorde: "#8fc4ea" },
    acento: "#2f7fc4",
    bichos: ["maletin", "corbata", "cafe"],
    nombresBichos: ["El Maletín Redondeado", "La Corbata sin Unidad", "El Café Acumulado"],
    jefe: "ejecutivo",
    nombreJefe: "El Ejecutivo de los Tallos",

    fondo(ctx, cam, t) {
      // sol tapado por la garúa limeña
      ctx.fillStyle = "rgba(255,255,240,.45)";
      ctx.beginPath(); ctx.arc(560, 88, 40, 0, Math.PI * 2); ctx.fill();

      // torres de vidrio, altas y de distinto tono
      repetir(ctx, cam, 190, 0.3, (x, i) => {
        const alto = 170 + ((i * 61) % 90);
        const tono = ["#6f8ba8", "#7e99b4", "#607d9b"][i % 3];
        ctx.fillStyle = tono;
        ctx.fillRect(x + 24, 330 - alto, 92, alto);
        for (let fy = 330 - alto + 10; fy < 322; fy += 14) {
          ctx.fillStyle = "rgba(200,226,245,.55)";
          ctx.fillRect(x + 30, fy, 80, 7);
        }
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.fillRect(x + 30, 330 - alto, 18, alto);
        ctx.fillStyle = "#4a5b6b";
        ctx.fillRect(x + 68, 330 - alto - 18, 3, 18);
      });

      // torres bajas de segunda fila
      repetir(ctx, cam, 120, 0.5, (x, i) => {
        const alto = 70 + ((i * 37) % 40);
        ctx.fillStyle = ["#93a7ba", "#a4b5c5"][i % 2];
        ctx.fillRect(x + 14, 330 - alto, 62, alto);
        ctx.fillStyle = "rgba(70,90,110,.45)";
        for (let fy = 330 - alto + 8; fy < 324; fy += 12)
          for (let fx = x + 20; fx < x + 70; fx += 12) ctx.fillRect(fx, fy, 7, 7);
      });

      // los olivos del Olivar
      repetir(ctx, cam, 132, 0.7, (x, i) => {
        const bx = x + 40, by = 354 - (i % 2) * 8;
        ctx.fillStyle = "#6b5a3f"; ctx.fillRect(bx + 12, by - 30, 7, 30);
        ctx.fillStyle = i % 2 ? "#6f9a5c" : "#7fae6a";
        ctx.beginPath(); ctx.ellipse(bx + 15, by - 38, 22, 15, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.18)";
        ctx.beginPath(); ctx.ellipse(bx + 8, by - 43, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
      });
    },

    clima(ctx, t) {
      // garúa fina: hilitos verticales muy tenues
      for (let i = 0; i < 34; i++) {
        const x = (i * 131 - t * 0.5) % 860 - 20;
        const y = (i * 97 + t * 2.6) % 400;
        ctx.fillStyle = "rgba(226,238,248,.35)";
        ctx.fillRect(x, y, 1, 9);
      }
    },
  },

  /* =========================================================
     MIRAFLORES — el malecón al atardecer: acantilado sobre el
     Pacífico, parapentes en el cielo y el sol metiéndose al mar
     ========================================================= */
  acantilado: {
    nombre: "Acantilado",
    cielo: [[0, "#1f3a6e"], [0.4, "#5a6fae"], [0.72, "#e8896b"], [1, "#ffd39b"]],
    suelo: { cara: "#9a7f5e", borde: "#7fae5c", tierra: "#6b563c", plataforma: "#2f7fc4", plataformaBorde: "#93cdf2" },
    acento: "#ff9f45",
    bichos: ["parapente", "tabla", "cangrejo"],
    nombresBichos: ["El Parapente sin Cerrar", "La Tabla Despegada", "El Cangrejo de las Marcas"],
    jefe: "gato",
    nombreJefe: "El Gato Superpuesto",

    fondo(ctx, cam, t) {
      // sol metiéndose al mar
      ctx.fillStyle = "rgba(255,214,140,.95)";
      ctx.beginPath(); ctx.arc(600, 240, 44, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,180,120,.20)";
      ctx.beginPath(); ctx.arc(600, 240, 74, 0, Math.PI * 2); ctx.fill();

      // el Pacífico, con el reflejo del sol
      ctx.fillStyle = "#274a80";
      ctx.fillRect(0, 258, CFG.ANCHO_VISTA, 76);
      for (let i = 0; i < 30; i++) {
        const x = (i * 61 - (cam * 0.08)) % 880 - 30;
        const y = 268 + ((i * 23) % 56);
        const cerca = Math.abs(x - 600) < 110;
        ctx.fillStyle = cerca ? "rgba(255,214,150,.45)" : "rgba(255,255,255,.16)";
        ctx.fillRect(x, y, 18, 2);
      }

      // parapentes cruzando el cielo
      repetir(ctx, cam, 300, 0.12, (x, i) => {
        const px = x + 90;
        const py = 80 + ((i * 47) % 70) + Math.sin(t / 50 + i) * 10;
        ctx.fillStyle = ["#e0562f", "#ffd166", "#4ade80"][i % 3];
        ctx.beginPath();
        ctx.moveTo(px - 22, py); ctx.quadraticCurveTo(px, py - 14, px + 22, py);
        ctx.quadraticCurveTo(px, py + 5, px - 22, py);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - 14, py + 2); ctx.lineTo(px, py + 18);
        ctx.moveTo(px + 14, py + 2); ctx.lineTo(px, py + 18); ctx.stroke();
        ctx.fillStyle = "#2f3a56";
        ctx.fillRect(px - 3, py + 18, 6, 8);
      });

      // edificios del malecón, en el borde del acantilado
      repetir(ctx, cam, 165, 0.42, (x, i) => {
        const alto = 96 + ((i * 43) % 54);
        ctx.fillStyle = ["#e6ddd0", "#d8cfc2", "#efe6da"][i % 3];
        ctx.fillRect(x + 18, 334 - alto, 74, alto);
        ctx.fillStyle = "rgba(90,110,140,.5)";
        for (let fy = 334 - alto + 10; fy < 328; fy += 15)
          for (let fx = x + 24; fx < x + 86; fx += 14) ctx.fillRect(fx, fy, 8, 9);
        ctx.fillStyle = "rgba(255,200,150,.5)";
        ctx.fillRect(x + 18, 334 - alto, 74, 4);
      });

      // la baranda del malecón y el pasto del borde
      repetir(ctx, cam, 64, 0.72, (x) => {
        ctx.fillStyle = "#5f7a4a";
        ctx.fillRect(x, 356, 64, 8);
        ctx.strokeStyle = "rgba(240,240,235,.55)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, 348); ctx.lineTo(x + 64, 348); ctx.stroke();
        ctx.fillStyle = "rgba(240,240,235,.55)";
        ctx.fillRect(x + 8, 348, 3, 10);
        ctx.fillRect(x + 44, 348, 3, 10);
      });
    },

    clima(ctx, t) {
      // brisa del mar: motitas claras cruzando en horizontal
      for (let i = 0; i < 22; i++) {
        const x = (i * 179 - t * 2.2) % 900 - 30;
        const y = 70 + ((i * 89) % 260) + Math.sin(t / 26 + i) * 6;
        ctx.fillStyle = "rgba(255,236,210,.4)";
        ctx.fillRect(x, y, 9, 1);
      }
    },
  },
  barranco: {
    nombre: "Barranco",
    cielo: [[0, "#160f33"], [0.4, "#33205c"], [0.75, "#7a3f76"], [1, "#c9705f"]],
    suelo: { cara: "#7b6b8f", borde: "#c9a4d6", tierra: "#3d3350", plataforma: "#e07a3f", plataformaBorde: "#ffbc82" },
    acento: "#ff8fab",
    bichos: ["guitarra", "aerosol", "cajon"],
    nombresBichos: ["La Guitarra de Chabuca", "El Aerosol de la Bajada", "El Cajón al Revés"],
    jefe: "bohemio",
    nombreJefe: "El Bohemio del Puente",

    fondo(ctx, cam, t) {
      // luna llena sobre el mar
      ctx.fillStyle = "rgba(255,246,222,.92)";
      ctx.beginPath(); ctx.arc(650, 84, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,230,190,.14)";
      ctx.beginPath(); ctx.arc(650, 84, 52, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 34; i++) {
        const x = (i * 173 - (cam * 0.04)) % 900 - 20;
        const y = 18 + ((i * 67) % 170);
        ctx.fillStyle = `rgba(255,255,255,${(0.3 + 0.4 * Math.abs(Math.sin(t / 34 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }

      // el mar al fondo, con el reflejo de la luna
      ctx.fillStyle = "#1d2b52";
      ctx.fillRect(0, 250, CFG.ANCHO_VISTA, 52);
      for (let i = 0; i < 24; i++) {
        const x = (i * 71 - (cam * 0.07)) % 880 - 30;
        const y = 258 + ((i * 19) % 38);
        ctx.fillStyle = Math.abs(x - 650) < 90 ? "rgba(255,240,200,.4)" : "rgba(255,255,255,.12)";
        ctx.fillRect(x, y, 14, 2);
      }

      // el Puente de los Suspiros, en silueta
      repetir(ctx, cam, 430, 0.26, (x) => {
        const bx = x + 60, base = 302;
        ctx.fillStyle = "#2c2140";
        ctx.fillRect(bx, base - 8, 150, 10);
        // arco
        ctx.beginPath();
        ctx.moveTo(bx + 30, base + 2);
        ctx.quadraticCurveTo(bx + 75, base - 34, bx + 120, base + 2);
        ctx.lineTo(bx + 120, base + 26); ctx.lineTo(bx + 30, base + 26);
        ctx.closePath(); ctx.fill();
        // barandas
        ctx.fillStyle = "#3d2f56";
        for (let k = 0; k < 10; k++) ctx.fillRect(bx + 6 + k * 15, base - 22, 3, 14);
        ctx.fillRect(bx, base - 24, 150, 3);
        // farolitos
        ctx.fillStyle = "rgba(255,209,120,.9)";
        ctx.beginPath(); ctx.arc(bx + 8, base - 30, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 142, base - 30, 3.5, 0, Math.PI * 2); ctx.fill();
      });

      // casonas de colores con murales
      repetir(ctx, cam, 158, 0.48, (x, i) => {
        const alto = 104 + ((i * 47) % 44);
        const cuerpo = ["#e0568f", "#f0a03c", "#4fb0a8", "#8f6fd0"][i % 4];
        ctx.fillStyle = cuerpo;
        ctx.fillRect(x + 16, 334 - alto, 78, alto);
        // teja
        ctx.fillStyle = "#8f3b2c";
        ctx.fillRect(x + 10, 334 - alto - 9, 90, 9);
        // ventanas encendidas
        ctx.fillStyle = "rgba(255,220,150,.85)";
        for (let fy = 334 - alto + 16; fy < 322; fy += 22)
          for (let fx = x + 24; fx < x + 86; fx += 22) ctx.fillRect(fx, fy, 11, 13);
        // mural en la pared
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.beginPath(); ctx.arc(x + 55, 334 - 30, 13, 0, Math.PI * 2); ctx.fill();
      });

      // guirnaldas de foquitos sobre la bajada
      repetir(ctx, cam, 220, 0.72, (x) => {
        ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 190); ctx.quadraticCurveTo(x + 110, 228, x + 220, 190); ctx.stroke();
        for (let k = 1; k < 8; k++) {
          const p = k / 8;
          const fx = x + 220 * p, fy = 190 + Math.sin(p * Math.PI) * 36;
          ctx.fillStyle = ["#ffd166", "#ff8fab", "#8ef2c0", "#9fc4ff"][k % 4];
          ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // luciérnagas tibias flotando entre las casonas
      for (let i = 0; i < 20; i++) {
        const x = (i * 157 + Math.sin(t / 50 + i) * 30) % 880 - 20;
        const y = 120 + ((i * 83) % 230) + Math.cos(t / 38 + i) * 12;
        const brillo = 0.25 + 0.5 * Math.abs(Math.sin(t / 22 + i * 1.7));
        ctx.fillStyle = `rgba(255,214,140,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },
  muelle: {
    nombre: "Chorrillos",
    cielo: [[0, "#1d3a5c"], [0.34, "#4a6c96"], [0.7, "#e8a06a"], [1, "#ffd9a0"]],
    suelo: { cara: "#8a6a48", borde: "#c49a68", tierra: "#4a3826", plataforma: "#5b4630", plataformaBorde: "#e0a03c" },
    acento: "#ffb04a",
    bichos: ["bote", "red", "pelicano"],
    nombresBichos: ["El Bote de la Herradura", "La Red de un Solo Eje", "El Pelícano de Villa"],
    jefe: "pescador",
    nombreJefe: "El Pescador sin Prioridad",

    fondo(ctx, cam, t) {
      // el sol saliendo, todavía bajo y anaranjado
      ctx.fillStyle = "rgba(255,214,140,.16)";
      ctx.beginPath(); ctx.arc(178, 206, 76, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,196,110,.95)";
      ctx.beginPath(); ctx.arc(178, 206, 38, 0, Math.PI * 2); ctx.fill();

      // el Morro Solar en silueta, con la cruz en la cumbre
      repetir(ctx, cam, 620, 0.16, (x) => {
        const bx = x + 380;
        ctx.fillStyle = "#3b4d6b";
        ctx.beginPath();
        ctx.moveTo(bx - 160, 262);
        ctx.lineTo(bx - 44, 148);
        ctx.lineTo(bx + 12, 170);
        ctx.lineTo(bx + 126, 262);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#2c3a52";
        ctx.fillRect(bx - 46, 126, 5, 24);
        ctx.fillRect(bx - 54, 134, 21, 4);
      });

      // el mar, con el camino del sol encima
      ctx.fillStyle = "#2f5b78";
      ctx.fillRect(0, 258, CFG.ANCHO_VISTA, 48);
      for (let i = 0; i < 28; i++) {
        const x = (i * 63 - (cam * 0.08)) % 880 - 30;
        const y = 264 + ((i * 23) % 38);
        ctx.fillStyle = Math.abs(x - 178) < 100 ? "rgba(255,206,140,.5)" : "rgba(255,255,255,.13)";
        ctx.fillRect(x, y, 13, 2);
      }

      // botes amarrados, meciéndose con el oleaje
      repetir(ctx, cam, 196, 0.4, (x, i) => {
        const bx = x + 28, mece = Math.sin(t / 26 + i) * 2.5;
        ctx.fillStyle = "#5b4630";
        ctx.fillRect(bx + 20, 246 + mece, 3, 26);
        ctx.fillStyle = "rgba(255,250,240,.9)";
        ctx.beginPath();
        ctx.moveTo(bx + 23, 246 + mece);
        ctx.lineTo(bx + 44, 262 + mece);
        ctx.lineTo(bx + 23, 268 + mece);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = ["#c9553f", "#e0a03c", "#4f8fa8", "#d8d2c4"][i % 4];
        ctx.beginPath();
        ctx.moveTo(bx, 270 + mece);
        ctx.lineTo(bx + 54, 270 + mece);
        ctx.lineTo(bx + 44, 282 + mece);
        ctx.lineTo(bx + 10, 282 + mece);
        ctx.closePath(); ctx.fill();
      });

      // el muelle de madera, adelante, con las cajas de pescado apiladas encima
      repetir(ctx, cam, 132, 0.66, (x) => {
        ctx.fillStyle = "#6b5236";
        ctx.fillRect(x + 12, 336, 108, 7);
        ctx.fillStyle = "#5a4229";
        for (let k = 0; k < 4; k++) ctx.fillRect(x + 20 + k * 30, 343, 6, 41);
        ctx.fillStyle = "#a8b8c4"; ctx.fillRect(x + 70, 320, 24, 16);
        ctx.fillStyle = "#8a9aa8"; ctx.fillRect(x + 75, 306, 20, 14);
      });

      // pelícanos cruzando en fila, esperando su turno
      repetir(ctx, cam, 340, 0.9, (x, i) => {
        const y = 94 + ((i * 37) % 46) + Math.sin(t / 30 + i) * 5;
        ctx.strokeStyle = "rgba(40,52,70,.55)"; ctx.lineWidth = 2;
        for (let k = 0; k < 3; k++) {
          const px = x + k * 28, py = y + k * 9;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.quadraticCurveTo(px + 7, py - 6, px + 14, py);
          ctx.stroke();
        }
      });
    },

    clima(ctx, t) {
      // salpicadura salada: la reventazón levanta gotitas contra el muelle
      for (let i = 0; i < 22; i++) {
        const ciclo = (t / 2 + i * 17) % 120;
        const x = (i * 137) % 880 - 20;
        const y = 300 - ciclo * 0.9;
        const alfa = Math.max(0, 0.42 - ciclo / 290);
        ctx.fillStyle = `rgba(226,240,250,${alfa.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 3);
      }
    },
  },

  /* =========================================================
     VILLA EL SALVADOR — mediodía en los arenales. El distrito se
     planificó desde el primer día en grupos residenciales: cada
     manzana de casitas rodea una plaza que queda justo AL CENTRO.
     Al fondo, las dunas del Lomo de Corvina, las torres de alta
     tensión y los talleres del parque industrial.
     ========================================================= */
  arenal: {
    nombre: "Villa El Salvador",
    cielo: [[0, "#4a8fc4"], [0.42, "#8fc0dd"], [0.78, "#e8d3a8"], [1, "#f0dcb4"]],
    suelo: { cara: "#c9a86a", borde: "#e8d09a", tierra: "#8a6f42", plataforma: "#5f5348", plataformaBorde: "#e8823c" },
    acento: "#e8823c",
    bichos: ["carretilla", "ladrillo", "casco"],
    nombresBichos: ["La Carretilla Desnivelada", "El Ladrillo sin Peso", "El Casco Desordenado"],
    jefe: "capataz",
    nombreJefe: "El Capataz del Grupo Residencial",

    fondo(ctx, cam, t) {
      // el sol del mediodía, blanco y sin piedad
      ctx.fillStyle = "rgba(255,250,225,.20)";
      ctx.beginPath(); ctx.arc(600, 66, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,238,.95)";
      ctx.beginPath(); ctx.arc(600, 66, 30, 0, Math.PI * 2); ctx.fill();

      // las dunas del Lomo de Corvina, una detrás de otra
      repetir(ctx, cam, 520, 0.14, (x) => {
        ctx.fillStyle = "#c2a173";
        ctx.beginPath();
        ctx.moveTo(x - 60, 300);
        ctx.quadraticCurveTo(x + 130, 176, x + 330, 300);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 380, 0.24, (x) => {
        ctx.fillStyle = "#d4b585";
        ctx.beginPath();
        ctx.moveTo(x - 40, 308);
        ctx.quadraticCurveTo(x + 100, 216, x + 250, 308);
        ctx.closePath(); ctx.fill();
      });

      // torres de alta tensión cruzando el arenal
      repetir(ctx, cam, 300, 0.36, (x) => {
        const bx = x + 40, base = 306, alto = 118;
        ctx.strokeStyle = "#6b6357"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx - 14, base); ctx.lineTo(bx, base - alto);
        ctx.moveTo(bx + 14, base); ctx.lineTo(bx, base - alto);
        for (let k = 1; k <= 4; k++) {
          const y = base - (alto / 5) * k, w = 13 - k * 2.4;
          ctx.moveTo(bx - w, y); ctx.lineTo(bx + w, y);
        }
        ctx.moveTo(bx - 22, base - alto + 16); ctx.lineTo(bx + 22, base - alto + 16);
        ctx.stroke();
        // los cables colgando hacia la siguiente torre
        ctx.strokeStyle = "rgba(70,66,58,.55)";
        ctx.beginPath();
        ctx.moveTo(bx + 22, base - alto + 16);
        ctx.quadraticCurveTo(bx + 150, base - alto + 46, bx + 300 - 22, base - alto + 16);
        ctx.stroke();
      });

      // los grupos residenciales, lejos y lavados por el calor: dos manzanas
      // de casitas bajas y, entre ellas, la loza deportiva con su arquito, su
      // arbolito y el mástil. Ese centro es el que el nivel entero anda buscando.
      repetir(ctx, cam, 232, 0.42, (x, i) => {
        const bx = x + 8, base = 318;
        const tonos = ["#dcd2c0", "#d8c6ae", "#ccd2d4", "#e2d6c0"];
        const casita = (cx, alto, tono) => {
          ctx.fillStyle = tono;
          ctx.fillRect(cx, base - alto, 28, alto);
          ctx.fillStyle = "rgba(120,110,90,.28)";             // el techo plano
          ctx.fillRect(cx, base - alto, 28, 3);
          ctx.fillStyle = "rgba(110,135,150,.38)";            // ventanitas
          ctx.fillRect(cx + 5, base - alto + 9, 7, 8);
          ctx.fillRect(cx + 16, base - alto + 9, 7, 8);
          ctx.fillStyle = "rgba(120,100,70,.45)";             // puerta
          ctx.fillRect(cx + 11, base - 11, 7, 11);
        };
        casita(bx, 30 + ((i * 17) % 12), tonos[i % 4]);
        casita(bx + 30, 27 + ((i * 23) % 13), tonos[(i + 2) % 4]);

        // la loza deportiva: en Villa cada grupo tiene la suya, al centro
        ctx.fillStyle = "rgba(214,196,166,.85)";
        ctx.fillRect(bx + 66, base - 4, 88, 4);
        ctx.strokeStyle = "rgba(150,140,120,.7)"; ctx.lineWidth = 2;   // el arquito
        ctx.beginPath();
        ctx.moveTo(bx + 78, base - 4); ctx.lineTo(bx + 78, base - 20);
        ctx.lineTo(bx + 98, base - 20); ctx.lineTo(bx + 98, base - 4);
        ctx.stroke();
        ctx.fillStyle = "#7d6a48";                            // el tronco
        ctx.fillRect(bx + 118, base - 20, 3, 20);
        ctx.fillStyle = "#8aa063";                            // la copa del árbol
        ctx.beginPath(); ctx.arc(bx + 119, base - 26, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#9aa0a6";                            // el mástil
        ctx.fillRect(bx + 146, base - 42, 2, 42);
        ctx.fillStyle = "#e8823c";
        ctx.fillRect(bx + 148, base - 42, 12, 7);

        casita(bx + 160, 29 + ((i * 19) % 12), tonos[(i + 1) % 4]);
        casita(bx + 190, 32 + ((i * 13) % 11), tonos[(i + 3) % 4]);
      });

      // los talleres del parque industrial, espaciados, con techo de calamina
      repetir(ctx, cam, 262, 0.56, (x, i) => {
        const bx = x + 26, alto = 70 + ((i * 29) % 30), base = 338;
        ctx.fillStyle = ["#c9bda6", "#d4b88f", "#b9c2c2", "#dcc39c"][i % 4];
        ctx.fillRect(bx, base - alto, 108, alto);
        // techo de calamina en dientes de sierra
        ctx.fillStyle = "#7c838b";
        for (let k = 0; k < 6; k++) {
          ctx.beginPath();
          ctx.moveTo(bx + k * 18, base - alto);
          ctx.lineTo(bx + k * 18 + 9, base - alto - 12);
          ctx.lineTo(bx + k * 18 + 18, base - alto);
          ctx.closePath(); ctx.fill();
        }
        // el portón del taller, sus ventanitas y el letrero
        ctx.fillStyle = "#5e564a";
        ctx.fillRect(bx + 14, base - 34, 34, 34);
        ctx.fillStyle = "rgba(80,110,132,.6)";
        for (let fx = bx + 60; fx < bx + 100; fx += 18) ctx.fillRect(fx, base - alto + 26, 12, 14);
        ctx.fillStyle = "#e8823c";
        ctx.fillRect(bx + 60, base - 22, 40, 7);
      });
    },

    clima(ctx, t) {
      // la arena que levanta el viento, de costado
      for (let i = 0; i < 26; i++) {
        const x = (i * 149 - t * 3.1) % 880 - 20;
        const y = 150 + ((i * 61) % 200) + Math.sin(t / 18 + i) * 7;
        ctx.fillStyle = `rgba(232,214,168,${(0.16 + 0.2 * Math.abs(Math.sin(t / 26 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 9, 2);
      }
    },
  },

  /* =========================================================
     LA VICTORIA — Gamarra a media mañana. Mil galerías vendiendo
     el MISMO modelo: el emporio de la moda es, literalmente, el
     distrito de lo que más se repite. Las galerías apiladas, los
     toldos a rayas y las guirnaldas de ropa cruzando la calle.
     ========================================================= */
  emporio: {
    nombre: "La Victoria",
    cielo: [[0, "#8fa8c4"], [0.4, "#b8c8d4"], [0.75, "#dcd4c4"], [1, "#e8dcc0"]],
    suelo: { cara: "#8a8a90", borde: "#b8b8c0", tierra: "#4a4a52", plataforma: "#c04a5c", plataformaBorde: "#f0909c" },
    acento: "#e0562f",
    bichos: ["maniqui", "carrete", "tijera"],
    nombresBichos: ["El Maniquí Amodal", "El Carrete de Dos Colores", "La Tijera del Intervalo"],
    jefe: "jalador",
    nombreJefe: "El Jalador de la Galería",

    fondo(ctx, cam, t) {
      // el cielo cargado de Lima, sin sol definido
      ctx.fillStyle = "rgba(255,250,235,.14)";
      ctx.beginPath(); ctx.arc(560, 70, 70, 0, Math.PI * 2); ctx.fill();

      // las galerías del fondo, apiladas piso sobre piso
      repetir(ctx, cam, 240, 0.2, (x, i) => {
        const bx = x + 20, pisos = 5 + (i % 3), alto = pisos * 26;
        ctx.fillStyle = ["#c4b8a4", "#b0a894", "#ccc0ac"][i % 3];
        ctx.fillRect(bx, 300 - alto, 150, alto);
        // las ventanas de cada piso
        for (let p = 0; p < pisos; p++) {
          const py = 300 - alto + 8 + p * 26;
          ctx.fillStyle = "rgba(70,80,95,.5)";
          for (let fx = bx + 10; fx < bx + 138; fx += 24) ctx.fillRect(fx, py, 15, 14);
        }
        // el letrero de la galería en la azotea
        ctx.fillStyle = ["#e0562f", "#3f8fc4", "#e8c15a"][i % 3];
        ctx.fillRect(bx + 24, 300 - alto - 14, 102, 12);
      });

      // la fila de tiendas de la calle, con sus toldos
      repetir(ctx, cam, 130, 0.5, (x, i) => {
        const bx = x + 10, base = 336;
        ctx.fillStyle = ["#e8dcc4", "#dfe4e8", "#f0e0d0"][i % 3];
        ctx.fillRect(bx, base - 62, 108, 62);
        // el toldo a rayas
        for (let k = 0; k < 6; k++) {
          ctx.fillStyle = k % 2 ? "#e0562f" : "#f2f6ff";
          ctx.fillRect(bx - 4 + k * 19, base - 68, 19, 12);
        }
        // el escaparate iluminado
        ctx.fillStyle = "rgba(255,236,180,.75)";
        ctx.fillRect(bx + 12, base - 44, 82, 30);
        // dos maniquíes en la vitrina
        ctx.fillStyle = "#8a7a6a";
        ctx.fillRect(bx + 26, base - 40, 8, 24);
        ctx.fillRect(bx + 68, base - 40, 8, 24);
      });

      // las guirnaldas de ropa colgada cruzando la calle
      repetir(ctx, cam, 180, 0.74, (x) => {
        ctx.strokeStyle = "rgba(90,90,100,.4)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 196); ctx.quadraticCurveTo(x + 90, 226, x + 180, 196); ctx.stroke();
        for (let k = 1; k < 7; k++) {
          const p = k / 7;
          const px = x + 180 * p, py = 196 + Math.sin(p * Math.PI) * 29;
          ctx.fillStyle = ["#e0562f", "#3f8fc4", "#e8c15a", "#4fb0a8", "#d0486a"][k % 5];
          ctx.fillRect(px - 5, py, 10, 14);
        }
      });
    },

    clima(ctx, t) {
      // el polvillo de tela que flota en el aire del emporio
      for (let i = 0; i < 24; i++) {
        const x = (i * 139 - t * 0.7) % 880 - 20;
        const y = 130 + ((i * 67) % 200) + Math.sin(t / 36 + i) * 9;
        ctx.fillStyle = `rgba(240,236,225,${(0.14 + 0.2 * Math.abs(Math.sin(t / 28 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     SAN JUAN DE LURIGANCHO — media mañana bajo el viaducto de la
     Línea 1. El distrito más poblado del país, con los cerros
     cubiertos de casitas de colores y, cruzándolo todo, la vía
     elevada del tren: una fila ordenada de estaciones donde cada
     posición está numerada. Justo lo que hace falta para partir
     una distribución en pedazos.
     ========================================================= */
  linea: {
    nombre: "San Juan de Lurigancho",
    cielo: [[0, "#4fa0dc"], [0.45, "#8fc8e8"], [0.8, "#d6e6ea"], [1, "#e8dcc8"]],
    suelo: { cara: "#6b6b73", borde: "#9a9aa2", tierra: "#43434a", plataforma: "#b8323f", plataformaBorde: "#ffd166" },
    acento: "#3f8f55",

    bichos: ["boleto", "tarjeta", "tope"],
    nombresBichos: ["El Boleto sin Ordenar", "La Tarjeta del Porcentaje", "El Tope del Cien"],
    jefe: "tren",
    nombreJefe: "El Tren sin Interpolar",

    fondo(ctx, cam, t) {
      // el sol de media mañana, ya alto
      ctx.fillStyle = "rgba(255,246,214,.20)";
      ctx.beginPath(); ctx.arc(140, 74, 56, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,250,230,.92)";
      ctx.beginPath(); ctx.arc(140, 74, 26, 0, Math.PI * 2); ctx.fill();

      // los cerros de San Juan, cubiertos de casitas hasta arriba
      repetir(ctx, cam, 480, 0.13, (x, i) => {
        const bx = x + 200;
        ctx.fillStyle = "#a8977f";
        ctx.beginPath();
        ctx.moveTo(bx - 240, 300);
        ctx.quadraticCurveTo(bx - 20, 132, bx + 220, 300);
        ctx.closePath(); ctx.fill();
        // las casitas trepando la ladera: van pegadas a la curva del cerro,
        // calculando el punto de la misma Bézier con la que se dibujó
        const tonos = ["#e8d2b0", "#d9a95c", "#cfd6dc", "#e0562f", "#dcd6c8", "#4fb0a8"];
        const P0x = -240, P1x = -20, P2x = 220, P0y = 300, P1y = 132, P2y = 300;
        for (let k = 0; k < 26; k++) {
          const u = (k + 0.5) / 26, mu = 1 - u;
          const hx = bx + mu * mu * P0x + 2 * u * mu * P1x + u * u * P2x;
          const hy = mu * mu * P0y + 2 * u * mu * P1y + u * u * P2y + 3 + ((k * 13) % 9);
          ctx.fillStyle = tonos[(i + k) % 6];
          ctx.fillRect(hx - 7, hy - 11, 14, 11);
          ctx.fillStyle = "rgba(0,0,0,.16)";
          ctx.fillRect(hx - 7, hy - 3, 14, 3);
        }
      });

      // los edificios de la avenida, apretados
      repetir(ctx, cam, 176, 0.36, (x, i) => {
        const bx = x + 12, base = 318, alto = 66 + ((i * 31) % 38);
        ctx.fillStyle = ["#d6cdbc", "#c4c8cc", "#dcc9a8", "#cbd2cf"][i % 4];
        ctx.fillRect(bx, base - alto, 120, alto);
        ctx.fillStyle = "rgba(90,110,130,.45)";
        for (let fy = base - alto + 12; fy < base - 14; fy += 18)
          for (let fx = bx + 10; fx < bx + 110; fx += 20) ctx.fillRect(fx, fy, 11, 11);
        ctx.fillStyle = ["#e0562f", "#3f8f55", "#e8c15a"][i % 3];
        ctx.fillRect(bx + 10, base - 22, 60, 8);
      });

      // EL VIADUCTO DE LA LÍNEA 1: la viga elevada que cruza todo el nivel
      const yViga = 236;
      ctx.fillStyle = "#8f9298";
      ctx.fillRect(0, yViga, CFG.ANCHO_VISTA, 16);
      ctx.fillStyle = "#a9adb3";
      ctx.fillRect(0, yViga, CFG.ANCHO_VISTA, 4);
      ctx.fillStyle = "rgba(0,0,0,.20)";
      ctx.fillRect(0, yViga + 12, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 118, 0.46, (x, i) => {
        // los pilares en forma de Y que la sostienen
        ctx.fillStyle = "#7f8288";
        ctx.fillRect(x + 46, yViga + 16, 16, 96);
        ctx.beginPath();
        ctx.moveTo(x + 34, yViga + 16); ctx.lineTo(x + 74, yViga + 16);
        ctx.lineTo(x + 62, yViga + 34); ctx.lineTo(x + 46, yViga + 34);
        ctx.closePath(); ctx.fill();
        // la baranda de la vía, tramo por tramo
        ctx.fillStyle = "rgba(255,255,255,.35)";
        ctx.fillRect(x + 8, yViga - 9, 100, 3);
        for (let k = 0; k < 5; k++) ctx.fillRect(x + 8 + k * 24, yViga - 9, 3, 9);
        // cada cierto tramo, una estación con su techo curvo
        if (i % 3 === 1) {
          ctx.fillStyle = "#e8e2d2";
          ctx.fillRect(x + 4, yViga - 46, 112, 38);
          ctx.fillStyle = "#3f8f55";
          ctx.beginPath();
          ctx.moveTo(x - 2, yViga - 46);
          ctx.quadraticCurveTo(x + 60, yViga - 72, x + 122, yViga - 46);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(90,120,140,.45)";
          for (let fx = x + 14; fx < x + 108; fx += 22) ctx.fillRect(fx, yViga - 36, 14, 20);
        }
      });

      // los paraderos y los postes de la avenida, ya abajo
      repetir(ctx, cam, 142, 0.72, (x, i) => {
        const bx = x + 14, base = 350;
        if (i % 2 === 0) {
          ctx.fillStyle = "#5c5c66";                        // el paradero
          ctx.fillRect(bx, base - 30, 3, 30);
          ctx.fillRect(bx + 52, base - 30, 3, 30);
          ctx.fillStyle = "#e0562f";
          ctx.fillRect(bx - 4, base - 36, 63, 7);
          ctx.fillStyle = "rgba(255,255,255,.5)";
          ctx.fillRect(bx + 6, base - 24, 42, 16);
        } else {
          ctx.fillStyle = "#7f8288";                        // el poste con su letrero
          ctx.fillRect(bx + 70, base - 52, 3, 52);
          ctx.fillStyle = "#3f8f55";
          ctx.fillRect(bx + 64, base - 58, 18, 9);
        }
      });
    },

    clima(ctx, t) {
      // el polvo fino que levanta la avenida
      for (let i = 0; i < 20; i++) {
        const x = (i * 167 - t * 1.6) % 880 - 20;
        const y = 150 + ((i * 73) % 200) + Math.sin(t / 26 + i) * 9;
        ctx.fillStyle = `rgba(232,220,196,${(0.10 + 0.16 * Math.abs(Math.sin(t / 32 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 5, 2);
      }
    },
  },

  /* =========================================================
     CHACLACAYO — media mañana en el valle del Rímac, donde Lima
     por fin encuentra el sol. Los cerros secos a los dos lados,
     las quebradas por donde baja el huaico, el río abajo y las
     casas de campo desperdigadas entre huertos y palmeras: nada
     está a la misma distancia de nada. El valle de la dispersión.
     ========================================================= */
  valle: {
    nombre: "Chaclacayo",
    cielo: [[0, "#2f86d0"], [0.42, "#79bce4"], [0.78, "#d4e4d8"], [1, "#e8dcbc"]],
    suelo: { cara: "#b09a70", borde: "#d4c294", tierra: "#7a674a", plataforma: "#9c4230", plataformaBorde: "#ffd166" },
    acento: "#e8a83c",

    bichos: ["piedra", "termometro", "cinta"],
    nombresBichos: ["La Piedra del Huaico", "El Termómetro sin Comparar", "La Cinta al Cuadrado"],
    jefe: "chacarero",
    nombreJefe: "El Chacarero de la Constante",

    fondo(ctx, cam, t) {
      // el sol eterno de Chaclacayo, alto y sin una nube
      ctx.fillStyle = "rgba(255,246,204,.26)";
      ctx.beginPath(); ctx.arc(640, 66, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,224,.98)";
      ctx.beginPath(); ctx.arc(640, 66, 28, 0, Math.PI * 2); ctx.fill();

      // los cerros secos del fondo, con sus quebradas marcadas
      repetir(ctx, cam, 460, 0.14, (x, i) => {
        const bx = x + 40;
        ctx.fillStyle = i % 2 ? "#9d8a6c" : "#8e7c60";
        ctx.beginPath();
        ctx.moveTo(bx - 120, 300);
        ctx.lineTo(bx + 60, 132);
        ctx.lineTo(bx + 130, 168);
        ctx.lineTo(bx + 300, 300);
        ctx.closePath(); ctx.fill();
        // la quebrada por donde baja el huaico
        ctx.strokeStyle = "rgba(120,102,74,.75)"; ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(bx + 60, 140);
        ctx.quadraticCurveTo(bx + 24, 220, bx + 66, 300);
        ctx.stroke();
      });

      // los cerros de adelante, más claros por el sol
      repetir(ctx, cam, 320, 0.26, (x) => {
        ctx.fillStyle = "#b8a37e";
        ctx.beginPath();
        ctx.moveTo(x - 70, 312);
        ctx.quadraticCurveTo(x + 80, 208, x + 240, 312);
        ctx.closePath(); ctx.fill();
      });

      // el río Rímac, angosto y con las piedras del cauce
      ctx.fillStyle = "#4f8fae";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 18);
      for (let i = 0; i < 28; i++) {
        const x = (i * 61 - (cam * 0.2)) % 880 - 30;
        ctx.fillStyle = "rgba(255,255,255,.30)";
        ctx.fillRect(x, 310 + ((i * 13) % 10), 12, 2);
      }
      ctx.fillStyle = "#a8a098";
      for (let i = 0; i < 18; i++) {
        const x = (i * 97 - (cam * 0.2)) % 880 - 30;
        ctx.fillRect(x, 318 + ((i * 7) % 5), 9, 5);
      }

      // las casas de campo, desperdigadas: nunca a la misma distancia
      repetir(ctx, cam, 196, 0.5, (x, i) => {
        const bx = x + 14 + ((i * 53) % 46), base = 338;
        const alto = 42 + ((i * 31) % 20);
        ctx.fillStyle = ["#f0e4cc", "#e4d0b4", "#dce8dc", "#f0d8c0"][i % 4];
        ctx.fillRect(bx, base - alto, 84, alto);
        ctx.fillStyle = "#b5503a";                          // el techo de tejas
        ctx.beginPath();
        ctx.moveTo(bx - 8, base - alto);
        ctx.lineTo(bx + 42, base - alto - 20);
        ctx.lineTo(bx + 92, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(90,120,140,.45)";             // ventanas
        ctx.fillRect(bx + 12, base - alto + 14, 18, 15);
        ctx.fillRect(bx + 54, base - alto + 14, 18, 15);
        ctx.fillStyle = "#7a5c3a";
        ctx.fillRect(bx + 34, base - 20, 16, 20);
        // la piscina o el huerto del costado, según toque
        if (i % 2) {
          ctx.fillStyle = "#5fb8d4";
          ctx.fillRect(bx + 94, base - 12, 34, 12);
        } else {
          ctx.fillStyle = "#4f8f3a";
          for (let k = 0; k < 3; k++) ctx.fillRect(bx + 96 + k * 12, base - 16, 8, 16);
        }
      });

      // las palmeras y los molles del valle, en primer plano
      repetir(ctx, cam, 128, 0.76, (x, i) => {
        const bx = x + 20, base = 356, alto = 54 + ((i * 37) % 26);
        ctx.fillStyle = "#7a5c3a";
        ctx.fillRect(bx, base - alto, 5, alto);
        ctx.fillStyle = i % 2 ? "#3f8f4a" : "#4f9d58";
        for (let k = 0; k < 5; k++) {
          const ang = -Math.PI / 2 + (k - 2) * 0.55;
          ctx.beginPath();
          ctx.moveTo(bx + 2, base - alto + 3);
          ctx.quadraticCurveTo(
            bx + 2 + Math.cos(ang) * 20, base - alto - 6 + Math.sin(ang) * 14,
            bx + 2 + Math.cos(ang) * 32, base - alto + 6 + Math.sin(ang) * 20);
          ctx.lineTo(bx + 2, base - alto + 7);
          ctx.closePath(); ctx.fill();
        }
      });
    },

    clima(ctx, t) {
      // el polvo seco del valle brillando a contraluz
      for (let i = 0; i < 22; i++) {
        const x = (i * 149 - t * 1.5) % 880 - 20;
        const y = 120 + ((i * 69) % 220) + Math.sin(t / 26 + i) * 11;
        ctx.fillStyle = `rgba(255,240,196,${(0.10 + 0.18 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 4, 3);
      }
    },
  },
  /* =========================================================
     PACHACÁMAC — las lomas de Lúcumo en pleno invierno. La
     camanchaca entra del mar y moja UNA sola ladera: ese lado
     amanece verde y el de atrás se queda pelado. Abajo, los
     campestres con sus ramadas, los corrales de caballo de paso
     y las chacras de lúcumo. Un cerro que no se parece de un
     lado al otro es justo lo que hay que medir hoy.
     ========================================================= */
  lomas: {
    nombre: "Pachacámac",
    cielo: [[0, "#8fb4c8"], [0.4, "#c2d2d8"], [0.76, "#dfe4dc"], [1, "#e8e8d8"]],
    suelo: { cara: "#8a9464", borde: "#b4c084", tierra: "#5e5a3c", plataforma: "#4a3324", plataformaBorde: "#ffd166" },
    acento: "#3f8f5a",

    bichos: ["neblina", "lucuma", "caballo"],
    nombresBichos: ["La Neblina de una Sola Ladera", "La Lúcuma sin Raíz", "El Caballo de los Dos Pasos"],
    jefe: "guia",
    nombreJefe: "El Guía de las Lomas",

    fondo(ctx, cam, t) {
      // el sol de invierno, apenas una mancha detrás de la camanchaca
      ctx.fillStyle = "rgba(250,248,230,.22)";
      ctx.beginPath(); ctx.arc(628, 82, 66, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(252,250,238,.55)";
      ctx.beginPath(); ctx.arc(628, 82, 30, 0, Math.PI * 2); ctx.fill();

      // LAS LOMAS: cada cerro verde por la ladera que le pega la neblina y pelado por la otra
      repetir(ctx, cam, 470, 0.15, (x, i) => {
        const bx = x + 60, base = 306, alto = 150 + ((i * 41) % 34), ancho = 210;
        ctx.fillStyle = "#8a7f68";                          // la ladera seca, la de atrás
        ctx.beginPath();
        ctx.moveTo(bx - ancho, base);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx + ancho, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#6f8a52";                          // la ladera que sí se moja
        ctx.beginPath();
        ctx.moveTo(bx - ancho, base);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx, base);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 340, 0.26, (x, i) => {
        const bx = x + 40, base = 318, alto = 96 + ((i * 29) % 26), ancho = 150;
        ctx.fillStyle = "#9d9478";                          // la ladera seca
        ctx.beginPath();
        ctx.moveTo(bx - ancho, base);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx + ancho, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#86a05e";                          // la que amanece verde
        ctx.beginPath();
        ctx.moveTo(bx - ancho, base);
        ctx.lineTo(bx, base - alto);
        ctx.lineTo(bx, base);
        ctx.closePath(); ctx.fill();
        // el manchón de flor de amancaes en la parte verde
        ctx.fillStyle = "rgba(232,200,90,.55)";
        for (let k = 0; k < 7; k++) {
          const fx = bx - 20 - k * 16, fy = base - 26 - ((k * 23) % 40);
          ctx.fillRect(fx, fy, 5, 4);
        }
      });

      // la camanchaca metiéndose entre los cerros, en bandas lentas
      for (let k = 0; k < 4; k++) {
        const y = 226 + k * 22;
        const x = ((t / 3 + k * 140) % 1100) - 200;
        ctx.fillStyle = `rgba(232,238,238,${(0.30 - k * 0.05).toFixed(2)})`;
        ctx.fillRect(x, y, 380, 13);
        ctx.fillRect(x - 520, y, 300, 13);
      }

      // LOS CAMPESTRES: ramadas de estera, el horno de barro y las mesas largas
      repetir(ctx, cam, 214, 0.52, (x, i) => {
        const bx = x + 18, base = 352;
        ctx.fillStyle = "#d8c8a0";                          // la pared de adobe
        ctx.fillRect(bx, base - 46, 104, 46);
        ctx.fillStyle = "#c2b088";
        ctx.fillRect(bx, base - 46, 104, 5);
        ctx.fillStyle = "#a8763f";                          // el techo de estera a un agua
        ctx.beginPath();
        ctx.moveTo(bx - 8, base - 46);
        ctx.lineTo(bx + 112, base - 62);
        ctx.lineTo(bx + 112, base - 54);
        ctx.lineTo(bx - 8, base - 38);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#6b4a30";                          // los horcones
        ctx.fillRect(bx + 6, base - 44, 5, 44);
        ctx.fillRect(bx + 92, base - 56, 5, 56);
        ctx.fillStyle = "#3f5f7d";                          // la puerta
        ctx.fillRect(bx + 40, base - 26, 22, 26);
        ctx.fillStyle = "#8a5a3c";                          // el horno de barro con su boca
        ctx.beginPath();
        ctx.arc(bx + 128, base - 12, 16, Math.PI, 0); ctx.fill();
        ctx.fillRect(bx + 112, base - 12, 32, 12);
        ctx.fillStyle = "#2e2620";
        ctx.fillRect(bx + 122, base - 12, 12, 10);
        ctx.fillStyle = "#e8823c";                          // la candela
        ctx.fillRect(bx + 125, base - 8, 6, 6);
        // el humito del horno
        for (let k = 0; k < 2; k++) {
          const sube = ((t / 2.6 + k * 30 + i * 9) % 64);
          ctx.fillStyle = `rgba(222,222,214,${(0.30 - sube / 230).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(bx + 128 + Math.sin((sube + k * 20) / 14) * 7, base - 34 - sube, 5 + sube * 0.12, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // la trocha de tierra por donde se llega a los campestres
      ctx.fillStyle = "#cdbf9c";
      ctx.fillRect(0, 356, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#bfae88";
      ctx.fillRect(0, 356, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 26; i++) {                        // las piedritas y los matojos del borde
        const x = (i * 63 - (cam * 0.6)) % 900 - 40;
        ctx.fillStyle = i % 3 ? "rgba(150,140,110,.45)" : "rgba(110,140,80,.55)";
        ctx.fillRect(x, 366 + ((i * 11) % 12), i % 3 ? 7 : 5, 3);
      }

      // LA CHACRA DE LÚCUMO y el corral del caballo de paso
      repetir(ctx, cam, 186, 0.6, (x, i) => {
        const bx = x + 12, base = 358;
        // los lúcumos, en fila
        for (let k = 0; k < 3; k++) {
          const tx = bx + k * 28, alto = 24 + ((i + k) % 3) * 4;
          ctx.fillStyle = "#6b4a30";
          ctx.fillRect(tx + 7, base - alto, 5, alto);
          ctx.fillStyle = ["#3f7a4a", "#4a8a52", "#367044"][(i + k) % 3];
          ctx.beginPath();
          ctx.arc(tx + 9, base - alto - 4, 11, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "rgba(232,161,60,.75)";           // las lúcumas colgando
          ctx.fillRect(tx + 3, base - alto - 5, 3, 3);
          ctx.fillRect(tx + 13, base - alto - 1, 3, 3);
        }
        // el cerco del corral, de palos
        ctx.fillStyle = "#a8763f";
        ctx.fillRect(bx + 100, base - 18, 52, 3);
        ctx.fillRect(bx + 100, base - 10, 52, 3);
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 100 + k * 17, base - 21, 3, 21);
      });
    },

    clima(ctx, t) {
      // la garúa finita de las lomas, casi sin peso
      for (let i = 0; i < 30; i++) {
        const x = (i * 131 - t * 1.1) % 880 - 20;
        const y = (i * 53 + t * 1.7) % 400;
        ctx.fillStyle = `rgba(226,236,238,${(0.16 + 0.14 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 2, 7);
      }
    },
  },
  /* =========================================================
     ANCÓN — la bahía en pleno verano, a mediodía. El agua quieta
     en su herradura, los yates fondeados en el medio y unos pocos
     bien lejos, el muelle largo metiéndose al mar y, del otro lado
     de la bahía, las casonas de colores del malecón. Toda la data
     junta en el centro y los que se fueron lejos bien a la vista.
     ========================================================= */
  bahia: {
    nombre: "Ancón",
    cielo: [[0, "#2f86d0"], [0.4, "#79bce4"], [0.74, "#bcdcea"], [1, "#e4ecdc"]],
    suelo: { cara: "#e0cfa8", borde: "#f0e2c0", tierra: "#a89060", plataforma: "#6b4a30", plataformaBorde: "#ffd166" },
    acento: "#1f9ec4",

    bichos: ["sombrilla", "flotador", "yate"],
    nombresBichos: ["La Sombrilla del Medio", "El Flotador sin el 1,5", "El Yate Fondeado Lejos"],
    jefe: "salvavidas",
    nombreJefe: "El Salvavidas de la Bahía",

    fondo(ctx, cam, t) {
      // el sol de verano, blanco y alto
      ctx.fillStyle = "rgba(255,250,214,.28)";
      ctx.beginPath(); ctx.arc(170, 62, 64, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,232,.96)";
      ctx.beginPath(); ctx.arc(170, 62, 28, 0, Math.PI * 2); ctx.fill();

      // el brazo de cerro que cierra la herradura
      repetir(ctx, cam, 620, 0.1, (x) => {
        ctx.fillStyle = "#9d9478";                          // el cerro seco del brazo
        ctx.beginPath();
        ctx.moveTo(x - 90, 262);
        ctx.lineTo(x + 130, 176);
        ctx.lineTo(x + 340, 262);
        ctx.closePath(); ctx.fill();
      });

      // las casonas de colores del malecón, chiquitas al otro lado de la bahía
      repetir(ctx, cam, 62, 0.16, (x, i) => {
        const alto = 26 + ((i * 17) % 16), base = 264;
        ctx.fillStyle = ["#e8c15a", "#e8823c", "#7ec4d8", "#f2ead8", "#c2264a", "#8fb86a"][i % 6];
        ctx.fillRect(x + 6, base - alto, 42, alto);
        ctx.fillStyle = "rgba(255,255,255,.35)";            // el techito
        ctx.fillRect(x + 4, base - alto - 4, 46, 5);
        ctx.fillStyle = "rgba(60,70,80,.32)";               // las ventanitas del balcón
        for (let k = 0; k < 3; k++) ctx.fillRect(x + 11 + k * 12, base - alto + 8, 7, 9);
      });

      // EL MAR DE LA BAHÍA, quieto como piscina
      ctx.fillStyle = "#1f9ec4";
      ctx.fillRect(0, 264, CFG.ANCHO_VISTA, 92);
      ctx.fillStyle = "#3bb4d6";
      ctx.fillRect(0, 264, CFG.ANCHO_VISTA, 16);
      for (let i = 0; i < 34; i++) {                        // el brillo del sol sobre el agua
        const x = (i * 51 - (cam * 0.2)) % 900 - 40;
        const y = 282 + ((i * 29) % 62);
        ctx.fillStyle = "rgba(255,255,255,.30)";
        ctx.fillRect(x, y + Math.sin(t / 26 + i) * 2, 17, 2);
      }

      // los yates fondeados: casi todos juntitos y un par bien lejos
      repetir(ctx, cam, 178, 0.3, (x, i) => {
        const lejos = i % 4 === 3;                          // el atípico de la bahía
        const bx = x + (lejos ? 96 : 18), base = lejos ? 292 : 330, esc = lejos ? 0.62 : 1;
        ctx.fillStyle = "#5e5c58";                          // el palo
        ctx.fillRect(bx + 22 * esc, base - 34 * esc, 2, 34 * esc);
        ctx.fillStyle = "#f2ead8";                          // la vela
        ctx.beginPath();
        ctx.moveTo(bx + 24 * esc, base - 34 * esc);
        ctx.lineTo(bx + 40 * esc, base - 6 * esc);
        ctx.lineTo(bx + 24 * esc, base - 6 * esc);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#cfd6dc";                          // el casco
        ctx.fillRect(bx + 6 * esc, base - 8 * esc, 44 * esc, 7 * esc);
        ctx.fillStyle = "#3f6f9d";
        ctx.fillRect(bx + 6 * esc, base - 4 * esc, 44 * esc, 3 * esc);
        ctx.fillStyle = "rgba(255,255,255,.35)";            // el reflejo en el agua
        ctx.fillRect(bx + 8 * esc, base + 2 * esc, 40 * esc, 2);
      });

      // EL MUELLE DE ANCÓN, metiéndose derecho al mar sobre sus pilotes
      const yTab = 316;
      ctx.fillStyle = "#cfc4a8";                            // el tablero
      ctx.fillRect(0, yTab, CFG.ANCHO_VISTA, 18);
      ctx.fillStyle = "#e0d8bc";
      ctx.fillRect(0, yTab, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 58, 0.45, (x) => {
        ctx.fillStyle = "#8a7a60";                          // los pilotes clavados en el agua
        ctx.fillRect(x + 10, yTab + 18, 7, 22);
        ctx.fillStyle = "rgba(255,255,255,.22)";
        ctx.fillRect(x + 10, yTab + 37, 7, 3);
      });
      repetir(ctx, cam, 116, 0.45, (x) => {                 // la baranda
        ctx.fillStyle = "#b0a488";
        ctx.fillRect(x + 20, yTab - 14, 4, 14);
        ctx.fillRect(x + 78, yTab - 14, 4, 14);
        ctx.fillStyle = "#c2b89c";
        ctx.fillRect(x + 18, yTab - 16, 66, 3);
      });

      // LA ARENA con sus toldos y sombrillas, ya en la orilla
      ctx.fillStyle = "#e8d8b0";
      ctx.fillRect(0, 356, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "rgba(255,255,255,.34)";              // la espuma de la orilla
      for (let i = 0; i < 28; i++) {
        const x = (i * 59 - (cam * 0.55)) % 900 - 40;
        ctx.fillRect(x, 356 + Math.abs(Math.sin(t / 30 + i)) * 3, 26, 3);
      }
      repetir(ctx, cam, 152, 0.7, (x, i) => {
        const bx = x + 14, base = 368;
        // el toldo de estera de siempre
        ctx.fillStyle = "#8a7a60";
        ctx.fillRect(bx + 2, base - 22, 3, 22);
        ctx.fillRect(bx + 54, base - 22, 3, 22);
        ctx.fillStyle = ["#e8823c", "#3bb4d6", "#e8c15a", "#c2264a"][i % 4];
        ctx.beginPath();
        ctx.moveTo(bx - 4, base - 26);
        ctx.lineTo(bx + 62, base - 26);
        ctx.lineTo(bx + 56, base - 18);
        ctx.lineTo(bx + 2, base - 18);
        ctx.closePath(); ctx.fill();
      });
    },

    clima(ctx, t) {
      // el resplandor del mediodía de verano, pura luz rebotando
      for (let i = 0; i < 18; i++) {
        const x = (i * 167 - t * 0.7) % 880 - 20;
        const y = 90 + ((i * 71) % 180);
        ctx.fillStyle = `rgba(255,252,226,${(0.06 + 0.07 * Math.abs(Math.sin(t / 34 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 26, 5);
      }
    },
  },
  /* =========================================================
     LOS OLIVOS — la avenida del cono norte a media tarde. Las
     casas de ladrillo con las varillas asomando en la azotea,
     esperando el piso que viene; los letreros de las tiendas
     uno encima de otro y la berma con sus palmeras. Acá nadie
     crece de golpe: se crece un piso por año, y así se saca el
     promedio de esta clase.
     ========================================================= */
  avenida: {
    nombre: "Los Olivos",
    cielo: [[0, "#5a89b8"], [0.4, "#9fb8c8"], [0.75, "#dcd2c0"], [1, "#eadfc8"]],
    suelo: { cara: "#9a968c", borde: "#c2beb2", tierra: "#54504a", plataforma: "#2f4a68", plataformaBorde: "#ffd166" },
    acento: "#e8823c",

    bichos: ["varilla", "mezcladora", "escalera"],
    nombresBichos: ["La Varilla del Promedio Simple", "La Mezcladora sin Factor", "La Escalera que no Resta el Uno"],
    jefe: "maestro",
    nombreJefe: "El Maestro de Obra del Cono Norte",

    fondo(ctx, cam, t) {
      // el sol de la tarde, detrás de la calima
      ctx.fillStyle = "rgba(255,238,196,.20)";
      ctx.beginPath(); ctx.arc(624, 78, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,246,216,.80)";
      ctx.beginPath(); ctx.arc(624, 78, 27, 0, Math.PI * 2); ctx.fill();

      // los cerros pelados que cierran el cono norte
      repetir(ctx, cam, 520, 0.12, (x) => {
        ctx.fillStyle = "#9a8f80";
        ctx.beginPath();
        ctx.moveTo(x - 80, 300);
        ctx.lineTo(x + 140, 194);
        ctx.lineTo(x + 340, 300);
        ctx.closePath(); ctx.fill();
      });

      // LAS CASAS QUE CRECEN: cada una un piso más alta que la anterior, como interés compuesto
      repetir(ctx, cam, 108, 0.34, (x, i) => {
        const paso = i % 5;
        const pisos = 2 + paso;                              // 2, 3, 4, 5 y 6 pisos
        const altoPiso = 26, bx = x + 8, base = 340;
        const alto = pisos * altoPiso;
        ctx.fillStyle = ["#a8543c", "#93402c", "#b06a3c", "#9e4632"][i % 4];
        ctx.fillRect(bx, base - alto, 92, alto);
        ctx.fillStyle = "rgba(0,0,0,.14)";                   // la línea de cada losa
        for (let k = 1; k < pisos; k++) ctx.fillRect(bx, base - k * altoPiso - 3, 92, 4);
        ctx.fillStyle = "rgba(200,222,236,.60)";             // las ventanas de cada piso
        for (let k = 0; k < pisos; k++) {
          for (let v = 0; v < 3; v++) ctx.fillRect(bx + 12 + v * 26, base - (k + 1) * altoPiso + 7, 14, 13);
        }
        // las varillas de la azotea, esperando el piso que viene
        ctx.fillStyle = "#c2703c";
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 8 + k * 19, base - alto - 11, 3, 11);
        ctx.fillStyle = "#b0aca0";                           // el borde de la azotea
        ctx.fillRect(bx - 3, base - alto - 4, 98, 5);
      });

      // LOS LETREROS de las tiendas, apilados sobre la vereda
      repetir(ctx, cam, 164, 0.5, (x, i) => {
        const bx = x + 14, base = 352;
        ctx.fillStyle = "#d8d2c4";                           // el toldo de la tienda
        ctx.fillRect(bx, base - 20, 108, 20);
        const cols = ["#c2264a", "#1f7ac4", "#e8a13c", "#3f8f5a"];
        for (let k = 0; k < 3; k++) {                        // tres letreros, uno sobre otro
          ctx.fillStyle = cols[(i + k) % 4];
          ctx.fillRect(bx + 6, base - 46 + k * 9, 96, 7);
          ctx.fillStyle = "rgba(255,255,255,.55)";
          for (let v = 0; v < 6; v++) ctx.fillRect(bx + 12 + v * 15, base - 44 + k * 9, 9, 3);
        }
      });

      // LA AVENIDA: la berma central con sus palmeras y la pista de dos carriles
      ctx.fillStyle = "#6e6a64";
      ctx.fillRect(0, 352, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#7e7a72";
      ctx.fillRect(0, 352, CFG.ANCHO_VISTA, 3);
      for (let i = 0; i < 26; i++) {                         // la línea discontinua
        const x = (i * 56 - (cam * 0.6)) % 900 - 40;
        ctx.fillStyle = "rgba(240,232,200,.45)";
        ctx.fillRect(x, 372, 22, 3);
      }
      repetir(ctx, cam, 132, 0.62, (x, i) => {               // la berma con palmeras
        const bx = x + 20, base = 360;
        ctx.fillStyle = "#8a9464";
        ctx.fillRect(bx - 6, base - 4, 54, 6);
        ctx.fillStyle = "#8a6a48";                           // el tronco
        ctx.fillRect(bx + 18, base - 34, 5, 34);
        ctx.fillStyle = ["#3f8f5a", "#4a9a62", "#367048"][i % 3];
        for (let k = 0; k < 5; k++) {                        // las hojas abiertas
          const ang = Math.PI + (k * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(bx + 20, base - 34);
          ctx.quadraticCurveTo(bx + 20 + Math.cos(ang) * 16, base - 44, bx + 20 + Math.cos(ang) * 26, base - 32 + Math.abs(Math.sin(ang)) * 5);
          ctx.lineTo(bx + 20, base - 31);
          ctx.closePath(); ctx.fill();
        }
      });
      ctx.fillStyle = "#a8a49a";                             // el sardinel de la vereda
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 6);
    },

    clima(ctx, t) {
      // el polvillo de la avenida, flotando sin apuro
      for (let i = 0; i < 22; i++) {
        const x = (i * 149 - t * 1.6) % 880 - 20;
        const y = 120 + ((i * 73) % 210) + Math.sin(t / 24 + i) * 7;
        ctx.fillStyle = `rgba(232,222,196,${(0.10 + 0.14 * Math.abs(Math.sin(t / 31 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 6, 3);
      }
    },
  },
  /* =========================================================
     NAZCA — la pampa al mediodía, con ese ocre plano que no
     termina nunca. Los cerros secos al fondo, las líneas rectas
     y los trapecios grabados en el desierto, el mirador de
     fierro junto a la Panamericana y la avioneta del sobrevuelo
     cruzando el cielo. Desde el suelo solo ves pedazos; el
     dibujo entero recién aparece desde arriba. Igualito que el
     espacio muestral y sus eventos.
     OJO: el fondo lleva solo rectas y trapecios, NUNCA figuras,
     porque las figuras son los bichos y se camuflarían.
     ========================================================= */
  pampa: {
    nombre: "Nazca",
    cielo: [[0, "#3f86cc"], [0.42, "#8bbadf"], [0.76, "#d2c9a6"], [1, "#e6d3a8"]],
    suelo: { cara: "#c9a86a", borde: "#e0c891", tierra: "#8a6e40", plataforma: "#6b4a2e", plataformaBorde: "#f0c341" },
    acento: "#d8303c",

    bichos: ["colibri", "mono", "arana", "astronauta", "puquio"],
    nombresBichos: [
      "El Colibrí que se Sale del Mapa",
      "El Mono de la Cola Infinita",
      "La Araña de las Patas Cruzadas",
      "El Astronauta Desubicado",
      "El Puquio que Suma de Más",
    ],
    andares: ["vuela", "patrulla", "veloz", "salta", "guardia"],
    jefe: "piloto",
    nombreJefe: "El Piloto del Sobrevuelo",

    fondo(ctx, cam, t) {
      // el sol del desierto, blanco y plano
      ctx.fillStyle = "rgba(255,248,222,.22)";
      ctx.beginPath(); ctx.arc(150, 62, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,252,238,.95)";
      ctx.beginPath(); ctx.arc(150, 62, 24, 0, Math.PI * 2); ctx.fill();

      // LA AVIONETA DEL SOBREVUELO, cruzando lento allá arriba
      const ax = ((t * 0.9) % 1100) - 150;
      ctx.fillStyle = "#e8e2d0";
      ctx.fillRect(ax, 96, 34, 6);
      ctx.fillRect(ax + 10, 90, 14, 5);
      ctx.fillRect(ax + 2, 100, 26, 3);
      ctx.fillStyle = "#c04030";
      ctx.fillRect(ax + 30, 92, 6, 10);
      ctx.fillStyle = "rgba(255,255,255,.22)";
      ctx.fillRect(ax - 46, 99, 44, 2);

      // LOS CERROS SECOS, tres capas cada vez más cerca
      repetir(ctx, cam, 560, 0.10, (x, i) => {
        const bx = x + 40, base = 264, alto = 74 + ((i * 47) % 30);
        ctx.fillStyle = "#a08a64";
        ctx.beginPath();
        ctx.moveTo(bx - 170, base);
        ctx.lineTo(bx - 40, base - alto);
        ctx.lineTo(bx + 60, base - alto + 14);
        ctx.lineTo(bx + 180, base);
        ctx.closePath(); ctx.fill();
      });
      repetir(ctx, cam, 400, 0.19, (x, i) => {
        const bx = x + 30, base = 282, alto = 46 + ((i * 31) % 22);
        ctx.fillStyle = "#b39a6e";
        ctx.beginPath();
        ctx.moveTo(bx - 120, base);
        ctx.lineTo(bx - 20, base - alto);
        ctx.lineTo(bx + 130, base);
        ctx.closePath(); ctx.fill();
      });

      // LA PAMPA: la meseta ocre donde están grabadas las líneas
      ctx.fillStyle = "#c2a266";
      ctx.fillRect(0, 280, CFG.ANCHO_VISTA, 104);
      ctx.fillStyle = "#cfae70";
      ctx.fillRect(0, 280, CFG.ANCHO_VISTA, 8);

      // LAS LÍNEAS Y LOS TRAPECIOS grabados, que se cruzan sin orden aparente
      repetir(ctx, cam, 300, 0.30, (x, i) => {
        const bx = x, base = 300 + ((i * 17) % 26);
        ctx.fillStyle = "rgba(240,224,182,.85)";
        ctx.fillRect(bx, base, 250, 3);                        // la recta larga
        ctx.save();                                            // una recta cruzada
        ctx.translate(bx + 120, base + 16);
        ctx.rotate(((i % 3) - 1) * 0.16);
        ctx.fillRect(-110, 0, 220, 2);
        ctx.restore();
        ctx.beginPath();                                       // el trapecio
        ctx.moveTo(bx + 40, base + 40);
        ctx.lineTo(bx + 76, base + 12);
        ctx.lineTo(bx + 128, base + 12);
        ctx.lineTo(bx + 186, base + 40);
        ctx.closePath();
        ctx.fillStyle = "rgba(240,224,182,.40)"; ctx.fill();
        ctx.strokeStyle = "rgba(246,232,196,.9)"; ctx.lineWidth = 2; ctx.stroke();
      });

      // EL MIRADOR DE FIERRO junto a la carretera
      repetir(ctx, cam, 620, 0.46, (x, i) => {
        const bx = x + 60, base = 356;
        ctx.fillStyle = "#6e5a3a";
        ctx.fillRect(bx, base - 64, 5, 64);
        ctx.fillRect(bx + 30, base - 64, 5, 64);
        for (let k = 0; k < 5; k++) ctx.fillRect(bx, base - 12 - k * 13, 35, 3);
        ctx.fillStyle = "#8a7248";
        ctx.fillRect(bx - 8, base - 76, 51, 6);
        ctx.fillStyle = "#c04030";
        ctx.fillRect(bx + 14, base - 90, 3, 14);
        ctx.fillRect(bx + 17, base - 90, 12, 7);
      });

      // los cactus y las piedras de la orilla de la pampa
      repetir(ctx, cam, 128, 0.70, (x, i) => {
        const bx = x + 14, base = 372;
        if (i % 3 === 0) {
          ctx.fillStyle = "#5f7a42";
          ctx.fillRect(bx, base - 26, 6, 26);
          ctx.fillRect(bx - 6, base - 20, 6, 4);
          ctx.fillRect(bx - 6, base - 20, 3, 12);
          ctx.fillRect(bx + 6, base - 24, 6, 4);
          ctx.fillRect(bx + 9, base - 24, 3, 15);
        } else {
          ctx.fillStyle = ["#9c8154", "#8a7248", "#ab9060"][i % 3];
          ctx.fillRect(bx, base - 6, 11, 6);
          ctx.fillRect(bx + 2, base - 9, 6, 3);
        }
      });
      ctx.fillStyle = "#b8975e";
      ctx.fillRect(0, 372, CFG.ANCHO_VISTA, 12);
    },

    clima(ctx, t) {
      // el temblor del aire caliente sobre la pampa
      for (let i = 0; i < 22; i++) {
        const x = (i * 137 - t * 0.5) % 880 - 20;
        const y = 250 + ((i * 53) % 110);
        ctx.fillStyle = `rgba(255,250,228,${(0.05 + 0.09 * Math.abs(Math.sin(t / 34 + i))).toFixed(2)})`;
        ctx.fillRect(x, y + Math.sin(t / 18 + i) * 2, 22, 2);
      }
    },
  },

  /* =========================================================
     TRUJILLO — Chan Chan a media tarde: las murallas de adobe
     con su greca escalonada corriendo a lo largo, las huacas
     recortadas contra el cielo, los algarrobos torcidos y el
     mar de Huanchaco allá al fondo. El friso es el mismo motivo
     repetido, y si le cambias el orden ya es otro friso.
     OJO: la greca del fondo es escalonada, NO peces, porque el
     pez enmarcado es un bicho.
     ========================================================= */
  barro: {
    nombre: "Trujillo",
    cielo: [[0, "#4f93cc"], [0.46, "#a2c4dd"], [0.8, "#d6cdb2"], [1, "#e0d2b0"]],
    suelo: { cara: "#c9a877", borde: "#e2c69a", tierra: "#8a6a44", plataforma: "#7a5a34", plataformaBorde: "#2fb0d8" },
    acento: "#d8303c",

    bichos: ["friso", "panuelo", "vasija", "adobe", "perro"],
    nombresBichos: [
      "El Friso de los Peces Volteados",
      "La Pañoleta de la Marinera",
      "La Vasija del Mismo Diseño",
      "El Adobe del Signo Más",
      "El Perro Sin Pelo de la Huaca",
    ],
    andares: ["guardia", "vuela", "salta", "patrulla", "veloz"],
    jefe: "curaca",
    nombreJefe: "El Curaca de Chan Chan",

    fondo(ctx, cam, t) {
      // el sol de la tarde, bajito
      ctx.fillStyle = "rgba(255,240,210,.20)";
      ctx.beginPath(); ctx.arc(650, 84, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,248,226,.92)";
      ctx.beginPath(); ctx.arc(650, 84, 26, 0, Math.PI * 2); ctx.fill();

      // EL MAR DE HUANCHACO, una franja lejana
      ctx.fillStyle = "#3f7fa8";
      ctx.fillRect(0, 262, CFG.ANCHO_VISTA, 26);
      ctx.fillStyle = "#5a9cc0";
      ctx.fillRect(0, 262, CFG.ANCHO_VISTA, 6);
      for (let i = 0; i < 28; i++) {
        const x = (i * 63 - (cam * 0.12)) % 900 - 40;
        ctx.fillStyle = "rgba(230,244,250,.30)";
        ctx.fillRect(x, 272 + ((i * 29) % 12), 14, 2);
      }

      // LAS HUACAS recortadas, pirámides truncas de adobe
      repetir(ctx, cam, 520, 0.16, (x, i) => {
        const bx = x + 50, base = 292, alto = 54 + ((i * 37) % 26);
        ctx.fillStyle = "#a88a5c";
        ctx.beginPath();
        ctx.moveTo(bx - 110, base);
        ctx.lineTo(bx - 62, base - alto);
        ctx.lineTo(bx + 62, base - alto);
        ctx.lineTo(bx + 110, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#bb9c6a";
        ctx.fillRect(bx - 62, base - alto, 124, 5);
        ctx.fillStyle = "rgba(90,70,44,.30)";                  // la rampa
        ctx.fillRect(bx - 10, base - alto + 5, 20, alto - 5);
      });

      // LAS MURALLAS DE CHAN CHAN con su greca escalonada
      repetir(ctx, cam, 268, 0.38, (x, i) => {
        const bx = x, base = 344, alto = 60;
        ctx.fillStyle = "#c2a06c";
        ctx.fillRect(bx, base - alto, 250, alto);
        ctx.fillStyle = "#d6b67e";
        ctx.fillRect(bx, base - alto, 250, 7);
        ctx.fillStyle = "rgba(120,94,58,.34)";                 // el desgaste del adobe
        for (let k = 0; k < 6; k++) ctx.fillRect(bx + 14 + k * 40, base - alto + 14, 3, alto - 22);
        // la greca: escalones repetidos, el mismo motivo una y otra vez
        ctx.fillStyle = "#8a6a40";
        for (let k = 0; k < 10; k++) {
          const gx = bx + 8 + k * 24;
          ctx.fillRect(gx, base - 34, 18, 4);
          ctx.fillRect(gx, base - 30, 5, 5);
          ctx.fillRect(gx + 13, base - 26, 5, 5);
          ctx.fillRect(gx, base - 21, 18, 4);
        }
      });

      // LOS ALGARROBOS, torcidos y polvorientos
      repetir(ctx, cam, 204, 0.62, (x, i) => {
        const bx = x + 24, base = 376;
        ctx.fillStyle = "#6b5334";
        ctx.fillRect(bx, base - 38, 6, 38);
        ctx.fillRect(bx - 9, base - 30, 9, 4);
        ctx.fillRect(bx + 6, base - 34, 10, 4);
        ctx.fillStyle = ["#6f8a44", "#7d9650", "#62793c"][i % 3];
        ctx.beginPath(); ctx.arc(bx + 3, base - 46, 19, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx - 15, base - 38, 12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(bx + 21, base - 40, 13, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#bd9c68";
      ctx.fillRect(0, 376, CFG.ANCHO_VISTA, 8);
    },

    clima(ctx, t) {
      // el polvo fino que levanta el viento de la costa norte
      for (let i = 0; i < 24; i++) {
        const x = (i * 121 - t * 1.7) % 880 - 20;
        const y = 150 + ((i * 61) % 220) + Math.sin(t / 22 + i) * 6;
        ctx.fillStyle = `rgba(238,224,192,${(0.07 + 0.11 * Math.abs(Math.sin(t / 27 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 6, 3);
      }
    },
  },

  /* =========================================================
     IQUITOS — Belén a media mañana, con la humedad pegada. La
     pared verde de la selva, el río color café con leche, las
     casas sobre palafitos con su calamina, la Casa de Fierro
     asomando y los toldos del mercado. Acá metes la mano al
     saco sin ver lo que hay dentro: probabilidad pura.
     OJO: sin botes en el fondo, que el peque-peque es un bicho.
     ========================================================= */
  belen: {
    nombre: "Iquitos",
    cielo: [[0, "#4585bd"], [0.4, "#93bcd2"], [0.78, "#c8d8c6"], [1, "#dcdcc0"]],
    suelo: { cara: "#8a6b44", borde: "#a88a56", tierra: "#5a4430", plataforma: "#2f6b4a", plataformaBorde: "#e8c15a" },
    acento: "#e8503c",

    bichos: ["paiche", "charapa", "pequepeque", "saco", "camucamu"],
    nombresBichos: [
      "El Paiche del Porcentaje",
      "La Charapa que No Devuelve",
      "El Peque-Peque de los Denominadores",
      "El Saco del «Al Menos Uno»",
      "El Camu Camu del Orden",
    ],
    andares: ["vuela", "patrulla", "veloz", "guardia", "salta"],
    jefe: "casero",
    nombreJefe: "El Casero de Belén",

    fondo(ctx, cam, t) {
      // el sol tapado por la humedad
      ctx.fillStyle = "rgba(255,250,224,.26)";
      ctx.beginPath(); ctx.arc(560, 70, 66, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,238,.80)";
      ctx.beginPath(); ctx.arc(560, 70, 27, 0, Math.PI * 2); ctx.fill();

      // LA PARED VERDE DE LA SELVA, dos capas de copas
      repetir(ctx, cam, 300, 0.12, (x, i) => {
        const bx = x, base = 268;
        ctx.fillStyle = "#3d6b46";
        for (let k = 0; k < 6; k++) {
          ctx.beginPath();
          ctx.arc(bx + k * 52, base - 26 - ((i + k) % 3) * 13, 34, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillRect(bx - 20, base - 26, 320, 32);
      });
      repetir(ctx, cam, 240, 0.24, (x, i) => {
        const bx = x, base = 288;
        ctx.fillStyle = "#4a8352";
        for (let k = 0; k < 5; k++) {
          ctx.beginPath();
          ctx.arc(bx + k * 50, base - 18 - ((i + k) % 2) * 11, 28, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillRect(bx - 20, base - 18, 280, 26);
      });

      // EL RÍO, café con leche y ancho
      ctx.fillStyle = "#7a5c38";
      ctx.fillRect(0, 292, CFG.ANCHO_VISTA, 70);
      ctx.fillStyle = "#8d6c42";
      ctx.fillRect(0, 292, CFG.ANCHO_VISTA, 10);
      for (let i = 0; i < 34; i++) {
        const x = (i * 51 - (cam * 0.2)) % 900 - 40;
        const y = 306 + ((i * 37) % 48);
        ctx.fillStyle = "rgba(214,196,158,.26)";
        ctx.fillRect(x, y + Math.sin(t / 21 + i) * 2, 17, 2);
      }

      // LA CASA DE FIERRO, de rato en rato, asomando entre los techos
      repetir(ctx, cam, 780, 0.40, (x, i) => {
        const bx = x + 120, base = 322;
        ctx.fillStyle = "#6f7a80";
        ctx.fillRect(bx, base - 54, 62, 54);
        ctx.fillStyle = "#8a959b";
        ctx.fillRect(bx, base - 54, 62, 6);
        ctx.fillRect(bx, base - 30, 62, 4);
        ctx.fillStyle = "rgba(30,40,44,.45)";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 7 + k * 15, base - 24, 7, 16);
      });

      // LAS CASAS SOBRE PALAFITOS, con su calamina
      repetir(ctx, cam, 214, 0.52, (x, i) => {
        const bx = x + 16, base = 358, alto = 40 + ((i * 23) % 14);
        ctx.fillStyle = "#6b4a2e";                             // los palos que la sostienen
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 8 + k * 26, base, 5, 22);
        ctx.fillStyle = "#a8834e";                             // el cuerpo de madera
        ctx.fillRect(bx, base - alto, 116, alto);
        ctx.fillStyle = "rgba(70,50,30,.34)";
        for (let k = 0; k < 5; k++) ctx.fillRect(bx, base - alto + 8 + k * 8, 116, 2);
        ctx.fillStyle = ["#9aa6ab", "#8d9aa0", "#a5b0b4"][i % 3];   // la calamina
        ctx.beginPath();
        ctx.moveTo(bx - 8, base - alto);
        ctx.lineTo(bx + 58, base - alto - 20);
        ctx.lineTo(bx + 124, base - alto);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(40,55,60,.40)";                  // la ventanita
        ctx.fillRect(bx + 44, base - alto + 14, 24, 16);
      });

      // LOS TOLDOS DEL MERCADO y los cajones de la orilla
      repetir(ctx, cam, 138, 0.74, (x, i) => {
        const bx = x + 12, base = 378;
        ctx.fillStyle = ["#7a4232", "#2d4f6b", "#8a6a24"][i % 3];   // apagados a propósito: los vivos son de los bichos
        ctx.fillRect(bx, base - 26, 54, 8);
        ctx.fillStyle = "rgba(0,0,0,.20)";
        ctx.fillRect(bx, base - 19, 54, 3);
        ctx.fillStyle = "#6b4a2e";
        ctx.fillRect(bx + 2, base - 18, 4, 18);
        ctx.fillRect(bx + 48, base - 18, 4, 18);
        ctx.fillStyle = "#4e3a24";                             // los cajones de madera
        ctx.fillRect(bx + 12, base - 12, 28, 12);
        ctx.fillStyle = "rgba(210,180,130,.35)";
        ctx.fillRect(bx + 12, base - 12, 28, 2);
      });
      ctx.fillStyle = "#7d6040";
      ctx.fillRect(0, 378, CFG.ANCHO_VISTA, 6);
    },

    clima(ctx, t) {
      // la humedad de la selva, que se queda flotando
      for (let i = 0; i < 26; i++) {
        const x = (i * 109 - t * 0.8) % 880 - 20;
        const y = 120 + ((i * 71) % 240) + Math.sin(t / 30 + i) * 9;
        ctx.fillStyle = `rgba(232,244,232,${(0.06 + 0.10 * Math.abs(Math.sin(t / 25 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 9, 4);
      }
    },
  },
  /* =========================================================
     PARÍS — la primera parada fuera del Perú. Un muelle del Sena a
     media mañana: la Torre Eiffel asomando por encima de los techos
     de zinc, la hilera haussmaniana de piedra clara, el río con su
     puente de arcos, los plátanos podados en cuadro y la
     boulangerie de la esquina con su toldo. Acá nació la probabilidad, y nació
     por una apuesta: en 1654 el caballero de Méré le llevó a Pascal
     un problema de dados que no le cuadraba.
     OJO 1: el fondo no lleva ruletas, fichas ni mesas sueltas — esos
     son los bichos.
     OJO 2: el plano del suelo baja SIN CORTES desde los edificios
     hasta la vereda. Si queda un hueco, se asoma el cielo y el
     fondo parece tener un lago.
     OJO 3: de la torre se ve del primer piso para arriba, que es lo
     que se ve de verdad desde cualquier vereda. Si los edificios
     suben, hay que subir también los pisos de la torre o queda
     pareciendo el campanario de una iglesia.
     ========================================================= */
  sena: {
    nombre: "París",
    cielo: [[0, "#6d9bc9"], [0.4, "#a6bfd2"], [0.76, "#ccd0cb"], [1, "#e0d9c8"]],
    suelo: { cara: "#a89e8c", borde: "#c4bba8", tierra: "#574f44", plataforma: "#5a6b74", plataformaBorde: "#e8c15a" },
    acento: "#c2264a",

    bichos: ["ruleta", "cronometro", "croupier", "mesa", "ficha"],
    nombresBichos: [
      "La Ruleta de Pascal",
      "El Cronómetro de la Gare",
      "El Caballero de Méré",
      "La Mesa que No Suma Uno",
      "La Ficha del Hueco",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "banquero",
    nombreJefe: "El Banquero del Palais-Royal",

    fondo(ctx, cam, t) {
      // el sol pálido del norte, tibio y detrás de una nube fina
      ctx.fillStyle = "rgba(255,244,214,.26)";
      ctx.beginPath(); ctx.arc(642, 56, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,249,228,.92)";
      ctx.beginPath(); ctx.arc(642, 56, 25, 0, Math.PI * 2); ctx.fill();

      // LA TORRE EIFFEL, lejísimos, del primer piso para arriba
      repetir(ctx, cam, 1100, 0.07, (x, i) => {
        const bx = x + 240, base = 252;
        ctx.fillStyle = "#6f7682";
        ctx.beginPath();
        ctx.moveTo(bx - 56, base);                                  // pata izquierda, por fuera
        ctx.quadraticCurveTo(bx - 34, base - 34, bx - 24, base - 58);
        ctx.lineTo(bx - 12, base - 112);
        ctx.lineTo(bx - 5, base - 166);
        ctx.lineTo(bx - 3, base - 204);                             // la aguja
        ctx.lineTo(bx + 3, base - 204);
        ctx.lineTo(bx + 5, base - 166);
        ctx.lineTo(bx + 12, base - 112);
        ctx.lineTo(bx + 24, base - 58);
        ctx.quadraticCurveTo(bx + 34, base - 34, bx + 56, base);
        ctx.lineTo(bx + 36, base);                                  // el hueco del arco de abajo
        ctx.quadraticCurveTo(bx + 20, base - 30, bx + 13, base - 58);
        ctx.lineTo(bx - 13, base - 58);
        ctx.quadraticCurveTo(bx - 20, base - 30, bx - 36, base);
        ctx.closePath(); ctx.fill();
        ctx.fillRect(bx - 52, base - 62, 104, 6);                   // primer piso
        ctx.fillRect(bx - 28, base - 116, 56, 5);                   // segundo piso
        ctx.fillRect(bx - 13, base - 170, 26, 4);                   // la cima
      });

      // LA HILERA HAUSSMANIANA: piedra clara, techo de zinc y buhardillas
      repetir(ctx, cam, 232, 0.22, (x, i) => {
        const bx = x + 10, base = 306, alto = 64 + ((i * 29) % 24);
        ctx.fillStyle = ["#ddd5c1", "#d2c9b3", "#e4dcc8"][i % 3];
        ctx.fillRect(bx, base - alto, 206, alto);
        ctx.fillStyle = "#79818a";                                  // el techo de zinc
        ctx.beginPath();
        ctx.moveTo(bx - 6, base - alto);
        ctx.lineTo(bx + 30, base - alto - 26);
        ctx.lineTo(bx + 176, base - alto - 26);
        ctx.lineTo(bx + 212, base - alto);
        ctx.closePath(); ctx.fill();
        for (let k = 0; k < 3; k++) {                               // las buhardillas
          ctx.fillStyle = "#4e565d";
          ctx.fillRect(bx + 44 + k * 56, base - alto - 21, 16, 14);
          ctx.fillStyle = "rgba(246,243,232,.55)";
          ctx.fillRect(bx + 47 + k * 56, base - alto - 18, 10, 8);
        }
        ctx.fillStyle = "rgba(58,54,44,.38)";                       // las ventanas altas
        for (let k = 0; k < 5; k++) ctx.fillRect(bx + 14 + k * 38, base - alto + 15, 18, 28);
        ctx.fillStyle = "#464640";                                  // el balcón corrido de fierro
        ctx.fillRect(bx + 8, base - alto + 46, 190, 4);
      });

      // EL PLANO DEL SUELO, de los edificios a la vereda y SIN CORTES:
      // el muelle de enfrente, el río y el muelle de este lado
      ctx.fillStyle = "#9e9484";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#54675f";                                    // EL SENA, verde grisáceo
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#677d72";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 34; i++) {
        const x = (i * 57 - cam * 0.22) % 960 - 40;
        ctx.fillStyle = "rgba(228,238,228,.28)";
        ctx.fillRect(x, 324 + ((i * 23) % 18), 15, 2);
      }
      ctx.fillStyle = "#a1978a";                                    // el muelle de este lado
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#b8ae9c";                                    // el pretil del muelle
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // EL PUENTE DE ARCOS, que es lo que termina de contar que eso es un río
      repetir(ctx, cam, 430, 0.30, (x, i) => {
        const bx = x + 40, cubierta = 314;
        ctx.fillStyle = "#b3a894";
        ctx.fillRect(bx, cubierta, 184, 9);                         // la cubierta
        ctx.fillStyle = "rgba(250,247,236,.45)";                    // el pretil
        ctx.fillRect(bx, cubierta, 184, 3);
        ctx.fillStyle = "#9c907c";
        for (let k = 0; k < 4; k++) {                               // las pilas entre arco y arco
          ctx.fillRect(bx + 2 + k * 60, cubierta + 9, 14, 23);
        }
        ctx.fillStyle = "#8d826f";
        ctx.fillRect(bx + 172, cubierta + 9, 12, 23);
      });

      // LA BOULANGERIE DE LA ESQUINA, con su toldo y su vitrina prendida
      repetir(ctx, cam, 286, 0.54, (x, i) => {
        const bx = x + 26, base = 382, alto = 34;
        ctx.fillStyle = "#a84a30";                                  // la fachada pintada
        ctx.fillRect(bx, base - alto, 120, alto);
        ctx.fillStyle = "#e8c15a";                                  // el letrero dorado
        ctx.fillRect(bx + 8, base - alto + 4, 104, 8);
        ctx.fillStyle = "rgba(250,242,216,.85)";                    // la vitrina iluminada
        ctx.fillRect(bx + 12, base - alto + 16, 44, 16);
        ctx.fillRect(bx + 64, base - alto + 16, 44, 16);
        ctx.fillStyle = "#38443e";                                  // el toldo
        ctx.fillRect(bx - 6, base - alto - 8, 132, 8);
        ctx.fillStyle = "rgba(0,0,0,.22)";
        ctx.fillRect(bx - 6, base - alto - 1, 132, 2);
      });

      // LOS PLÁTANOS DE SOMBRA, podados en cuadro como en los muelles
      repetir(ctx, cam, 142, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#6b5c46";
        ctx.fillRect(bx, base - 26, 5, 26);
        ctx.fillStyle = ["#55713d", "#628046", "#4a6636"][i % 3];
        ctx.fillRect(bx - 14, base - 44, 33, 19);
        ctx.fillRect(bx - 9, base - 50, 23, 8);
      });
      ctx.fillStyle = "#968c7a";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la luz tamizada que entra entre los plátanos del muelle
      for (let i = 0; i < 18; i++) {
        const x = (i * 147 - t * 0.8) % 880 - 20;
        const y = 110 + ((i * 67) % 220) + Math.sin(t / 30 + i) * 7;
        ctx.fillStyle = `rgba(252,248,230,${(0.04 + 0.07 * Math.abs(Math.sin(t / 32 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 7, 3);
      }
    },
  },
  /* =========================================================
     BASILEA — el recodo del Rin a media mañana, en la ciudad donde
     Jacob Bernoulli escribió el Ars Conjectandi y donde está
     enterrado. Al fondo la catedral de arenisca roja con sus dos
     torres y su tejado de tejas vidriadas; al frente la ciudad
     vieja con sus hastiales escalonados y sus techos de teja; abajo
     el Rin, verde de deshielo, con el Puente del Medio cruzándolo.
     OJO 1: el fondo no lleva dados, monedas, tambores ni frascos
     sueltos — esos son los bichos.
     OJO 2: el plano del suelo baja SIN CORTES desde las casas hasta
     la vereda. Si queda un hueco, se asoma el cielo y el fondo
     parece tener una laguna.
     OJO 3: la paleta es ARENISCA ROJA y teja a propósito, con un
     cielo alpino más frío, para no confundirse con el París pálido
     ni con el Lyon ocre. Los bichos van en negro de tinta, verde
     botella y oro; ninguno puede ser teja ni piedra pálida.
     ========================================================= */
  basilea: {
    nombre: "Basilea",
    cielo: [[0, "#3f7bbf"], [0.4, "#8fb6d4"], [0.76, "#c4d0cc"], [1, "#dcddc8"]],
    suelo: { cara: "#9aa08f", borde: "#b9bda8", tierra: "#4a4a3e", plataforma: "#8a3a2e", plataformaBorde: "#e0c060" },
    acento: "#c2263a",

    bichos: ["dado", "moneda", "tambor", "basilisco", "frasco"],
    nombresBichos: [
      "El Dado del Cinco o Más",
      "La Moneda que Cambia de Peso",
      "El Tambor de la Fasnacht",
      "El Basilisco sin Requisitos",
      "El Frasco de la Fórmula Rota",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "boticario",
    nombreJefe: "El Boticario de Basilea",

    fondo(ctx, cam, t) {
      // el sol alpino, chico y limpio
      ctx.fillStyle = "rgba(246,250,255,.22)";
      ctx.beginPath(); ctx.arc(632, 62, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(252,253,246,.94)";
      ctx.beginPath(); ctx.arc(632, 62, 23, 0, Math.PI * 2); ctx.fill();

      // LA CATEDRAL de arenisca roja, con sus dos torres y su tejado vidriado
      repetir(ctx, cam, 1100, 0.07, (x, i) => {
        const bx = x + 220, base = 306;
        ctx.fillStyle = "#9e4a3a";
        ctx.fillRect(bx - 70, base - 96, 140, 96);                 // la nave
        ctx.fillStyle = "#8a3f31";
        ctx.fillRect(bx - 76, base - 104, 152, 10);                // la cornisa
        for (const dx of [-74, 44]) {                              // las dos torres
          ctx.fillStyle = "#9e4a3a";
          ctx.fillRect(bx + dx, base - 158, 30, 158);
          ctx.fillStyle = "#3f6b4a";                               // los chapiteles
          ctx.beginPath();
          ctx.moveTo(bx + dx - 4, base - 158);
          ctx.lineTo(bx + dx + 15, base - 196);
          ctx.lineTo(bx + dx + 34, base - 158);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(40,30,26,.34)";
          for (let k = 0; k < 3; k++) ctx.fillRect(bx + dx + 9, base - 142 + k * 30, 12, 18);
        }
        // el tejado de tejas vidriadas, el rombo de colores que la hace reconocible
        for (let k = 0; k < 10; k++) {
          ctx.fillStyle = ["#c2263a", "#e0c060", "#3f6b4a", "#e0c060"][k % 4];
          ctx.fillRect(bx - 70 + k * 14, base - 104, 14, 10);
        }
        ctx.fillStyle = "rgba(40,30,26,.30)";                       // el rosetón
        ctx.beginPath(); ctx.arc(bx, base - 66, 13, 0, Math.PI * 2); ctx.fill();
      });

      // LA CIUDAD VIEJA: hastiales escalonados y techos de teja
      repetir(ctx, cam, 206, 0.22, (x, i) => {
        const bx = x + 10, base = 306, alto = 74 + ((i * 37) % 24);
        ctx.fillStyle = ["#ded5c0", "#d2c9b2", "#e8dfc8"][i % 3];
        ctx.fillRect(bx, base - alto, 182, alto);
        // el hastial escalonado, que es LA marca de la casa renana
        ctx.fillStyle = "#a8503c";
        for (let k = 0; k < 4; k++) {
          const w = 182 - k * 42;
          if (w <= 0) break;
          ctx.fillRect(bx + k * 21, base - alto - 10 - k * 10, w, 10);
        }
        ctx.fillStyle = "rgba(48,38,30,.40)";                       // las ventanas
        for (let k = 0; k < 4; k++) {
          ctx.fillRect(bx + 16 + k * 40, base - alto + 16, 20, 26);
          ctx.fillRect(bx + 16 + k * 40, base - alto + 52, 20, 26);
        }
        ctx.fillStyle = "#6b5a46";                                  // el zócalo
        ctx.fillRect(bx, base - 14, 182, 14);
      });

      // EL PLANO DEL SUELO, de las casas a la vereda y SIN CORTES:
      // el muelle de enfrente, el Rin y el muelle de este lado
      ctx.fillStyle = "#998f7c";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#3f6f66";                                    // EL RIN, verde de deshielo
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 30);
      ctx.fillStyle = "#56897a";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 34; i++) {
        const x = (i * 57 - cam * 0.26) % 960 - 40;                 // el Rin corre rápido
        ctx.fillStyle = "rgba(226,240,234,.30)";
        ctx.fillRect(x, 324 + ((i * 23) % 18), 16, 2);
      }
      ctx.fillStyle = "#a2988a";                                    // el muelle
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 36);
      ctx.fillStyle = "#bdb49e";
      ctx.fillRect(0, 346, CFG.ANCHO_VISTA, 4);

      // EL PUENTE DEL MEDIO, con su capilla en el pretil
      repetir(ctx, cam, 440, 0.30, (x, i) => {
        const bx = x + 40, cubierta = 314;
        ctx.fillStyle = "#b0a68e";
        ctx.fillRect(bx, cubierta, 190, 9);
        ctx.fillStyle = "rgba(250,248,236,.44)";
        ctx.fillRect(bx, cubierta, 190, 3);
        ctx.fillStyle = "#8d8371";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx + 6 + k * 60, cubierta + 9, 16, 24);
        // la capillita del puente
        ctx.fillStyle = "#ded5c0";
        ctx.fillRect(bx + 86, cubierta - 20, 22, 20);
        ctx.fillStyle = "#a8503c";
        ctx.beginPath();
        ctx.moveTo(bx + 82, cubierta - 20); ctx.lineTo(bx + 97, cubierta - 33); ctx.lineTo(bx + 112, cubierta - 20);
        ctx.closePath(); ctx.fill();
      });

      // LA BOTICA DE LA ESQUINA, que en Basilea es media ciudad
      repetir(ctx, cam, 296, 0.54, (x, i) => {
        const bx = x + 30, base = 382, alto = 34;
        ctx.fillStyle = "#2e5a4a";
        ctx.fillRect(bx, base - alto, 124, alto);
        ctx.fillStyle = "#e0c060";
        ctx.fillRect(bx + 8, base - alto + 4, 108, 8);
        ctx.fillStyle = "rgba(246,242,220,.86)";
        ctx.fillRect(bx + 12, base - alto + 16, 46, 16);
        ctx.fillRect(bx + 66, base - alto + 16, 46, 16);
        ctx.fillStyle = "#8a3a2e";                                  // el toldo
        ctx.fillRect(bx - 6, base - alto - 8, 136, 8);
        ctx.fillStyle = "rgba(0,0,0,.22)";
        ctx.fillRect(bx - 6, base - alto - 1, 136, 2);
      });

      // LOS CASTAÑOS de la orilla
      repetir(ctx, cam, 152, 0.78, (x, i) => {
        const bx = x + 24, base = 382;
        ctx.fillStyle = "#5d4c38";
        ctx.fillRect(bx, base - 28, 5, 28);
        ctx.fillStyle = ["#44663f", "#527349", "#3a5a36"][i % 3];
        ctx.beginPath(); ctx.ellipse(bx + 2, base - 42, 17, 16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx - 10, base - 32, 8, 9, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + 14, base - 34, 8, 9, -0.4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#8e8574";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la luz fría que rebota en el río
      for (let i = 0; i < 18; i++) {
        const x = (i * 151 - t * 0.7) % 880 - 20;
        const y = 120 + ((i * 73) % 200) + Math.sin(t / 32 + i) * 7;
        ctx.fillStyle = `rgba(238,248,255,${(0.04 + 0.08 * Math.abs(Math.sin(t / 30 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 5, 2);
      }
    },
  },

  gotinga: {
    nombre: "Alemania",
    cielo: [[0, "#5f88ae"], [0.4, "#9fb9c8"], [0.7, "#d8d2bc"], [0.8, "#45413a"], [1, "#201c18"]],
    suelo: { cara: "#8e8a80", borde: "#aaa69a", tierra: "#3e362c", plataforma: "#6b4a30", plataformaBorde: "#d8b65c" },
    acento: "#c05a3a",

    bichos: ["billete", "balanza", "espejo", "jarra", "birrete", "telegrafo"],
    nombresBichos: [
      "El Billete de Diez Marcos",
      "La Balanza sin Estandarizar",
      "El Espejo de la Simetría",
      "La Jarra que Suma en Vez de Restar",
      "El Birrete que Estandariza de Más",
      "El Telégrafo al Revés",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "astronomo",
    nombreJefe: "El Astrónomo de Gotinga",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de octubre, bajo y lavado
      ctx.fillStyle = "rgba(250,242,212,.18)";
      ctx.beginPath(); ctx.arc(640, 88, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(252,248,228,.78)";
      ctx.beginPath(); ctx.arc(640, 88, 22, 0, Math.PI * 2); ctx.fill();

      // LAS COLINAS BOSCOSAS DEL HAINBERG, en pleno otoño: lomas redondas con
      // la copa moteada en oro y herrumbre, que es lo que da la estación
      repetir(ctx, cam, 182, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 150 + ((i * 47) % 56);
        ctx.fillStyle = "#9a854e";
        ctx.beginPath();
        ctx.moveTo(bx - 20, base);
        ctx.quadraticCurveTo(bx + 50, base - alto, bx + 120, base);
        ctx.closePath(); ctx.fill();
        const copas = ["#bd9647", "#a37f36", "#cda85a", "#8f6d31"];
        for (let k = 0; k < 16; k++) {                             // la copa moteada, que es
          const px = bx - 10 + k * 8;                              // lo que la hace bosque y
          const borde = alto * 0.5 * (1 - Math.pow((k - 7.5) / 8, 2));   // no una loma pelada
          const py = base - borde * (0.72 + ((k * 13) % 40) / 100);
          ctx.fillStyle = elige(copas, i + k);
          ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
        }
      });

      // EL OBSERVATORIO de Gauss, con su cúpula, y al lado las dos torres de
      // la Johanniskirche: es la silueta por la que se reconoce la ciudad
      repetir(ctx, cam, 544, 0.12, (x, i) => {
        const bx = x + 50, base = 306;
        ctx.fillStyle = "#cfc6b0";                                  // el cuerpo del observatorio
        ctx.fillRect(bx, base - 58, 104, 58);
        ctx.fillStyle = "#b3a992";
        ctx.fillRect(bx, base - 58, 104, 5);
        ctx.fillStyle = "rgba(60,56,48,.40)";                       // la fila de ventanas altas
        for (let px = bx + 9; px < bx + 96; px += 15) ctx.fillRect(px, base - 44, 8, 20);
        ctx.fillStyle = "#7f8b84";                                  // LA CÚPULA
        ctx.beginPath(); ctx.arc(bx + 52, base - 58, 25, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "#6a766f";
        ctx.fillRect(bx + 48, base - 92, 8, 10);                    // la rendija del telescopio
        ctx.fillStyle = "#9aa49c";
        ctx.fillRect(bx + 27, base - 60, 50, 4);

        for (const tx of [150, 192]) {                              // las dos torres gemelas
          ctx.fillStyle = "#c2b89f";
          ctx.fillRect(bx + tx, base - 136, 28, 136);
          ctx.fillStyle = "#8c5a44";
          ctx.beginPath();
          ctx.moveTo(bx + tx - 5, base - 136);
          ctx.lineTo(bx + tx + 14, base - 176);
          ctx.lineTo(bx + tx + 33, base - 136);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(58,54,46,.42)";
          ctx.fillRect(bx + tx + 9, base - 112, 10, 16);
        }
      });

      // LOS TEJADOS DEL CASCO VIEJO: hastiales empinados, apretados uno contra
      // el otro y todos con la misma teja oscura
      repetir(ctx, cam, 148, 0.22, (x, i) => {
        const bx = x, base = 306;
        for (let k = 0; k < 3; k++) {
          const px = bx + k * 44, alto = 38 + ((i * 19 + k * 23) % 22);
          ctx.fillStyle = elige(["#d6cdb6", "#c6bda6", "#e0d8c2"], i + k);
          ctx.fillRect(px, base - alto, 36, alto);
          ctx.fillStyle = "#6e4f3c";                                // el hastial a dos aguas
          ctx.beginPath();
          ctx.moveTo(px - 4, base - alto);
          ctx.lineTo(px + 18, base - alto - 22);
          ctx.lineTo(px + 40, base - alto);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(56,52,44,.34)";
          ctx.fillRect(px + 13, base - alto + 9, 9, 12);
        }
      });

      // EL PLANO DEL SUELO DE LA CIUDAD VIEJA, del pie de los tejados hasta el
      // empedrado y de una sola pieza, para que no se cuele el cielo por el medio
      ctx.fillStyle = "#7f8a62";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#6d6238";                                    // EL BALUARTE de hayas: en vez
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);                    // de un río, el paseo arbolado
      ctx.fillStyle = "#87783f";                                    // que rodea el casco antiguo
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 7);
      for (let i = 0; i < 40; i++) {                                // la copa moteada del paseo
        const x = (i * 43 - cam * 0.1) % 1000 - 40;
        ctx.fillStyle = `rgba(${190 - ((i * 7) % 30)},${158 - ((i * 5) % 26)},${70 + ((i * 11) % 24)},.55)`;
        ctx.beginPath(); ctx.arc(x, 324 + ((i * 13) % 16), 9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#8e8a80";                                    // el empedrado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#a09c90";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 46; i++) {                                // los adoquines
        const x = (i * 37 - cam * 0.5) % 980 - 40;
        ctx.fillStyle = "rgba(60,58,52,.16)";
        ctx.fillRect(x, 358 + ((i * 11) % 18), 13, 4);
      }

      // LOS TRONCOS DE HAYA del baluarte, grises y derechos
      repetir(ctx, cam, 74, 0.3, (x, i) => {
        const bx = x + 12, base = 352;
        ctx.fillStyle = "#6f6a5e";
        ctx.fillRect(bx, base - 40, 7, 40);
        ctx.fillStyle = "rgba(226,222,206,.26)";
        ctx.fillRect(bx, base - 40, 2, 40);
        ctx.fillStyle = "rgba(48,44,36,.30)";
        ctx.fillRect(bx - 3, base - 2, 13, 3);
      });

      // LA CASA DE ENTRAMADO (Fachwerk): revoque claro con el maderamen oscuro
      // en cruz y aspas, que es LA marca de la ciudad
      repetir(ctx, cam, 286, 0.54, (x, i) => {
        const bx = x + 32, base = 382, alto = 48;
        const techo = base - alto;
        ctx.fillStyle = elige(["#e8e0c8", "#dcd3b8", "#efe8d2"], i);
        ctx.fillRect(bx, techo, 92, alto);
        ctx.fillStyle = "#4a3324";                                  // el maderamen
        ctx.fillRect(bx, techo, 92, 5);
        ctx.fillRect(bx, techo + 22, 92, 5);
        ctx.fillRect(bx, base - 5, 92, 5);
        for (const px of [0, 44, 87]) ctx.fillRect(bx + px, techo, 5, alto);
        for (const px of [22, 66]) {                                // las aspas
          ctx.save();
          ctx.translate(bx + px, techo + 13);
          ctx.rotate(0.62); ctx.fillRect(-2, -16, 4, 32);
          ctx.rotate(-1.24); ctx.fillRect(-2, -16, 4, 32);
          ctx.restore();
        }
        ctx.fillStyle = "#6e4f3c";                                  // el tejado empinado
        ctx.beginPath();
        ctx.moveTo(bx - 10, techo);
        ctx.lineTo(bx + 46, techo - 30);
        ctx.lineTo(bx + 102, techo);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(242,236,216,.84)";                    // las ventanas de la planta baja
        for (const px of [10, 56]) ctx.fillRect(bx + px, techo + 30, 16, 13);
        ctx.fillStyle = "#c05a3a";
        ctx.fillRect(bx + 36, base - 17, 13, 17);                   // la puerta
      });

      // LOS SETOS BAJOS del paseo, recortados en cuadrado
      repetir(ctx, cam, 108, 0.78, (x, i) => {
        const bx = x + 18, base = 382;
        ctx.fillStyle = elige(["#5f7a4a", "#6d8754", "#536b42"], i);
        ctx.fillRect(bx, base - 15, 34, 15);
        ctx.fillStyle = "rgba(214,226,190,.26)";
        ctx.fillRect(bx, base - 15, 34, 3);
        ctx.fillStyle = "rgba(40,48,32,.26)";
        for (let px = bx + 5; px < bx + 34; px += 8) ctx.fillRect(px, base - 12, 2, 12);
      });
      ctx.fillStyle = "#847f74";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // las hojas que caen en octubre, girando despacio
      for (let i = 0; i < 22; i++) {
        const x = (i * 131 + t * 0.7 + Math.sin(t / 30 + i) * 22) % 1000 - 40;
        const y = (i * 71 + t * 1.3) % 460;
        const giro = Math.abs(Math.sin(t / 14 + i));
        ctx.fillStyle = ["rgba(196,146,58,.80)", "rgba(168,98,48,.78)", "rgba(206,172,76,.74)"][i % 3];
        ctx.fillRect(x, y, 2 + Math.round(giro * 4), 3);
      }
      // y un par de cuervos cruzando alto
      for (let i = 0; i < 3; i++) {
        const x = (i * 331 + t * 1.6) % 1040 - 60;
        const y = 66 + ((i * 37) % 44) + Math.sin(t / 20 + i) * 5;
        const ala = Math.sin(t / 7 + i * 1.9) * 3;
        ctx.fillStyle = "rgba(38,36,32,.74)";
        ctx.fillRect(x, y, 4, 2);
        ctx.fillRect(x - 4, y - ala, 4, 2);
        ctx.fillRect(x + 4, y - ala, 4, 2);
      }
    },
  },

  dublin: {
    nombre: "Irlanda",
    cielo: [[0, "#5f8fb4"], [0.4, "#a9c2cc"], [0.7, "#dce0d4"], [0.8, "#3a3a32"], [1, "#1a1a16"]],
    suelo: { cara: "#8e8d80", borde: "#a9a89a", tierra: "#3a3428", plataforma: "#6b4a30", plataformaBorde: "#d8b24a" },
    acento: "#3f7a3a",

    bichos: ["arpa", "cuchara", "cebada", "espuma", "barril", "duende"],
    nombresBichos: [
      "El Arpa Desafinada",
      "La Cuchara de una Sola Prueba",
      "La Cebada que No Promedia",
      "La Espuma que No Baja",
      "El Barril que No Se Repone",
      "El Duende que No Cree en el Teorema",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "cervecero",
    nombreJefe: "El Cervecero de Saint James's Gate",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol irlandés: apenas se adivina detrás de la nube
      ctx.fillStyle = "rgba(250,250,236,.18)";
      ctx.beginPath(); ctx.arc(236, 80, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(252,252,244,.52)";
      ctx.beginPath(); ctx.arc(236, 80, 24, 0, Math.PI * 2); ctx.fill();

      // LAS NUBES BAJAS, que acá nunca se van del todo
      repetir(ctx, cam, 286, 0.03, (x, i) => {
        const bx = x, by = 30 + ((i * 47) % 58);
        ctx.fillStyle = "rgba(242,244,240,.56)";
        ctx.fillRect(bx, by, 136, 15);
        ctx.fillRect(bx + 22, by - 9, 88, 11);
        ctx.fillStyle = "rgba(176,188,192,.40)";
        ctx.fillRect(bx, by + 13, 136, 4);
      });

      // LAS COLINAS VERDES, bien altas para que asomen por encima de los
      // techos, con sus ovejas lejanas de a puntitos
      repetir(ctx, cam, 188, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 96 + ((i * 37) % 54);
        ctx.fillStyle = "#6f9a52";
        ctx.beginPath();
        ctx.moveTo(bx - 24, base);
        ctx.quadraticCurveTo(bx + 54, base - alto, bx + 132, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(246,250,240,.46)";
        for (let k = 0; k < 5; k++) {
          ctx.fillRect(bx + 18 + k * 20, base - alto * 0.40 - ((k * 9) % 14), 4, 3);
        }
        ctx.strokeStyle = "rgba(122,118,104,.34)";               // los muros que parten la loma
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx + 20, base); ctx.lineTo(bx + 46, base - alto * 0.52);
        ctx.moveTo(bx + 92, base); ctx.lineTo(bx + 70, base - alto * 0.60);
        ctx.stroke();
      });

      // LA CERVECERÍA: la nave de ladrillo con sus dos chimeneas altas, y al
      // lado la aguja de la iglesia, que es la silueta de cualquier barrio
      repetir(ctx, cam, 508, 0.12, (x, i) => {
        const bx = x + 40, base = 306;
        ctx.fillStyle = "#9a5a44";
        ctx.fillRect(bx, base - 86, 150, 86);
        ctx.fillStyle = "#854a38";
        ctx.fillRect(bx, base - 86, 150, 6);
        ctx.fillStyle = "rgba(244,240,224,.52)";                   // los ventanales en arco
        for (let px = bx + 10; px < bx + 142; px += 24) {
          ctx.fillRect(px, base - 62, 14, 34);
          ctx.beginPath(); ctx.arc(px + 7, base - 62, 7, Math.PI, 0); ctx.fill();
        }
        for (const cx of [26, 112]) {                              // las dos chimeneas
          ctx.fillStyle = "#854a38";
          ctx.fillRect(bx + cx, base - 164, 16, 80);
          ctx.fillStyle = "#6e3d2e";
          ctx.fillRect(bx + cx - 3, base - 170, 22, 8);
          ctx.fillStyle = "rgba(206,212,208,.44)";                 // el humo que sale
          for (let k = 0; k < 3; k++) {
            ctx.fillRect(bx + cx + 2 - k * 6, base - 180 - k * 9, 15, 7);
          }
        }
        ctx.fillStyle = "#b3aa96";                                 // la aguja de la iglesia
        ctx.fillRect(bx + 196, base - 124, 24, 124);
        ctx.beginPath();
        ctx.moveTo(bx + 192, base - 124);
        ctx.lineTo(bx + 208, base - 168);
        ctx.lineTo(bx + 224, base - 124);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(58,54,46,.40)";
        ctx.fillRect(bx + 203, base - 104, 10, 16);
      });

      // LA HILERA GEORGIANA: ladrillo oscuro, todas iguales, y cada puerta
      // pintada de un color distinto, que es la marca de Dublín
      repetir(ctx, cam, 132, 0.22, (x, i) => {
        const bx = x, base = 306;
        const alto = 50 + ((i * 19) % 12);
        ctx.fillStyle = elige(["#6d4038", "#5e3832", "#78473c"], i);
        ctx.fillRect(bx, base - alto, 56, alto);
        ctx.fillStyle = "rgba(38,30,26,.40)";
        ctx.fillRect(bx, base - alto, 56, 4);
        ctx.fillStyle = "rgba(226,232,228,.66)";                   // las ventanas de guillotina
        for (let py = base - alto + 10; py < base - 22; py += 17) {
          ctx.fillRect(bx + 8, py, 12, 12);
          ctx.fillRect(bx + 34, py, 12, 12);
        }
        ctx.fillStyle = elige(["#c0392b", "#3f6f9a", "#d8b24a", "#3f7a3a", "#7a4a8a"], i);
        ctx.fillRect(bx + 21, base - 20, 14, 20);                  // LA PUERTA de color
        ctx.fillStyle = "rgba(246,244,232,.70)";
        ctx.fillRect(bx + 21, base - 23, 14, 4);                   // el montante en abanico
      });

      // EL PLANO DEL SUELO IRLANDÉS, del pie de las casas hasta el adoquín y
      // sin cortes: en lugar de un río va EL MOSAICO DE CAMPOS, las parcelas
      // separadas por muros de piedra que se ven desde cualquier loma
      ctx.fillStyle = "#4e6b3a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#6f9a52";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 26; i++) {                               // las parcelas
        const x = (i * 68 - cam * 0.15) % 1060 - 60;
        const fila = i % 2;
        ctx.fillStyle = elige(["#7fa85e", "#689450", "#8ab468", "#5f8c48"], i);
        ctx.fillRect(x, 320 + fila * 15, 64, 14);
        ctx.fillStyle = "#9a9284";                                 // el muro de piedra seca
        ctx.fillRect(x - 2, 318 + fila * 15, 3, 16);
        ctx.fillRect(x, 334, 64, 2);
      }
      ctx.fillStyle = "#8e8d80";                                   // el adoquinado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#a2a194";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 44; i++) {
        const x = (i * 37 - cam * 0.5) % 980 - 40;
        ctx.fillStyle = "rgba(58,56,48,.18)";
        ctx.fillRect(x, 358 + ((i * 11) % 18), 12, 4);
      }

      // EL PUENTE DE HIERRO que cruza el Liffey, blanco y de un solo arco:
      // va de lado a lado y por debajo se sigue viendo el campo
      repetir(ctx, cam, 268, 0.28, (x, i) => {
        const bx = x + 20, base = 350;
        const clave = (k) => 176 * (k / 124) * (1 - k / 124);  // altura real del arco
        ctx.strokeStyle = "rgba(238,236,222,.82)";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(bx, base); ctx.quadraticCurveTo(bx + 62, base - 88, bx + 124, base);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx + 8, base - 18); ctx.lineTo(bx + 116, base - 18);    // el tablero
        ctx.stroke();
        for (let k = 16; k < 112; k += 12) {                               // los barrotes
          const alto = clave(k);
          if (alto <= 22) continue;
          ctx.beginPath();
          ctx.moveTo(bx + k, base - 18); ctx.lineTo(bx + k, base - alto + 2);
          ctx.stroke();
        }
        ctx.fillStyle = "rgba(226,224,208,.80)";                           // los tres faroles
        for (const k of [14, 62, 110]) ctx.fillRect(bx + k - 2, base - 32, 5, 14);
      });

      // EL PUB: frente pintado de oscuro, el letrero crema y los ventanales
      // encendidos, que es lo único que calienta una tarde de llovizna
      repetir(ctx, cam, 312, 0.54, (x, i) => {
        const bx = x + 40, base = 382, alto = 54;
        const techo = base - alto;
        ctx.fillStyle = elige(["#2f4a38", "#4a2f2f", "#2f3a4a"], i);
        ctx.fillRect(bx, techo, 100, alto);
        ctx.fillStyle = "#1f2a24";
        ctx.fillRect(bx, techo, 100, 5);
        ctx.fillStyle = "#e8e2cc";                                 // el letrero crema
        ctx.fillRect(bx + 6, techo + 8, 88, 13);
        ctx.fillStyle = "rgba(40,36,28,.72)";
        for (let px = bx + 11; px < bx + 88; px += 7) ctx.fillRect(px, techo + 12, 4, 6);
        for (const px of [8, 62]) {                                // los ventanales encendidos
          ctx.fillStyle = "rgba(226,178,96,.82)";
          ctx.fillRect(bx + px, techo + 26, 30, 20);
          ctx.fillStyle = "rgba(34,28,22,.52)";                    // los parteluces
          ctx.fillRect(bx + px + 14, techo + 26, 2, 20);
          ctx.fillRect(bx + px, techo + 35, 30, 2);
        }
        ctx.fillStyle = elige(["#c0392b", "#3f6f9a", "#7a4a8a"], i);
        ctx.fillRect(bx + 44, base - 26, 16, 26);                  // la puerta
        ctx.fillStyle = "#e8e2cc";
        ctx.fillRect(bx + 44, base - 29, 16, 4);
      });

      // LOS BOLARDOS DE HIERRO y los charcos que deja la llovizna
      repetir(ctx, cam, 98, 0.78, (x, i) => {
        const bx = x + 18, base = 382;
        ctx.fillStyle = "#2a2a26";
        ctx.fillRect(bx, base - 15, 7, 15);
        ctx.beginPath(); ctx.arc(bx + 3.5, base - 15, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(118,118,110,.55)";
        ctx.fillRect(bx + 1, base - 12, 2, 10);
        ctx.fillStyle = "rgba(176,198,206,.40)";                   // el charco
        ctx.beginPath(); ctx.ellipse(bx + 38, base - 3, 20, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(226,234,236,.30)";
        ctx.beginPath(); ctx.ellipse(bx + 33, base - 4, 7, 1.5, 0, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#847f72";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la llovizna fina, que en Dublín cae de costado y no para
      for (let i = 0; i < 46; i++) {
        const x = (i * 97 + t * 3.4) % 1020 - 40;
        const y = (i * 53 + t * 7) % 470;
        ctx.fillStyle = "rgba(216,230,238,.34)";
        ctx.fillRect(x, y, 1, 7);
      }
      // y las gaviotas del Liffey, que se meten tierra adentro
      for (let i = 0; i < 4; i++) {
        const x = (i * 271 + t * 1.3) % 1040 - 60;
        const y = 92 + ((i * 53) % 54) + Math.sin(t / 21 + i) * 6;
        const ala = Math.sin(t / 9 + i * 1.4) * 4;
        ctx.fillStyle = "rgba(250,250,246,.80)";
        ctx.fillRect(x, y, 5, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 5, y - ala, 5, 2);
      }
    },
  },

  /* =========================================================
     GRECIA — se trae del nivel de Grecia de Economía 1. Va por el
     oráculo: un rango de respuestas en vez de un solo número.
     ========================================================= */
  egeo: {
    nombre: "Grecia",
    cielo: [[0, "#1f7ac4"], [0.4, "#6fb0d8"], [0.7, "#e4e6dc"], [0.8, "#2e3230"], [1, "#141a18"]],
    suelo: { cara: "#e6e0d2", borde: "#f6f2e8", tierra: "#8a7f68", plataforma: "#c2b89c", plataformaBorde: "#3f7fb5" },
    acento: "#2f7fb5",

    bichos: ["columna", "lechuza", "anfora", "corintio", "rayo", "olivo"],
    nombresBichos: [
      "La Columna que Calcula en vez de Estimar",
      "La Lechuza que Cree en un Solo Número",
      "El Ánfora que Derrama Varianza",
      "El Capitel que Se Olvida de la Raíz",
      "El Rayo que Usa Z para Todo",
      "El Olivo que No Saca la Proporción",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "oraculo",
    nombreJefe: "El Oráculo del Intervalo",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol del Egeo, que no perdona
      ctx.fillStyle = "rgba(255,250,222,.24)";
      ctx.beginPath(); ctx.arc(642, 62, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,240,.90)";
      ctx.beginPath(); ctx.arc(642, 62, 23, 0, Math.PI * 2); ctx.fill();

      // alguna nube suelta, pocas y finitas
      repetir(ctx, cam, 388, 0.03, (x, i) => {
        const by = 44 + ((i * 57) % 44);
        ctx.fillStyle = "rgba(252,252,248,.40)";
        ctx.fillRect(x, by, 104, 7);
        ctx.fillRect(x + 22, by - 5, 58, 5);
      });

      // LAS OTRAS ISLAS en el horizonte, achatadas por la distancia
      repetir(ctx, cam, 296, 0.04, (x, i) => {
        const base = 318, alto = 30 + ((i * 37) % 26);
        ctx.fillStyle = "rgba(126,142,150,.46)";
        ctx.beginPath();
        ctx.moveTo(x - 40, base);
        ctx.quadraticCurveTo(x + 58, base - alto, x + 158, base);
        ctx.closePath(); ctx.fill();
      });

      // EL PUEBLO BLANCO trepado al acantilado, con sus cúpulas azules
      repetir(ctx, cam, 238, 0.12, (x, i) => {
        const bx = x + 20, base = 306;
        /* la roca del acantilado sobre la que se apoya todo */
        ctx.fillStyle = "rgba(150,136,112,.70)";
        ctx.beginPath();
        ctx.moveTo(bx - 30, base);
        ctx.lineTo(bx + 10, base - 56);
        ctx.lineTo(bx + 120, base - 48);
        ctx.lineTo(bx + 170, base);
        ctx.closePath(); ctx.fill();
        /* las casitas cúbicas, apiladas en escalones */
        for (let k = 0; k < 7; k++) {
          const px = bx + k * 22 - 10;
          const alto = 24 + ((k * 13 + i * 7) % 16);
          const py = base - 30 - ((k * 11 + i * 5) % 22);
          ctx.fillStyle = elige(["#ece5d4", "#e4dccb", "#f2ebdd"], k + i);
          ctx.fillRect(px, py, 26, alto);
          ctx.fillStyle = "rgba(140,128,106,.26)";
          ctx.fillRect(px, py, 26, 2);
          ctx.fillStyle = "#2f7fb5";                   // la puerta o la ventana, azul
          ctx.fillRect(px + 9, py + alto - 11, 8, 11);
          if ((k + i) % 3 === 0) {                     // y cada tanto, LA CÚPULA
            ctx.fillStyle = "#2f7fb5";
            ctx.beginPath();
            ctx.moveTo(px + 1, py);
            ctx.quadraticCurveTo(px + 13, py - 26, px + 25, py);
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = "#f6f2e8";
            ctx.fillRect(px + 12, py - 24, 3, 7);      // la crucecita
            ctx.fillRect(px + 10, py - 22, 7, 3);
          }
        }
      });

      // EL MOLINO DE LAS CÍCLADAS, blanco y con su techo de paja
      repetir(ctx, cam, 412, 0.2, (x, i) => {
        const bx = x + 150, base = 306;
        ctx.fillStyle = "#f6f2e8";
        ctx.fillRect(bx, base - 44, 30, 44);
        ctx.fillStyle = "#8a7246";                      // el techo cónico
        ctx.beginPath();
        ctx.moveTo(bx - 5, base - 44);
        ctx.lineTo(bx + 15, base - 64);
        ctx.lineTo(bx + 35, base - 44);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(140,128,106,.30)";
        ctx.fillRect(bx + 11, base - 30, 8, 10);
        ctx.strokeStyle = "rgba(90,80,62,.72)";         // las aspas
        ctx.lineWidth = 2;
        const giro = t / 90;
        for (let k = 0; k < 6; k++) {
          const ang = giro + (k / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(bx + 15, base - 54);
          ctx.lineTo(bx + 15 + Math.cos(ang) * 19, base - 54 + Math.sin(ang) * 19);
          ctx.stroke();
        }
        ctx.lineWidth = 1;
      });

      // EL SUELO: del pie del pueblo al sendero, sin cortes. En el medio va EL
      // MAR EGEO, que es de ese azul y de ningún otro
      ctx.fillStyle = "#9a8f74";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#1f6fa8";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#2f8ec0";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 7);
      for (let i = 0; i < 32; i++) {                    // las crestas blancas
        const x = (i * 56 - cam * 0.17) % 1060 - 60;
        ctx.fillStyle = "rgba(244,250,250,.46)";
        ctx.fillRect(x, 327 + ((i * 11) % 13), 22, 2);
        ctx.fillStyle = "rgba(14,52,80,.26)";
        ctx.fillRect(x + 12, 337 + ((i * 7) % 9), 16, 2);
      }
      ctx.fillStyle = "#d9d2c0";                        // el sendero encalado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#e8e2d2";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 30; i++) {                    // las juntas pintadas de blanco
        const x = (i * 38 - cam * 0.5) % 1000 - 40;
        ctx.strokeStyle = "rgba(252,250,244,.90)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, 356);
        ctx.quadraticCurveTo(x + 10, 364, x + 20, 356);
        ctx.quadraticCurveTo(x + 30, 348, x + 38, 358);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + 4, 372);
        ctx.quadraticCurveTo(x + 14, 378, x + 24, 372);
        ctx.stroke();
        ctx.lineWidth = 1;
      }

      // LA TERRAZA DEL CAFÉ: mesas y sillas azules bajo la pérgola
      repetir(ctx, cam, 288, 0.54, (x, i) => {
        const bx = x + 40, base = 382;
        ctx.fillStyle = "#f6f2e8";                      // el muro bajo del fondo
        ctx.fillRect(bx, base - 30, 92, 30);
        ctx.fillStyle = "#2f7fb5";
        ctx.fillRect(bx, base - 30, 92, 3);
        ctx.fillStyle = "#8a7246";                      // la pérgola de cañas
        ctx.fillRect(bx - 4, base - 46, 100, 4);
        for (let k = 0; k < 7; k++) ctx.fillRect(bx + 2 + k * 14, base - 46, 3, 8);
        ctx.fillStyle = "#6b5a3a";
        ctx.fillRect(bx - 2, base - 46, 4, 46); ctx.fillRect(bx + 92, base - 46, 4, 46);
        for (const px of [14, 56]) {                    // la mesita y sus dos sillas
          ctx.fillStyle = "#2f7fb5";
          ctx.fillRect(bx + px, base - 16, 18, 3);
          ctx.fillRect(bx + px + 8, base - 13, 3, 13);
          ctx.fillRect(bx + px - 7, base - 14, 5, 14);
          ctx.fillRect(bx + px + 20, base - 14, 5, 14);
        }
      });

      // LAS BUGANVILLAS, que es lo único que le pone color a tanto blanco
      repetir(ctx, cam, 92, 0.78, (x, i) => {
        const bx = x + 18, base = 382;
        ctx.fillStyle = "#f2ece0";
        ctx.fillRect(bx, base - 10, 14, 10);
        ctx.fillStyle = "#2f7fb5";
        ctx.fillRect(bx - 1, base - 12, 16, 3);
        ctx.fillStyle = "#4a7a3a";
        ctx.fillRect(bx + 3, base - 16, 9, 5);
        ctx.fillStyle = elige(["#c0397a", "#d44a8a", "#b02f6a"], i);
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.arc(bx + 2 + k * 4, base - 19 - ((k * 5) % 7), 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.fillStyle = "#cfc8b4";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // el meltemi, que sopla de costado y levanta polvo del sendero
      for (let i = 0; i < 24; i++) {
        const x = (i * 77 + t * 3.1) % 1040 - 40;
        ctx.fillStyle = "rgba(246,242,232,.30)";
        ctx.fillRect(x, 356 + ((i * 13) % 22), 9, 1);
      }
      // y el brillo del sol picando sobre el agua
      for (let i = 0; i < 18; i++) {
        const x = (i * 59 + Math.sin(t / 15 + i) * 11) % 1020 - 40;
        ctx.fillStyle = "rgba(255,253,236,.40)";
        ctx.fillRect(x, 322 + ((i * 7) % 24), 4, 2);
      }
    },
  },

  /* =========================================================
     RUSIA — se trae del nivel de Rusia de Economía 2. Va por las
     matrioshkas: el valor verdadero queda adentro del intervalo.
     ========================================================= */
  moscu: {
    nombre: "Rusia",
    cielo: [[0, "#3f6f9a"], [0.4, "#8fa8bc"], [0.7, "#dfe4e6"], [0.8, "#2a2c30"], [1, "#141618"]],
    suelo: { cara: "#cfd6da", borde: "#eef2f4", tierra: "#4a4e52", plataforma: "#8a6a4a", plataformaBorde: "#c0392b" },
    acento: "#c0392b",

    bichos: ["samovar", "oso", "matrioshka", "termoruso", "ajedrez", "sputnik"],
    nombresBichos: [
      "El Samovar que Habla de la Muestra",
      "El Oso que Se Cree Seguro al 95%",
      "La Matrioshka que No Abre el Enunciado",
      "El Termómetro que Usa Z sin Permiso",
      "La Torre que Se Olvida del Factor",
      "El Sputnik que No Lee la Pregunta",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "zar",
    nombreJefe: "El Zar que Decreta Quién Es Mayor",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol de invierno, pálido y sin fuerza
      ctx.fillStyle = "rgba(240,244,248,.22)";
      ctx.beginPath(); ctx.arc(576, 76, 52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(248,250,252,.62)";
      ctx.beginPath(); ctx.arc(576, 76, 21, 0, Math.PI * 2); ctx.fill();

      // el cielo cargado, en capas bajas
      repetir(ctx, cam, 266, 0.03, (x, i) => {
        const by = 40 + ((i * 51) % 64);
        ctx.fillStyle = "rgba(214,222,228,.44)";
        ctx.fillRect(x, by, 128, 13);
        ctx.fillRect(x + 20, by - 7, 82, 8);
      });

      // EL BOSQUE DE ABEDULES, troncos blancos con sus manchas
      repetir(ctx, cam, 152, 0.06, (x, i) => {
        const bx = x, base = 318;
        const alto = 62 + ((i * 31) % 34);
        ctx.fillStyle = "rgba(238,242,244,.80)";
        ctx.fillRect(bx, base - alto, 5, alto);
        ctx.fillStyle = "rgba(60,62,66,.46)";
        for (let py = base - alto + 8; py < base - 6; py += 13) {
          ctx.fillRect(bx, py, 3, 2);
          ctx.fillRect(bx + 3, py + 6, 2, 2);
        }
        ctx.fillStyle = "rgba(96,110,104,.56)";       // las ramas peladas
        for (const dy of [0.22, 0.4]) {
          ctx.fillRect(bx - 7, base - alto * (1 - dy), 7, 2);
          ctx.fillRect(bx + 5, base - alto * (1 - dy) - 4, 8, 2);
        }
      });

      // LA CATEDRAL DE LAS CÚPULAS: cada una de un color y con su espiral
      repetir(ctx, cam, 486, 0.12, (x, i) => {
        const bx = x + 60, base = 318;
        ctx.fillStyle = "#c9b48a";                     // el cuerpo de ladrillo
        ctx.fillRect(bx, base - 72, 104, 72);
        ctx.fillStyle = "rgba(120,100,74,.34)";
        for (let px = bx + 8; px < bx + 98; px += 18) ctx.fillRect(px, base - 54, 10, 30);
        /* las cúpulas de cebolla, de distinto alto y color */
        const cupulas = [[14, 30, "#3f7fb5"], [40, 46, "#c0392b"], [66, 34, "#4a9a5a"], [88, 26, "#e8b43c"]];
        for (const [dx, alto, color] of cupulas) {
          const cx = bx + dx + 8, cima = base - 72 - alto;
          ctx.fillStyle = "#b5a078";                   // el tamborcito
          ctx.fillRect(cx - 7, base - 84, 14, 12);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.moveTo(cx - 10, base - 84);
          ctx.quadraticCurveTo(cx - 13, cima + 8, cx, cima);
          ctx.quadraticCurveTo(cx + 13, cima + 8, cx + 10, base - 84);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(246,246,240,.46)";     // la espiral
          for (let k = 0; k < 3; k++) {
            ctx.fillRect(cx - 8 + k * 7, cima + 10 + k * 3, 3, alto - 14);
          }
          ctx.fillStyle = "#e8c45a";                   // la cruz de arriba
          ctx.fillRect(cx - 1, cima - 7, 3, 8);
          ctx.fillRect(cx - 3, cima - 5, 7, 2);
        }
      });

      // LOS BLOQUES DE DEPARTAMENTOS, en pastel y todos iguales
      repetir(ctx, cam, 122, 0.22, (x, i) => {
        const bx = x, base = 318;
        const alto = 54 + ((i * 17) % 20);
        ctx.fillStyle = elige(["#b9c2c6", "#c8bfae", "#a8b4bc", "#c2b2b2"], i);
        ctx.fillRect(bx, base - alto, 50, alto);
        ctx.fillStyle = "rgba(240,244,246,.82)";       // la nieve del alero
        ctx.fillRect(bx - 2, base - alto - 4, 54, 5);
        for (let py = base - alto + 9; py < base - 12; py += 14) {
          for (const px of [6, 20, 34]) {
            ctx.fillStyle = ((px + py + i) % 4) < 2
              ? "rgba(252,226,160,.80)" : "rgba(72,84,92,.60)";
            ctx.fillRect(bx + px, py, 9, 9);
          }
        }
        ctx.fillStyle = "#4a3e32";
        ctx.fillRect(bx + 20, base - 16, 11, 16);      // la puerta
      });

      // EL SUELO: del pie de los bloques al adoquín, sin cortes. En el medio va
      // EL RÍO HELADO, con las placas de hielo trabadas entre sí
      ctx.fillStyle = "#e8eef0";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#6f94a8";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);
      for (let i = 0; i < 26; i++) {                   // las placas de hielo
        const x = (i * 68 - cam * 0.16) % 1060 - 60;
        const fila = i % 2;
        ctx.fillStyle = elige(["#cfe0e6", "#bed4dc", "#dcebef"], i);
        ctx.fillRect(x, 320 + fila * 14, 60, 13);
        ctx.fillStyle = "rgba(90,118,132,.42)";
        ctx.fillRect(x - 2, 318 + fila * 14, 3, 15);
        ctx.fillRect(x, 333, 60, 2);
      }
      ctx.fillStyle = "#cfd6da";                       // el adoquín con nieve pisada
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#eef2f4";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 5);
      for (let i = 0; i < 40; i++) {
        const x = (i * 39 - cam * 0.5) % 1000 - 40;
        ctx.fillStyle = "rgba(118,128,136,.22)";
        ctx.fillRect(x, 360 + ((i * 11) % 16), 13, 3);
      }

      // EL QUIOSCO de la esquina, con sus carámbanos colgando
      repetir(ctx, cam, 292, 0.54, (x, i) => {
        const bx = x + 40, base = 382, alto = 44;
        const techo = base - alto;
        ctx.fillStyle = elige(["#8a2a3a", "#2f5a74", "#4a6a4a"], i);
        ctx.fillRect(bx, techo, 86, alto);
        ctx.fillStyle = "#e8eef0";                     // la nieve del techo
        ctx.fillRect(bx - 5, techo - 6, 96, 7);
        ctx.fillStyle = "rgba(226,238,242,.86)";       // los carámbanos
        for (let px = bx - 2; px < bx + 88; px += 11) {
          ctx.fillRect(px, techo + 1, 3, 4 + ((px + i) % 5));
        }
        ctx.fillStyle = "rgba(252,226,160,.82)";       // la ventanilla encendida
        ctx.fillRect(bx + 12, techo + 14, 62, 20);
        ctx.fillStyle = "rgba(48,44,40,.46)";
        ctx.fillRect(bx + 12, techo + 24, 62, 2);
        ctx.fillStyle = "#e8c45a";
        ctx.fillRect(bx + 30, techo + 36, 26, 4);      // el mostrador
      });

      // LOS PINOS NEVADOS del borde
      repetir(ctx, cam, 96, 0.78, (x, i) => {
        const bx = x + 20, base = 382;
        ctx.fillStyle = "#4a3e32";
        ctx.fillRect(bx + 5, base - 7, 4, 7);
        for (let k = 0; k < 3; k++) {
          const ancho = 11 - k * 3, cy = base - 9 - k * 6;
          ctx.fillStyle = "#2f5a42";
          ctx.beginPath();
          ctx.moveTo(bx + 7, cy - 8);
          ctx.lineTo(bx + 7 - ancho, cy);
          ctx.lineTo(bx + 7 + ancho, cy);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = "rgba(238,244,246,.84)";     // la nieve encima de cada rama
          ctx.fillRect(bx + 7 - ancho + 1, cy - 2, ancho * 2 - 2, 2);
        }
      });
      ctx.fillStyle = "#b5bcc0";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la nieve, que acá no para
      for (let i = 0; i < 60; i++) {
        const x = (i * 71 + Math.sin(t / 19 + i) * 16 + t * 0.4) % 1040 - 40;
        const y = (i * 43 + t * 1.7) % 470;
        const gordo = i % 5 === 0 ? 3 : 2;
        ctx.fillStyle = i % 3 ? "rgba(248,250,252,.78)" : "rgba(226,236,242,.56)";
        ctx.fillRect(x, y, gordo, gordo);
      }
      // y el vaho que levanta el río helado
      for (let i = 0; i < 8; i++) {
        const x = (i * 139 + t * 0.6) % 1020 - 40;
        ctx.fillStyle = "rgba(236,242,246,.12)";
        ctx.fillRect(x, 320 + ((i * 7) % 18), 42, 5);
      }
    },
  },

  /* =========================================================
     ARGENTINA — se trae del nivel de Argentina de Economía 2. Va por
     el fútbol: el árbitro decide con lo que ve y se puede equivocar.
     ========================================================= */
  riachuelo: {
    nombre: "Argentina",
    cielo: [[0, "#5b86b3"], [0.42, "#9db9cf"], [0.72, "#d6cfc0"], [0.8, "#4a4238"], [1, "#241f1a"]],
    suelo: { cara: "#8e8470", borde: "#aaa088", tierra: "#39312a", plataforma: "#7c4a32", plataformaBorde: "#e8c85a" },
    acento: "#4aa3d8",

    bichos: ["valija", "recibo", "molinete", "changuito", "bandoneon", "gancho"],
    nombresBichos: [
      "La Valija que Pone el Igual en la Alterna",
      "El Recibo que Habla de la Muestra",
      "El Molinete que No Mira a Dónde Apunta",
      "El Changuito que No Parte el Alfa",
      "El Bandoneón que Concluye lo que No Le Piden",
      "El Gancho que Confunde los Errores",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "oficial",
    nombreJefe: "El Árbitro que Puede Equivocarse",

    fondo(ctx, cam, t) {
      // `repetir` puede dar un índice NEGATIVO al ir hacia atrás, y en JS
      // arreglo[-1] es undefined; esto lo envuelve siempre a un índice válido
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol del Río de la Plata, bajo y amarillento
      ctx.fillStyle = "rgba(252,238,198,.20)";
      ctx.beginPath(); ctx.arc(612, 104, 58, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(254,246,220,.82)";
      ctx.beginPath(); ctx.arc(612, 104, 22, 0, Math.PI * 2); ctx.fill();

      // LA SILUETA DEL CENTRO porteño, lejísimos y en gris azulado: bloques
      // altos y angostos, que es lo que se ve desde el Riachuelo mirando al norte
      repetir(ctx, cam, 148, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 86 + ((i * 59) % 68);
        ctx.fillStyle = "#7f93a6";
        ctx.fillRect(bx, base - alto, 46, alto);
        ctx.fillStyle = "rgba(240,246,250,.16)";
        for (let y = base - alto + 8; y < base - 10; y += 11) {
          for (let k = 0; k < 3; k++) ctx.fillRect(bx + 6 + k * 13, y, 7, 5);
        }
      });

      // EL PUENTE TRANSBORDADOR del Riachuelo: dos torres de celosía unidas
      // arriba, con la barquilla colgando de sus cables. Es LA silueta del
      // barrio y lo que avisa que esto es un puerto de verdad.
      repetir(ctx, cam, 520, 0.13, (x, i) => {
        const bx = x + 40, base = 306, cima = base - 164;
        ctx.fillStyle = "#5d6a6e";
        for (const tx of [0, 196]) {                                // las dos torres
          ctx.fillRect(bx + tx, cima, 9, 164);
          ctx.fillRect(bx + tx + 30, cima, 9, 164);
          for (let y = cima + 14; y < base - 8; y += 22) {           // los travesaños
            ctx.fillRect(bx + tx, y, 39, 5);
            ctx.fillRect(bx + tx + 16, y, 5, 22);
          }
        }
        ctx.fillRect(bx, cima, 235, 11);                            // la viga de arriba
        ctx.fillStyle = "#49565a";
        ctx.fillRect(bx, cima + 11, 235, 4);
        const bq = bx + 70 + Math.sin(t / 260) * 52;                // la barquilla, que va y viene
        ctx.fillStyle = "#49565a";
        ctx.fillRect(bq + 14, cima + 15, 3, 54);
        ctx.fillRect(bq + 44, cima + 15, 3, 54);
        ctx.fillStyle = "#8a4a3a";
        ctx.fillRect(bq, cima + 69, 62, 16);
        ctx.fillStyle = "rgba(244,236,212,.52)";
        ctx.fillRect(bq + 4, cima + 72, 54, 5);
      });

      // LAS CASAS DE CHAPA DE CAMINITO, a lo lejos: van SUELTAS y con pasto
      // entre una y otra, no en una cinta corrida, o el fondo se lee como una
      // bandera de colores y se come todo lo demás.
      repetir(ctx, cam, 212, 0.24, (x, i) => {
        const paleta = ["#c9663c", "#c9a24a", "#4a86a8", "#7a9a5a", "#a8485a"];
        let bx = x + 10;
        for (let k = 0; k < 3; k++) {
          const alto = 44 + ((i * 29 + k * 17) % 26), ancho = 36 + ((k * 13) % 10);
          const base = 306;
          ctx.fillStyle = elige(paleta, i * 2 + k);
          ctx.fillRect(bx, base - alto, ancho, alto);
          ctx.fillStyle = "rgba(36,30,24,.22)";                      // las juntas de la chapa
          for (let px = bx + 4; px < bx + ancho; px += 7) ctx.fillRect(px, base - alto, 1, alto);
          ctx.fillStyle = "rgba(40,34,26,.46)";
          ctx.fillRect(bx, base - alto, ancho, 3);
          ctx.fillStyle = "rgba(246,242,226,.62)";                   // una ventanita
          ctx.fillRect(bx + 8, base - alto + 13, 10, 12);
          bx += ancho + 16;                                          // el hueco entre casa y casa
        }
      });

      // EL PLANO DEL SUELO DEL PUERTO, del pie de las casas hasta la vereda y
      // sin un solo corte, para que no se asome el cielo por el medio
      ctx.fillStyle = "#6b7468";                                     // la orilla de enfrente, fría
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 12);
      ctx.fillStyle = "#334840";                                     // EL RIACHUELO: bien oscuro, o
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 32);                     // se lee como pasto
      ctx.fillStyle = "#4e6760";
      ctx.fillRect(0, 318, CFG.ANCHO_VISTA, 5);
      ctx.fillStyle = "rgba(20,28,26,.34)";                          // la sombra de la orilla
      ctx.fillRect(0, 323, CFG.ANCHO_VISTA, 4);
      for (let i = 0; i < 26; i++) {                                 // los brillos aceitosos
        const x = (i * 71 - cam * 0.08) % 1020 - 60;
        ctx.fillStyle = "rgba(206,196,138,.17)";
        ctx.fillRect(x, 330 + ((i * 17) % 16), 24, 2);
      }
      ctx.fillStyle = "#8e8470";                                     // el muelle de este lado
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#a9a088";
      ctx.fillRect(0, 350, CFG.ANCHO_VISTA, 4);

      // LAS BARCAZAS AMARRADAS, oxidadas y chatas
      repetir(ctx, cam, 304, 0.28, (x, i) => {
        const bx = x + 52, linea = 334;
        ctx.fillStyle = "#6a4a3a";
        ctx.fillRect(bx, linea, 72, 12);
        ctx.fillStyle = "#8a5a44";
        ctx.fillRect(bx + 2, linea, 68, 4);
        ctx.fillStyle = "#3f3a30";                                   // la cabina de popa
        ctx.fillRect(bx + 52, linea - 14, 18, 14);
        ctx.fillStyle = "rgba(242,236,214,.60)";
        ctx.fillRect(bx + 56, linea - 11, 10, 6);
        ctx.fillStyle = "#49565a";                                   // el mástil de carga
        ctx.fillRect(bx + 16, linea - 26, 3, 26);
      });

      // EL MUELLE DE MADERA con sus bolardos y los neumáticos de defensa
      repetir(ctx, cam, 236, 0.32, (x, i) => {
        const bx = x + 24, cubierta = 346;
        ctx.fillStyle = "#5a4232";                                   // los pilotes, metidos EN el agua
        for (const px of [8, 40, 72, 104]) ctx.fillRect(bx + px, cubierta, 9, 22);
        ctx.fillStyle = "#6f5440";                                   // el tablón
        ctx.fillRect(bx, cubierta - 8, 128, 9);
        ctx.fillStyle = "rgba(230,216,184,.38)";
        ctx.fillRect(bx, cubierta - 8, 128, 3);
        ctx.fillStyle = "#3a332c";                                   // los bolardos de amarre
        for (const px of [24, 88]) {
          ctx.fillRect(bx + px, cubierta - 21, 10, 13);
          ctx.fillRect(bx + px - 2, cubierta - 25, 14, 5);
        }
      });

      // EL CONVENTILLO: chapa pintada por paños, balcón corrido y la ropa
      // tendida. Acá sí va saturado, porque es lo que el jugador tiene al lado.
      repetir(ctx, cam, 318, 0.54, (x, i) => {
        const paleta = [["#c9663c", "#c9a24a"], ["#4a86a8", "#a8485a"], ["#7a9a5a", "#c9a24a"]];
        const [a, b] = elige(paleta, i);
        const bx = x + 36, base = 382, alto = 54;
        const techo = base - alto;
        for (let k = 0; k < 4; k++) {                                // los paños de chapa
          ctx.fillStyle = k % 2 ? b : a;
          ctx.fillRect(bx + k * 21, techo, 21, alto);
        }
        ctx.fillStyle = "rgba(34,28,22,.20)";
        for (let px = bx + 3; px < bx + 84; px += 6) ctx.fillRect(px, techo, 1, alto);
        ctx.fillStyle = "#3a332c";                                   // el alero
        ctx.fillRect(bx - 5, techo - 6, 94, 7);
        ctx.fillStyle = "rgba(246,242,226,.86)";                     // las dos ventanas
        for (const px of [10, 58]) ctx.fillRect(bx + px, techo + 10, 15, 17);
        ctx.fillStyle = "#3a332c";                                   // el balcón corrido
        ctx.fillRect(bx, techo + 30, 84, 4);
        for (let px = bx + 3; px < bx + 84; px += 9) ctx.fillRect(px, techo + 30, 2, 11);
        ctx.fillStyle = "#2e2a26";                                   // la soga de la ropa
        ctx.fillRect(bx + 6, techo + 6, 72, 1);
        const ropa = ["#e8e4d4", "#4aa3d8", "#e8c85a", "#c9663c"];
        for (let k = 0; k < 4; k++) {
          ctx.fillStyle = elige(ropa, i + k);
          ctx.fillRect(bx + 10 + k * 17, techo + 7, 11, 13);
        }
      });

      // LAS FAROLAS del paseo, que son lo único alto de la vereda
      repetir(ctx, cam, 142, 0.78, (x, i) => {
        const bx = x + 30, base = 382;
        ctx.fillStyle = "#2e2a26";
        ctx.fillRect(bx, base - 52, 4, 52);                          // el poste, más alto
        ctx.fillRect(bx - 5, base - 3, 14, 3);                       // la base
        ctx.beginPath();                                             // el brazo curvo
        ctx.moveTo(bx + 4, base - 52);
        ctx.quadraticCurveTo(bx + 16, base - 54, bx + 17, base - 44);
        ctx.lineTo(bx + 14, base - 44);
        ctx.quadraticCurveTo(bx + 13, base - 50, bx + 4, base - 49);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(250,230,160,.26)";                     // el halo del globo
        ctx.beginPath(); ctx.arc(bx + 15, base - 39, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(252,240,196,.92)";                     // el globo encendido
        ctx.beginPath(); ctx.arc(bx + 15, base - 39, 6, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#7f7660";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // las gaviotas del puerto y el polvillo tibio de la tarde
      for (let i = 0; i < 6; i++) {
        const x = (i * 241 + t * 1.1) % 1040 - 60;
        const y = 86 + ((i * 47) % 78) + Math.sin(t / 24 + i) * 6;
        const ala = Math.sin(t / 8 + i * 1.3) * 4;
        ctx.fillStyle = "rgba(250,250,242,.78)";
        ctx.fillRect(x, y, 5, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 5, y - ala, 5, 2);
      }
      for (let i = 0; i < 20; i++) {
        const x = (i * 149 + t * 0.6) % 1000 - 40;
        const y = 150 + ((i * 83) % 190) + Math.sin(t / 44 + i) * 9;
        ctx.fillStyle = `rgba(250,238,200,${(0.05 + 0.05 * Math.abs(Math.sin(t / 34 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 3, 3);
      }
    },
  },

  /* =========================================================
     SUDÁFRICA — se trae del nivel de Sudáfrica de Economía 2, el
     país que publica dos tasas: acá siempre se comparan dos grupos.
     ========================================================= */
  cabo: {
    nombre: "Sudáfrica",
    cielo: [[0, "#3f7fc0"], [0.4, "#86b3d6"], [0.7, "#cfdbe0"], [0.8, "#43443c"], [1, "#1e1a16"]],
    suelo: { cara: "#b8a67e", borde: "#d2c39a", tierra: "#4a3f2e", plataforma: "#7a6a4a", plataformaBorde: "#e0b32a" },
    acento: "#e0912a",

    bichos: ["pinguino", "vuvuzela", "cascosa", "protea", "cabria", "rand"],
    nombresBichos: [
      "El Pingüino que Pide Normalidad para Todo",
      "La Vuvuzela que No Escucha el Valor P",
      "El Casco que Lee la Proporción al Revés",
      "La Protea que Se Olvida del Factor",
      "La Cabria que No Sabe Qué Error Cometió",
      "El Rand que Compara sin Restar",
    ],
    andares: ["patrulla", "guardia", "veloz", "salta", "vuela"],
    jefe: "estadistico",
    nombreJefe: "El Estadístico de las Dos Muestras",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // el sol del Atlántico sur, alto y blanco
      ctx.fillStyle = "rgba(252,250,232,.20)";
      ctx.beginPath(); ctx.arc(146, 78, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,253,244,.86)";
      ctx.beginPath(); ctx.arc(146, 78, 21, 0, Math.PI * 2); ctx.fill();

      // LOS DOCE APÓSTOLES: la cadena de picos angulosos que sigue a la
      // montaña por la costa. Van al fondo del todo y en gris azulado.
      repetir(ctx, cam, 134, 0.05, (x, i) => {
        const bx = x, base = 306, alto = 86 + ((i * 61) % 54);
        ctx.fillStyle = "#7f8f9c";
        ctx.beginPath();
        ctx.moveTo(bx - 10, base);
        ctx.lineTo(bx + 24, base - alto);
        ctx.lineTo(bx + 42, base - alto + 14);
        ctx.lineTo(bx + 74, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(34,40,46,.20)";                       // la cara en sombra
        ctx.beginPath();
        ctx.moveTo(bx + 24, base - alto);
        ctx.lineTo(bx + 42, base - alto + 14);
        ctx.lineTo(bx + 74, base);
        ctx.lineTo(bx + 40, base);
        ctx.closePath(); ctx.fill();
      });

      // LA MONTAÑA DE LA MESA, que es LA silueta del lugar: una meseta de
      // cima recta con la Cabeza de León al costado, y encima el MANTEL de
      // nubes desbordándose por el borde — que es la imagen de la clase:
      // la montaña está entera, pero la nube solo te deja ver un pedazo.
      repetir(ctx, cam, 620, 0.11, (x, i) => {
        const bx = x + 40, base = 306, cima = base - 166;
        ctx.fillStyle = "#6d7a74";                                  // el macizo
        ctx.beginPath();
        ctx.moveTo(bx - 30, base);
        ctx.lineTo(bx + 16, cima + 10);
        ctx.lineTo(bx + 258, cima + 10);
        ctx.lineTo(bx + 304, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#5a6762";
        ctx.fillRect(bx + 16, cima + 10, 242, 9);                   // el canto de la meseta
        ctx.fillStyle = "rgba(32,38,36,.22)";                       // los barrancos verticales
        for (let px = bx + 28; px < bx + 252; px += 17) {
          ctx.fillRect(px, cima + 19, 4, 120 + ((px * 7) % 28));
        }
        ctx.fillStyle = "#6d7a74";                                  // la Cabeza de León
        ctx.beginPath();
        ctx.moveTo(bx + 296, base);
        ctx.lineTo(bx + 348, base - 112);
        ctx.lineTo(bx + 372, base - 96);
        ctx.lineTo(bx + 404, base);
        ctx.closePath(); ctx.fill();

        const ola = Math.sin(t / 220 + i) * 9;                      // EL MANTEL
        ctx.fillStyle = "rgba(250,252,250,.90)";
        ctx.beginPath();
        ctx.moveTo(bx + 10, cima + 12);
        ctx.quadraticCurveTo(bx + 70, cima - 26 + ola, bx + 140, cima - 8);
        ctx.quadraticCurveTo(bx + 208, cima - 28 - ola, bx + 264, cima + 12);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(242,248,250,.72)";                    // lo que se derrama
        for (let k = 0; k < 5; k++) {
          const px = bx + 36 + k * 46;
          ctx.fillRect(px, cima + 12, 26, 20 + ((k * 13 + i * 7) % 26) + ola);
        }
      });

      // EL CUENCO DE LA CIUDAD al pie del macizo: bloques bajos y claros,
      // apretados contra la ladera
      repetir(ctx, cam, 158, 0.22, (x, i) => {
        const bx = x, base = 306;
        const paleta = ["#dfdbcc", "#cfcbbc", "#e8e2d2", "#c7c4b6"];
        for (let k = 0; k < 3; k++) {
          const alto = 20 + ((i * 23 + k * 11) % 24), ancho = 26 + ((k * 9) % 12);
          ctx.fillStyle = elige(paleta, i + k);
          ctx.fillRect(bx + k * 40, base - alto, ancho, alto);
          ctx.fillStyle = "rgba(60,66,66,.26)";
          ctx.fillRect(bx + k * 40, base - alto, ancho, 2);
          ctx.fillStyle = "rgba(70,78,80,.34)";
          for (let py = base - alto + 6; py < base - 4; py += 7) {
            ctx.fillRect(bx + k * 40 + 4, py, ancho - 8, 2);
          }
        }
      });

      // EL PLANO DEL SUELO DE LA BAHÍA, de la ciudad hasta la arena y sin
      // interrupciones, para que no aparezca una franja de cielo en el medio
      ctx.fillStyle = "#8d9476";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 10);
      ctx.fillStyle = "#1f5f82";                                    // EL ATLÁNTICO, frío y hondo
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 32);
      ctx.fillStyle = "#2d7ba0";
      ctx.fillRect(0, 316, CFG.ANCHO_VISTA, 6);
      for (let i = 0; i < 28; i++) {                                // la espuma de las crestas
        const x = (i * 67 - cam * 0.09) % 1020 - 60;
        ctx.fillStyle = "rgba(236,246,250,.30)";
        ctx.fillRect(x, 324 + ((i * 19) % 18), 18, 2);
      }
      ctx.fillStyle = "#c6b48a";                                    // la arena de este lado
      ctx.fillRect(0, 348, CFG.ANCHO_VISTA, 34);
      ctx.fillStyle = "#ddcda4";
      ctx.fillRect(0, 348, CFG.ANCHO_VISTA, 5);

      // LOS BOLARDOS DE GRANITO de la playa, redondeados por el mar, y una
      // lancha de pesca fondeada entre ellos
      repetir(ctx, cam, 178, 0.28, (x, i) => {
        const bx = x + 20, linea = 344;
        ctx.fillStyle = "#9a9284";
        ctx.beginPath(); ctx.ellipse(bx, linea, 26, 15, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "rgba(244,244,232,.26)";
        ctx.beginPath(); ctx.ellipse(bx - 7, linea - 5, 10, 5, 0, Math.PI, 0); ctx.fill();
        if (i % 3 === 0) {
          ctx.fillStyle = "#7a4436";
          ctx.fillRect(bx + 44, linea - 10, 46, 8);
          ctx.fillStyle = "#e0912a";
          ctx.fillRect(bx + 46, linea - 12, 42, 3);
          ctx.fillStyle = "#3b3a32";
          ctx.fillRect(bx + 64, linea - 30, 3, 20);
        }
      });

      // EL EMBARCADERO DE MADERA con sus pilotes hundidos en el agua
      repetir(ctx, cam, 268, 0.32, (x, i) => {
        const bx = x + 30, cubierta = 348;
        ctx.fillStyle = "#6a5236";
        for (const px of [10, 46, 82, 118]) ctx.fillRect(bx + px, cubierta, 8, 20);
        ctx.fillStyle = "#86694a";
        ctx.fillRect(bx, cubierta - 8, 136, 9);
        ctx.fillStyle = "rgba(234,222,192,.36)";
        ctx.fillRect(bx, cubierta - 8, 136, 3);
        ctx.fillStyle = "#3b3a32";                                  // el poste de amarre
        ctx.fillRect(bx + 120, cubierta - 22, 9, 14);
      });

      // LA CASA DE HASTIAL HOLANDÉS, blanca y con el frontón de curvas: es lo
      // que hace que se lea Ciudad del Cabo y no cualquier playa
      repetir(ctx, cam, 352, 0.54, (x, i) => {
        const bx = x + 40, base = 382, alto = 36;
        const techo = base - alto;
        ctx.fillStyle = "#f0ece0";                                  // el cuerpo encalado
        ctx.fillRect(bx, techo, 96, alto);
        ctx.fillStyle = "rgba(90,96,88,.18)";
        ctx.fillRect(bx, techo, 96, 2);
        ctx.fillStyle = "#6a5236";                                  // el techo de paja
        ctx.beginPath();
        ctx.moveTo(bx - 8, techo);
        ctx.lineTo(bx + 48, techo - 22);
        ctx.lineTo(bx + 104, techo);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#f0ece0";                                  // el hastial de curvas
        ctx.beginPath();
        ctx.moveTo(bx + 32, techo);
        ctx.quadraticCurveTo(bx + 30, techo - 20, bx + 40, techo - 24);
        ctx.quadraticCurveTo(bx + 48, techo - 34, bx + 56, techo - 24);
        ctx.quadraticCurveTo(bx + 66, techo - 20, bx + 64, techo);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(90,96,88,.22)";
        ctx.fillRect(bx + 40, techo - 20, 16, 11);                  // el ventanuco del frontón
        ctx.fillStyle = "#3f5f6a";                                  // las ventanas de postigos
        for (const px of [10, 68]) ctx.fillRect(bx + px, techo + 10, 17, 18);
        ctx.fillStyle = "#e0912a";
        ctx.fillRect(bx + 42, base - 17, 13, 17);                   // la puerta
      });

      // EL FYNBOS de la duna: matas bajas, plateadas y apretadas
      repetir(ctx, cam, 96, 0.78, (x, i) => {
        const bx = x + 14, base = 382;
        ctx.fillStyle = elige(["#6f8a6a", "#5f7a5c", "#7d9676"], i);
        ctx.beginPath(); ctx.ellipse(bx, base - 8, 15, 11, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "rgba(226,236,220,.34)";
        for (let k = 0; k < 4; k++) ctx.fillRect(bx - 9 + k * 6, base - 14 - ((k * 5) % 7), 2, 8);
        ctx.fillStyle = "#4a3f2e";
        ctx.fillRect(bx - 2, base - 9, 4, 9);
      });
      ctx.fillStyle = "#a89670";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // las gaviotas de la bahía y el viento que baja del macizo
      for (let i = 0; i < 6; i++) {
        const x = (i * 227 + t * 1.2) % 1040 - 60;
        const y = 92 + ((i * 53) % 70) + Math.sin(t / 22 + i) * 6;
        const ala = Math.sin(t / 8 + i * 1.5) * 4;
        ctx.fillStyle = "rgba(252,252,246,.82)";
        ctx.fillRect(x, y, 5, 2);
        ctx.fillRect(x - 5, y - ala, 5, 2);
        ctx.fillRect(x + 5, y - ala, 5, 2);
      }
      for (let i = 0; i < 15; i++) {
        const x = (i * 163 + t * 2.6) % 1000 - 60;
        const y = 158 + ((i * 71) % 150);
        ctx.fillStyle = `rgba(246,250,250,${(0.04 + 0.05 * Math.abs(Math.sin(t / 28 + i))).toFixed(2)})`;
        ctx.fillRect(x, y, 52, 2);
      }
    },
  },

  /* =========================================================
     SATURNO — arranca el modo galaxia del final. Es el mismo mundo
     del nivel de Saturno de Economía 2. Se camina sobre Titán,
     su luna, con el planeta y sus anillos llenando el cielo, lagos de
     metano, niebla anaranjada y cristales de hielo.
     ========================================================= */
  saturno: {
    nombre: "Saturno",
    cielo: [[0, "#0a0614"], [0.4, "#2a1a3a"], [0.68, "#8a5a3a"], [0.8, "#4a3020"], [1, "#1e140c"]],
    suelo: { cara: "#b08a5a", borde: "#e0b878", tierra: "#5a4028", plataforma: "#4a5a7a", plataformaBorde: "#e8b86a" },
    acento: "#e8b86a",

    bichos: ["anillo", "sonda", "asteroide", "cristal", "gusano", "medusa"],
    nombresBichos: [
      "El Anillo que Mide Fuerza con la Covarianza",
      "La Sonda que Se Sale del Menos Uno al Uno",
      "El Asteroide que Confunde Relación con Causa",
      "El Cristal que Ve Cero y Dice Nada",
      "El Gusano que Usa Pearson para Todo",
      "La Medusa que No Ve el Valor Atípico",
    ],
    andares: ["vuela", "salta", "patrulla", "guardia", "veloz", "vuela"],
    jefe: "reysaturno",
    nombreJefe: "El Rey del Orden",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // las estrellas
      for (let i = 0; i < 70; i++) {
        const x = ((i * 89 - cam * 0.02) % 860 + 860) % 860 - 30;
        const y = (i * 41) % 200;
        const brillo = 0.3 + 0.3 * Math.abs(Math.sin(t / 50 + i * 1.3));
        ctx.fillStyle = `rgba(250,240,230,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 1, 1);
      }

      // SATURNO y sus anillos, enormes, llenando medio cielo
      const sx = 520 - (cam * 0.015) % 200, sy = 120;
      ctx.fillStyle = "rgba(232,184,106,.18)";                  // el anillo de atrás
      ctx.beginPath(); ctx.ellipse(sx, sy, 210, 40, -0.25, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d8a860";                                // el planeta con sus bandas
      ctx.beginPath(); ctx.arc(sx, sy, 92, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.beginPath(); ctx.arc(sx, sy, 92, 0, Math.PI * 2); ctx.clip();
      for (let k = 0; k < 8; k++) {
        ctx.fillStyle = elige(["rgba(200,140,80,.6)", "rgba(240,200,140,.5)", "rgba(170,110,60,.5)"], k);
        ctx.fillRect(sx - 100, sy - 92 + k * 24, 200, 10 + (k % 3) * 4);
      }
      ctx.fillStyle = "rgba(20,10,20,.35)";                     // la sombra del lado nocturno
      ctx.beginPath(); ctx.arc(sx + 40, sy + 20, 92, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = "rgba(240,210,150,.75)";                // los anillos de adelante
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(sx, sy, 180, 32, -0.25, 0, Math.PI); ctx.stroke();
      ctx.strokeStyle = "rgba(200,160,110,.6)";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(sx, sy, 205, 38, -0.25, 0, Math.PI); ctx.stroke();
      ctx.lineWidth = 1;

      // la niebla anaranjada de Titán, en bandas
      repetir(ctx, cam, 320, 0.05, (x, i) => {
        ctx.fillStyle = "rgba(230,150,80,.14)";
        ctx.fillRect(x, 220 + ((i * 31) % 40), 220, 10);
      });

      // las colinas de hielo y roca
      repetir(ctx, cam, 280, 0.12, (x, i) => {
        const alto = 50 + ((i * 23) % 30);
        ctx.fillStyle = elige(["#5a4030", "#4a3424", "#6a4a34"], i);
        ctx.beginPath();
        ctx.moveTo(x, 310); ctx.quadraticCurveTo(x + 80, 310 - alto * 2, x + 190, 310);
        ctx.closePath(); ctx.fill();
      });

      // EL LAGO DE METANO, oscuro y quieto, con los anillos reflejados
      ctx.fillStyle = "#2a2a3a";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 30);
      for (let i = 0; i < 20; i++) {
        const x = (i * 63 - cam * 0.14) % 1000 - 40;
        ctx.fillStyle = "rgba(232,184,106,.22)";
        ctx.fillRect(x, 314 + ((i * 7) % 16), 22, 2);
      }

      // la orilla y LOS CRISTALES DE HIELO
      ctx.fillStyle = "#8a6a44";
      ctx.fillRect(0, 336, CFG.ANCHO_VISTA, 46);
      repetir(ctx, cam, 150, 0.35, (x, i) => {
        const bx = x + 30, base = 360, h = 24 + ((i * 13) % 26);
        ctx.fillStyle = elige(["rgba(160,220,240,.75)", "rgba(190,230,250,.7)", "rgba(130,200,230,.75)"], i);
        ctx.beginPath();
        ctx.moveTo(bx, base); ctx.lineTo(bx + 7, base - h); ctx.lineTo(bx + 14, base); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(bx + 10, base); ctx.lineTo(bx + 16, base - h * 0.6); ctx.lineTo(bx + 22, base); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.6)";
        ctx.fillRect(bx + 6, base - h + 6, 2, h / 2);
      });

      // las rocas del frente
      repetir(ctx, cam, 110, 0.6, (x, i) => {
        ctx.fillStyle = elige(["#5a4028", "#4a3420"], i);
        ctx.fillRect(x + 30, 372, 12 + (i % 3) * 5, 8);
      });
      ctx.fillStyle = "#4a3420";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // la nieve de metano, lenta y dorada
      for (let i = 0; i < 45; i++) {
        const x = (i * 83 + Math.sin(t / 40 + i) * 20) % 860 - 30;
        const y = (i * 61 + t * 0.6) % 420;
        ctx.fillStyle = "rgba(250,220,170,.45)";
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },

  /* =========================================================
     JÚPITER — tercera parada del modo galaxia del final. Es el mismo
     mundo del nivel de Júpiter de Economía 1.
     ========================================================= */
  jupiter: {
    nombre: "Júpiter",
    cielo: [[0, "#04060e"], [0.45, "#141a30"], [0.7, "#2a3a5a"], [0.8, "#3a4a5a"], [1, "#141c24"]],
    suelo: { cara: "#c8d8e0", borde: "#eef6fa", tierra: "#6a7a88", plataforma: "#8a5a3a", plataformaBorde: "#f2c84a" },
    acento: "#e8763a",

    bichos: ["lentes", "boletoj", "cajota", "escalonj", "dni", "lunita"],
    nombresBichos: [
      "Los Lentes que Confunden Pendiente con Intercepto",
      "El Boleto que No Ve Desaparecer el Error",
      "La Cajota que Cambia los Signos",
      "La Escalera que Lee Mal el R Cuadrado",
      "El DNI que Usa Pearson para Todo",
      "La Lunita que No Minimiza los Cuadrados",
    ],
    andares: ["guardia", "veloz", "patrulla", "salta", "guardia", "vuela"],
    jefe: "jupiterino",
    nombreJefe: "El Señor de la Recta",

    fondo(ctx, cam, t) {
      const elige = (a, n) => a[((n % a.length) + a.length) % a.length];

      // las estrellas
      for (let i = 0; i < 80; i++) {
        const x = ((i * 101 - cam * 0.02) % 860 + 860) % 860 - 30;
        const y = (i * 47) % 210;
        const brillo = 0.3 + 0.35 * Math.abs(Math.sin(t / 45 + i * 0.9));
        ctx.fillStyle = `rgba(230,240,255,${brillo.toFixed(2)})`;
        ctx.fillRect(x, y, 1, 1);
      }

      // JÚPITER, gigante, con sus franjas y la gran mancha roja girando
      const jx = 250 - (cam * 0.012) % 160, jy = 150, jr = 120;
      ctx.save();
      ctx.beginPath(); ctx.arc(jx, jy, jr, 0, Math.PI * 2); ctx.clip();
      for (let k = 0; k < 14; k++) {
        ctx.fillStyle = elige(["#d8b490", "#c08a5a", "#ead2b0", "#a86a44", "#e0c4a0"], k);
        ctx.fillRect(jx - jr, jy - jr + k * 18, 2 * jr, 18);
      }
      const mx = jx + ((t * 0.15) % 260) - 130;                 // la mancha roja se va moviendo
      ctx.fillStyle = "#b8442a";
      ctx.beginPath(); ctx.ellipse(mx, jy + 34, 26, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(240,200,170,.5)";
      ctx.beginPath(); ctx.ellipse(mx, jy + 34, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(10,10,30,.35)";                     // el lado de la noche
      ctx.beginPath(); ctx.arc(jx + 60, jy + 10, jr, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // ÍO a lo lejos, amarillo, con un volcán que escupe azufre
      const ix = 640 - (cam * 0.03) % 300, iy = 70;
      ctx.fillStyle = "#e8c84a";
      ctx.beginPath(); ctx.arc(ix, iy, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c86a2a";
      ctx.fillRect(ix - 6, iy - 4, 4, 4); ctx.fillRect(ix + 4, iy + 5, 5, 3);
      const sube = (t % 60) / 60;
      ctx.fillStyle = `rgba(150,180,255,${(0.6 - sube * 0.6).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(ix + 2, iy - 16 - sube * 18, 3 + sube * 6, 0, Math.PI * 2); ctx.fill();

      // las crestas de hielo lejanas
      repetir(ctx, cam, 260, 0.12, (x, i) => {
        const alto = 30 + ((i * 19) % 30);
        ctx.fillStyle = elige(["#8aa0b4", "#7a90a6", "#9ab0c4"], i);
        ctx.beginPath();
        ctx.moveTo(x, 306); ctx.lineTo(x + 50, 306 - alto); ctx.lineTo(x + 70, 306 - alto + 8);
        ctx.lineTo(x + 140, 306); ctx.closePath(); ctx.fill();
      });

      // LA LLANURA DE HIELO de Europa, con las grietas rojizas
      ctx.fillStyle = "#b0c4d2";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 76);
      ctx.fillStyle = "#d4e4ee";
      ctx.fillRect(0, 306, CFG.ANCHO_VISTA, 4);
      repetir(ctx, cam, 140, 0.35, (x, i) => {
        ctx.strokeStyle = "rgba(160,80,50,.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, 318 + (i % 3) * 10);
        ctx.lineTo(x + 40, 326 + ((i * 7) % 12));
        ctx.lineTo(x + 90, 316 + ((i * 11) % 18));
        ctx.lineTo(x + 140, 330);
        ctx.stroke();
        ctx.lineWidth = 1;
      });

      // los géiseres de agua que salen por las grietas
      repetir(ctx, cam, 330, 0.45, (x, i) => {
        const bx = x + 80, fase = ((t + i * 37) % 90) / 90;
        ctx.fillStyle = "#e8f4fa";
        ctx.fillRect(bx - 6, 356, 12, 4);
        if (fase < 0.6) {
          const h = 20 + fase * 70;
          ctx.fillStyle = `rgba(220,240,255,${(0.7 - fase).toFixed(2)})`;
          ctx.fillRect(bx - 2, 356 - h, 4, h);
          ctx.beginPath(); ctx.arc(bx, 356 - h, 6 + fase * 6, 0, Math.PI * 2); ctx.fill();
        }
      });

      // los bloques de hielo del frente
      repetir(ctx, cam, 120, 0.6, (x, i) => {
        ctx.fillStyle = elige(["#d8eaf4", "#c0d6e4", "#e8f4fa"], i);
        ctx.fillRect(x + 20, 368, 16 + (i % 3) * 6, 12);
        ctx.fillStyle = "rgba(255,255,255,.7)";
        ctx.fillRect(x + 22, 370, 4, 4);
      });
      ctx.fillStyle = "#8aa0b4";
      ctx.fillRect(0, 380, CFG.ANCHO_VISTA, 4);
    },

    clima(ctx, t) {
      // escarcha que brilla y flota
      for (let i = 0; i < 35; i++) {
        const x = (i * 97 + t * 0.5) % 860 - 30;
        const y = 120 + ((i * 53) % 260) + Math.sin(t / 25 + i) * 5;
        const b = 0.3 + 0.4 * Math.abs(Math.sin(t / 15 + i));
        ctx.fillStyle = `rgba(230,245,255,${b.toFixed(2)})`;
        ctx.fillRect(x, y, 2, 2);
      }
    },
  },
};

/** Pinta el cielo del tema (degradado vertical). */
export function pintarCielo(ctx, tema) {
  const g = ctx.createLinearGradient(0, 0, 0, CFG.ALTO_VISTA);
  (TEMAS[tema] || TEMAS.puerto).cielo.forEach(([p, c]) => g.addColorStop(p, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CFG.ANCHO_VISTA, CFG.ALTO_VISTA);
}

/** Dibuja un bloque de suelo o plataforma con los colores del tema. */
export function pintarTile(ctx, tema, tipo, px, py) {
  const p = (TEMAS[tema] || TEMAS.puerto).suelo;
  if (tipo === "suelo") {
    ctx.fillStyle = p.cara; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = p.borde; ctx.fillRect(px, py, T, 6);
    ctx.fillStyle = "rgba(0,0,0,.16)";
    ctx.fillRect(px + 4, py + 12, 8, 5); ctx.fillRect(px + 20, py + 21, 7, 5);
  } else if (tipo === "tierra") {
    ctx.fillStyle = p.tierra; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = "rgba(0,0,0,.14)";
    ctx.fillRect(px + 6, py + 7, 6, 5); ctx.fillRect(px + 19, py + 18, 6, 5);
  } else { // plataforma
    ctx.fillStyle = p.plataforma; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = p.plataformaBorde; ctx.fillRect(px, py, T, 5);
    ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(px, py + T - 4, T, 4);
  }
}
