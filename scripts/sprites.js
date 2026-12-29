/**
 * sprites.js — pixel art original, escrito como texto.
 *
 * Cada sprite es una lista de filas donde cada letra es un color de su paleta
 * y el punto "." es transparente. Se puede editar en cualquier editor de texto:
 * cambia una letra y cambia el dibujo. Todas las filas de un sprite deben medir
 * lo mismo (hay una comprobación automática al cargar).
 *
 * Al iniciar, cada sprite se "cocina" una sola vez en un lienzo fuera de pantalla
 * y luego se dibuja con drawImage, que es muchísimo más rápido que pintar
 * píxel por píxel en cada cuadro.
 */

/* ---------------------------------------------------------------
   PALETAS
   --------------------------------------------------------------- */
const P_JOSE = {
  p: "#ff5470", P: "#c2264a",           // gorra y visera
  s: "#ffd9a0", o: "#2b1b3d",           // piel y ojos
  c: "#38bdf8", C: "#0e7fb8",           // polo
  b: "#2c2a6b", z: "#171533",           // pantalón y zapatos
  m: "#ffd166",                          // mochila
};
const P_GAVIOTA = { w: "#f2f6ff", g: "#b9c6da", y: "#ffb020", k: "#241a2e" };
const P_ANCLA   = { a: "#9fb4c7", A: "#6c8195", r: "#e8654f", k: "#241a2e", w: "#ffffff" };
const P_CONTE   = { c: "#ff7847", C: "#c14a22", k: "#241a2e", w: "#ffffff", y: "#ffd166" };
const P_PULPO   = { p: "#a45cff", P: "#6b2fb5", w: "#ffffff", k: "#241a2e", y: "#ffd166" };
const P_PALOMA  = { g: "#9aa7c7", G: "#6b769a", w: "#eef2ff", y: "#ffb020", k: "#241a2e", v: "#67e8c3" };
const P_COMETA  = { r: "#ff5470", y: "#ffd166", c: "#38bdf8", k: "#241a2e", w: "#ffffff" };
const P_CONO    = { n: "#ff9f45", N: "#d96a1c", w: "#ffffff", k: "#241a2e" };
const P_COMBI   = { c: "#4ade80", C: "#1f9d5a", v: "#bde8ff", k: "#241a2e", y: "#ffd166", w: "#ffffff", r: "#ff5470" };
const P_OBJ     = { y: "#ffd166", Y: "#c9922a", w: "#fff6d8", k: "#241a2e",
                    r: "#ff5470", g: "#4ade80", c: "#38bdf8", s: "#f2f6ff", b: "#2c2a6b" };

/* ---------------------------------------------------------------
   PERSONAJE — José, el cachimbo economista (11 × 15)
   --------------------------------------------------------------- */
const JOSE_QUIETO = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "..bbb.bbb..",
  "..bbb.bbb..",
  ".zzz...zzz.",
];
const JOSE_PASO_A = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "..bbbbbb...",
  "...bb.bbb..",
  "..zzz..zzz.",
];
const JOSE_PASO_B = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "...sssss...",
  ".mcccccccm.",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  "...bbbbbb..",
  "..bbb.bb...",
  ".zzz..zzz..",
];
const JOSE_SALTA = [
  "...ppppp...",
  "..ppppppp..",
  ".PPPPPPPPP.",
  "..sssssss..",
  "..sosssos..",
  "..sssssss..",
  "s..sssss..s",
  "smcccccccms",
  ".mcccccccm.",
  ".mcccccccm.",
  "..CCCCCCC..",
  "..bbbbbbb..",
  ".bbb...bbb.",
  ".bb.....bb.",
  "zzz.....zzz",
];

/* ---------------------------------------------------------------
   BICHOS DEL CALLAO (14 × 12)
   --------------------------------------------------------------- */
const GAVIOTA = [
  "....wwwww.....",
  "...wwwwwww....",
  "..wwkwwwwww...",
  "..wwwwwwwwyy..",
  ".wwwwwwwwwy...",
  ".gwwwwwwww....",
  ".ggwwwwww.....",
  "..gggwww......",
  "...gggg.......",
  "....y..y......",
  "....y..y......",
  "...yy..yy.....",
];
const ANCLA = [
  "....aaaa......",
  "...akkkka.....",
  "...akwwka.....",
  "....aaaa......",
  "..aaaaaaaa....",
  "....aAAa......",
  "....aAAa......",
  "..r.aAAa.r....",
  ".rrraAAarrr...",
  ".rraaAAaarr...",
  "..raaaaaar....",
  "...aa..aa.....",
];
const CONTENEDOR = [
  "..cccccccccc..",
  ".cCCCCCCCCCCc.",
  ".cwkcccccckwc.",
  ".cCCCCCCCCCCc.",
  ".cyyccccccyyc.",
  ".cCCCCCCCCCCc.",
  ".ccccwwwwcccc.",
  ".cCCCCCCCCCCc.",
  ".cccccccccccc.",
  "..CCCCCCCCCC..",
  "...cc....cc...",
  "...cc....cc...",
];
const PULPO = [  // jefe del Callao (20 × 16)
  ".....pppppppp.......",
  "...pppppppppppp.....",
  "..pppppppppppppp....",
  "..ppwwwppppwwwpp....",
  "..ppwkwppppwkwpp....",
  "..ppwwwppppwwwpp....",
  "..pppppppppppppp....",
  "..ppppyyyyyypppp....",
  "..pppppppppppppp....",
  "...pppppppppppp.....",
  "..PppPppPppPppP.....",
  ".PpP.PpP.PpP.PpP....",
  ".Pp...Pp...Pp..P....",
  ".P.....P....P.......",
  "....................",
  "....................",
];

/* ---------------------------------------------------------------
   BICHOS DE SAN MIGUEL (14 × 12)
   --------------------------------------------------------------- */
const PALOMA = [
  "....gggg......",
  "...ggggggg....",
  "..ggkgggggg...",
  "..gggggggyy...",
  ".Gggggggg.....",
  ".GGgggggg.....",
  ".GGGwwwgg.....",
  "..GGGwwg......",
  "...GGGg.......",
  "....y..y......",
  "....y..y......",
  "...vv..vv.....",
];
const COMETA = [
  "......r.......",
  ".....rrr......",
  "....rryyr.....",
  "...rryyyyr....",
  "..rryyccyyr...",
  ".rryycckcyyr..",
  "..ryycccyyr...",
  "...ryyyyyr....",
  "....ryyyr.....",
  ".....rwr......",
  "......w.......",
  ".....w.w......",
];
const CONO = [
  "......nn......",
  "......nn......",
  ".....nnnn.....",
  ".....nwwn.....",
  "....nnwwnn....",
  "....nkkkkn....",
  "...nnnnnnnn...",
  "...nwwwwwwn...",
  "..nnnnnnnnnn..",
  "..NNNNNNNNNN..",
  ".NNNNNNNNNNNN.",
  ".NNNNNNNNNNNN.",
];
const COMBI = [  // jefe de San Miguel (20 × 16)
  "....cccccccccccc....",
  "...ccccccccccccccc..",
  "..cvvvvcccvvvvcccc..",
  "..cvvvvcccvvvvcccc..",
  "..cccccccccccccccc..",
  "..cyycccccccccyycc..",
  "..cccccccccccccccc..",
  "..crrccccccccccrcc..",
  "..cccccccccccccccc..",
  "..CCCCCCCCCCCCCCCC..",
  "..CCwwCCCCCCCwwCCC..",
  "...CkkkC....CkkkC...",
  "...CkkkC....CkkkC...",
  "....kkk......kkk....",
  "....................",
  "....................",
];

/* ---------------------------------------------------------------
   OBJETOS (12 × 12)
   --------------------------------------------------------------- */
const MONEDA_A = [
  "....yyyy....",
  "..yyYYYYyy..",
  "..yYwwwwYy..",
  ".yYwwYYwwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwYYYYwYy.",
  ".yYwwYYwwYy.",
  "..yYwwwwYy..",
  "..yyYYYYyy..",
  "....yyyy....",
];
const MONEDA_B = [
  ".....yy.....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  "....yYYy....",
  ".....yy.....",
];
const BLOQUE = [
  "YYYYYYYYYYYY",
  "YyyyyyyyyyyY",
  "YyykkkkkyyyY",
  "YyykkykkyyyY",
  "YyyyyykkyyyY",
  "YyyyykkyyyyY",
  "YyyykkyyyyyY",
  "YyyyyyyyyyyY",
  "YyyykkyyyyyY",
  "YyyykkyyyyyY",
  "YyyyyyyyyyyY",
  "YYYYYYYYYYYY",
];
const BLOQUE_USADO = [
  "kkkkkkkkkkkk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kYYYYYYYYYYk",
  "kkkkkkkkkkkk",
];
const PUA = [
  "............",
  "............",
  "............",
  "............",
  "..s......s..",
  "..ss....ss..",
  ".sss.s..sss.",
  ".sss.ss.sss.",
  "ssssssssssss",
  "ssssssssssss",
  "bbbbbbbbbbbb",
  "bbbbbbbbbbbb",
];
const ITEM_VIDA = [   // 1-UP que sale de un bloque
  "............",
  "..rr....rr..",
  ".rrrr..rrrr.",
  "rrrrrrrrrrrr",
  "rrrrrrrrrrrr",
  "rrrrrrrrrrrr",
  ".rrrrrrrrrr.",
  "..rrrrrrrr..",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  "............",
];
const ITEM_ESTRELLA = [   // vuelve grande a José
  ".....yy.....",
  "....yyyy....",
  "....yyyy....",
  "yyyyyyyyyyyy",
  ".yyyyyyyyyy.",
  "..yyyyyyyy..",
  "..yyywwyyy..",
  "..yyyyyyyy..",
  ".yyyy..yyyy.",
  ".yyy....yyy.",
  "..y......y..",
  "............",
];
/* ---------------------------------------------------------------
   BICHOS DE PUEBLO LIBRE (14 × 12)
   --------------------------------------------------------------- */
const CUY = [
  "..............",
  "...bbbbbb.....",
  "..bbbbbbbb....",
  ".bbkbbbbbbb...",
  ".bbbbbbbbbbb..",
  ".wwbbbbbbbbb..",
  ".wwwbbbbbbbb..",
  "..wwbbbbbbb...",
  "...wwwbbbb....",
  "....y..y......",
  "....y..y......",
  "...yy..yy.....",
];
const P_CUY = { b: "#a8703f", k: "#241a2e", w: "#f2f6ff", y: "#ffb020" };

const FAROL = [   // farol colonial que se apagó de tanto discutir
  ".....kk.....",
  "....kkkk....",
  "...kyyyyk...",
  "..kyyyyyyk..",
  "..kyywwyyk..",
  "..kyywwyyk..",
  "..kyyyyyyk..",
  "...kyyyyk...",
  "....kkkk....",
  ".....kk.....",
  ".....kk.....",
  "....kkkk....",
];
const P_FAROL = { k: "#3b2a1a", y: "#ffd166", w: "#fff6d8" };

const TORITO = [  // Torito de Pucará: jefe de Pueblo Libre (20 × 16)
  "....................",
  "...cc..........cc...",
  "..cccc........cccc..",
  "...rrrrrrrrrrrrrr...",
  "..rrwwrrrrrrwwrrrr..",
  "..rrwkrrrrrrwkrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rryyrrrrrryyrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rrrggrrrrggrrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "..rrrrrrrrrrrrrrrr..",
  "...kk..kk..kk..kk...",
  "...kk..kk..kk..kk...",
  "....................",
  "....................",
];
const P_TORITO = { r: "#d9552f", c: "#f2e2c4", w: "#ffffff", k: "#241a2e", y: "#ffd166", g: "#4ade80" };

const FLOR = [   // la flor del Campo de Marte (12 × 12)
  "............",
  "....ppp.....",
  "...ppppp....",
  "..ppyyyypp..",
  "..ppywwypp..",
  "..ppyyyypp..",
  "...ppppp....",
  "....ppp.....",
  ".....g......",
  "....gg......",
  ".....g......",
  "....ggg.....",
];
const P_FLOR = { p: "#ff5ea8", y: "#ffd166", w: "#fff6d8", g: "#3f9d55" };

const BANCA = [   // banca del parque, siempre descuadrada (14 × 12)
  "..............",
  "..............",
  ".mmmmmmmmmmmm.",
  ".m..........m.",
  ".mmmmmmmmmmmm.",
  "..............",
  "mmmmmmmmmmmmmm",
  "mmmmmmmmmmmmmm",
  ".k..........k.",
  ".k..........k.",
  ".k..........k.",
  ".kk........kk.",
];
const P_BANCA = { m: "#c98a5e", k: "#3b2a1a" };

const ARDILLA = [   // ardilla con cola de tajada de pastel (13 × 12)
  ".........ttt.",
  "........tt.tt",
  "..bb....tt.tt",
  ".bbbb...tt.tt",
  ".bkbb...ttttt",
  ".bbbbbbbtttt.",
  "..bbbbbbbbtt.",
  "..wbbbbbbbtt.",
  "..wwbbbbbtt..",
  "...wwbbbb....",
  "...kk..kk....",
  "..kkk..kkk...",
];
const P_ARDILLA = { b: "#b5651d", t: "#d98c3f", k: "#241a2e", w: "#f2f6ff" };

const MONUMENTO = [  // jefe de Jesús María: el monumento sin leyenda (20 × 16)
  "........cccc........",
  ".......cccccc.......",
  ".......ckkckc.......",
  ".......cccccc.......",
  "....c...cccc...c....",
  "....cccccccccccc....",
  "........cccc........",
  ".......cccccc.......",
  ".......cccccc.......",
  "......cccccccc......",
  ".....gggggggggg.....",
  "....gggggggggggg....",
  "....gggyyyyyyggg....",
  "....gggggggggggg....",
  "...gggggggggggggg...",
  "...gggggggggggggg...",
];
const P_MONUMENTO = { c: "#9db4c0", g: "#6b7683", k: "#2b3440", y: "#ffd166" };

const GLOBO = [   // globo de la feria: se le va la colita para cualquier lado (12 × 12)
  "....rrrr....",
  "...rrrrrr...",
  "..rrrrrrrr..",
  "..rrrrwwrr..",
  "..rrrrrrrr..",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  ".....kk.....",
  "......k.....",
  ".....k......",
  "......k.....",
];
const P_GLOBO = { r: "#e0396b", w: "#ffd9e4", k: "#f2f6ff" };

const DIANA = [   // tiro al blanco: dos aros, dos modas (12 × 12)
  "............",
  "...rrrrrr...",
  "..rwwwwwwr..",
  ".rwwrrrrwwr.",
  ".rwrrwwrrwr.",
  ".rwrwkkwrwr.",
  ".rwrwkkwrwr.",
  ".rwrrwwrrwr.",
  ".rwwrrrrwwr.",
  "..rwwwwwwr..",
  "...rrrrrr...",
  "............",
];
const P_DIANA = { r: "#e0396b", w: "#f2f6ff", k: "#ffd166" };

const ALGODON = [   // algodón de azúcar: gordito como una barra (12 × 12)
  "............",
  "...ppppp....",
  "..ppppppp...",
  ".ppppppppp..",
  ".ppppppppp..",
  "..ppppppp...",
  "...ppppp....",
  "....www.....",
  ".....w......",
  ".....w......",
  ".....w......",
  "............",
];
const P_ALGODON = { p: "#f472b6", w: "#e8dcc0" };

const PAYASO = [  // jefe de Lince: el payaso que mete todo en un solo plano (20 × 16)
  "...rr..........rr...",
  "..rrrr........rrrr..",
  "..rrrrr......rrrrr..",
  "....ccccccccccc.....",
  "...ccccccccccccc....",
  "...cckkccccckkcc....",
  "...ccccccccccccc....",
  "...cccccrrrccccc....",
  "...cckkkkkkkkkcc....",
  "....ccccccccccc.....",
  "......bbbbbbb.......",
  ".....bbyyyyybb......",
  "....bbbyyyyybbb.....",
  "....bbbbbbbbbbb.....",
  ".....bb.....bb......",
  "....kkk.....kkk.....",
];
const P_PAYASO = { r: "#e0396b", c: "#f7e3d0", k: "#241a2e", b: "#5b8ff0", y: "#ffd166" };

const MALETIN = [   // maletín de oficina: redondea como se le antoja (12 × 12)
  "............",
  "....kkkk....",
  "....k..k....",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbyybbb..",
  "..bbbyybbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "..bbbbbbbb..",
  "............",
];
const P_MALETIN = { b: "#7a4a2c", k: "#3b2a1a", y: "#ffd166" };

const CORBATA = [   // corbata de San Isidro: elegante pero sin unidad de medida (12 × 12)
  "............",
  "...ww..ww...",
  "...wwwwww...",
  "....rrrr....",
  "....rrrr....",
  "....rrrr....",
  "...rrrrrr...",
  "...rrrrrr...",
  "...rrrrrr...",
  "....rrrr....",
  ".....rr.....",
  "............",
];
const P_CORBATA = { r: "#c02d4a", w: "#f2f6ff" };

const CAFE = [   // café del Olivar: se le acumula de a pocos (12 × 12)
  "............",
  "...vvv......",
  "..v.v.v.....",
  "............",
  ".wwwwwwww...",
  ".wkkkkkkw...",
  ".wkkkkkkwww.",
  ".wkkkkkkw.w.",
  ".wkkkkkkwww.",
  "..wwwwwww...",
  "...wwwww....",
  "............",
];
const P_CAFE = { w: "#f2f6ff", k: "#5b3a22", v: "#c9d4e0" };

const EJECUTIVO = [  // jefe de San Isidro: el ejecutivo que no sabe dónde partir (20 × 16)
  ".......kkkkkk.......",
  "......kkkkkkkk......",
  "......ccccccccc.....",
  ".....ccccccccccc....",
  ".....cckkcccckkcc...",
  ".....ccccccccccc....",
  ".....ccckkkkkccc....",
  "......ccccccccc.....",
  "....nnnnwwwnnnn.....",
  "...nnnnnwrwnnnnn....",
  "...nnnnnwrwnnnnn....",
  "...nnnnnnwnnnnnn....",
  "...nnnnnnnnnnnnn....",
  "...nnnn.....nnnn....",
  "...nnnn.....nnnn....",
  "..kkkkk.....kkkkk...",
];
const P_EJECUTIVO = { k: "#241a2e", c: "#f7d9bd", n: "#2f3a56", w: "#f2f6ff", r: "#c02d4a" };

const PARAPENTE = [   // parapente del malecón: su polígono nunca cierra (14 × 12)
  "..............",
  "...mmmmmmmm...",
  "..mmmmmmmmmm..",
  ".mmmmmmmmmmmm.",
  "..w........w..",
  "...w......w...",
  "....w....w....",
  ".....w..w.....",
  "......cc......",
  ".....kcck.....",
  "......kk......",
  ".....k..k.....",
];
const P_PARAPENTE = { m: "#e0562f", w: "#dfe7ef", c: "#f7d9bd", k: "#2f3a56" };

const TABLA = [   // tabla de surf: deja las barras despegadas (12 × 12)
  "............",
  ".....ww.....",
  "....wwww....",
  "...wwwwww...",
  "...wwrrww...",
  "...wwrrww...",
  "...wwwwww...",
  "...wwrrww...",
  "...wwwwww...",
  "....wwww....",
  ".....ww.....",
  "............",
];
const P_TABLA = { w: "#f2f6ff", r: "#2f7fc4" };

const CANGREJO = [   // cangrejo del acantilado: lee el rango donde no debe (13 × 12)
  ".............",
  ".k.........k.",
  "..k.......k..",
  "...rrrrrrr...",
  "..rrrrrrrrr..",
  ".rrwkrrrkwrr.",
  ".rrrrrrrrrrr.",
  ".rrrrrrrrrrr.",
  "..rrrrrrrrr..",
  "...rrrrrrr...",
  "..k.k...k.k..",
  ".k...k.k...k.",
];
const P_CANGREJO = { r: "#d9482f", w: "#f2f6ff", k: "#241a2e" };

const GATO = [  // jefe de Miraflores: el gato del parque Kennedy (20 × 16)
  "...gg..........gg...",
  "..gggg........gggg..",
  "..ggpg........gpgg..",
  "....gggggggggggg....",
  "...gggggggggggggg...",
  "...ggkkggggggkkgg...",
  "...gggggggggggggg...",
  "...ggggwwppwwgggg...",
  "...gggggwwwwggggg...",
  "....gggggggggggg....",
  ".....gggggggggg.....",
  "....gggggggggggg....",
  "....gggggggggggg....",
  "....gggggggggggg....",
  "...gggg....gggg.....",
  "...kkkk....kkkk.....",
];
const P_GATO = { g: "#8a8d96", k: "#241a2e", p: "#f2a0b8", w: "#f7f2e8" };

const ITEM_CEVICHE = [   // plato de ceviche: una vida más
  "............",
  "....gg......",
  "...ggg......",
  "..wwwwwwww..",
  ".wwrrwwrrww.",
  "wwwwwwwwwwww",
  "wwwwwwwwwwww",
  ".wwwwwwwwww.",
  "..wwwwwwww..",
  "...YYYYYY...",
  "............",
  "............",
];
const ITEM_RAYO = [      // chicha energética: velocidad por unos segundos
  "......yy....",
  ".....yyy....",
  "....yyy.....",
  "...yyyy.....",
  "..yyyyyyy...",
  ".....yyy....",
  "....yyy.....",
  "...yyy......",
  "..yyy.......",
  ".yy.........",
  "............",
  "............",
];
const ITEM_FOCO = [      // pista para usar en una pregunta
  "....wwww....",
  "..wwyyyyww..",
  ".wyyyyyyyyw.",
  ".wyyyyyyyyw.",
  ".wyyyyyyyyw.",
  "..wyyyyyyw..",
  "...wyyyyw...",
  "....kkkk....",
  "....wwww....",
  "....kkkk....",
  ".....kk.....",
  "............",
];
const MOTOTAXI = [   // torito: el vehículo del primer distrito (24 × 14)
  ".......rrrrrrrrrr.......",
  "......rrrrrrrrrrrr......",
  "......RRRRRRRRRRRR......",
  "......r..........r......",
  "...mmmm..........r......",
  "..mvvvm..........r......",
  "..mvvvmmmmmmmmmmmm......",
  "..mmmmmmmmmmmmmmmm......",
  "..mmmmmmmmmmmmmmmm......",
  "...kk........kk.........",
  "..kkkk......kkkk........",
  "..kkkk......kkkk........",
  "...kk........kk.........",
  "........................",
];
const P_MOTO = { r: "#ff5470", R: "#c2264a", m: "#4a5568", v: "#dff4ff", k: "#241a2e", y: "#ffd166" };

const LIMOSINA = [   // para los distritos más pitucos (32 × 12)
  "........kkkkkkkkkkkkkk..........",
  "......kkvvkkvvkkvvkkkk..........",
  "....kkkkkkkkkkkkkkkkkkkk........",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkk....",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkky..",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKKy..",
  "KKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
  "..nnn................nnn........",
  ".nnnnn..............nnnnn.......",
  ".nnwnn..............nnwnn.......",
  ".nnnnn..............nnnnn.......",
  "..nnn................nnn........",
];
const P_LIMO = { k: "#20202e", K: "#12121c", v: "#9fd6f5", y: "#ffd166", w: "#ffffff", n: "#2c2c3a" };

const TAXI = [   // el taxi amarillo de toda la vida (22 × 12)
  "......yyyyyyy.........",
  ".....yvvvvvvy.........",
  "....yyvvvvvvyy........",
  "..yyyyyyyyyyyyyyyy....",
  ".yyyyyyyyyyyyyyyyyy...",
  ".yyyyyyyyyyyyyyyyyy...",
  ".kyyyyyyyyyyyyyyyyk...",
  "..kkk........kkk......",
  ".kkkkk......kkkkk.....",
  ".kkwkk......kkwkk.....",
  ".kkkkk......kkkkk.....",
  "..kkk........kkk......",
];
const P_TAXI = { y: "#ffc93c", v: "#dff4ff", k: "#241a2e", w: "#ffffff" };

const BUS = [   // la combi que se lo lleva al siguiente distrito (24 × 14)
  "...cccccccccccccccccc...",
  "..cccccccccccccccccccc..",
  "..cvvvvcvvvvcvvvvcvvvc..",
  "..cvvvvcvvvvcvvvvcvvvc..",
  "..cccccccccccccccccccc..",
  "..cyyccccccccccccccyyc..",
  "..cccccccccccccccccccc..",
  "..crrccccccccccccccrrc..",
  "..CCCCCCCCCCCCCCCCCCCC..",
  "..CCwwCCCCCCCCCCwwCCCC..",
  "...kkk........kkk.......",
  "...kkk........kkk.......",
  "....k..........k........",
  "........................",
];
const P_BUS = { c: "#38bdf8", C: "#0e7fb8", v: "#dff4ff", k: "#241a2e", y: "#ffd166", w: "#ffffff", r: "#ff5470" };

const BANDERA = [   // checkpoint (12 × 16)
  "..bggggggg..",
  "..bgggggg...",
  "..bggggg....",
  "..bgggg.....",
  "..bggg......",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  "..b.........",
  ".bbb........",
  "bbbbb.......",
];
const META = [      // arco de meta (16 × 16)
  "rrrrrrrrrrrrrrrr",
  "rwwwwwwwwwwwwwwr",
  "rwrrrrrrrrrrrrwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
  "rwr..........rwr",
];

const GUITARRA = [   // guitarra de peña: no sabe acumular (12 × 12)
  "............",
  ".....kk.....",
  ".....kk.....",
  ".....kk.....",
  "....wwww....",
  "...wwwwww...",
  "...wwkkww...",
  "...wwwwww...",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "...wwwwww...",
  "....wwww....",
];
const P_GUITARRA = { w: "#c98a5e", k: "#3b2a1a" };

const AEROSOL = [   // aerosol de los murales: pinta la ojiva con las marcas de clase (12 × 12)
  "............",
  ".....y......",
  "....kkk.....",
  "....kkk.....",
  "...rrrrr....",
  "...rwwwr....",
  "...rwwwr....",
  "...rrrrr....",
  "...rrrrr....",
  "...rrrrr....",
  "...rrrrr....",
  "............",
];
const P_AEROSOL = { r: "#e0396b", w: "#f2f6ff", k: "#241a2e", y: "#8ef2c0" };

const CAJON = [   // cajón peruano: le suena igual «menor que» y «mayor que» (12 × 12)
  "............",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwkkwww..",
  "..wwwkkwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "..k......k..",
  "............",
];
const P_CAJON = { w: "#b5651d", k: "#241a2e" };

const BOHEMIO = [  // jefe de Barranco: el bohemio del Puente de los Suspiros (Est 1) (20 × 16)
  "....kkkkkkkkkk......",
  "...kkkkkkkkkkkk.....",
  "......kkkkkk........",
  "......cccccc........",
  ".....cccccccc.......",
  ".....ckkccckkc......",
  ".....cccccccc.......",
  "......cckkcc........",
  ".....cccccccc.......",
  "....rrrrrrrrrr......",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnnn.....",
  "...nnnn....nnnn.....",
  "...nnnn....nnnn.....",
  "..kkkkk...kkkkk.....",
];
const P_BOHEMIO = { k: "#241a2e", c: "#f7d9bd", n: "#5b4a7a", r: "#e0562f" };
const BOTE = [   // bote del muelle: mete cualquier variable a la serie de tiempo (14 × 12)
  "..............",
  "......k.......",
  "......kww.....",
  "......kwwww...",
  "......kwwwww..",
  "......k.......",
  ".rrrrrrrrrrrr.",
  ".ryyyyyyyyyyr.",
  ".rrrrrrrrrrrr.",
  "..rrrrrrrrrr..",
  "...rrrrrrrr...",
  "....rrrrrr....",
];
const P_BOTE = { r: "#c9553f", y: "#f0c987", w: "#f2f6ff", k: "#5b4630" };

const RED = [   // red de pesca: junta a todos de un tirón, sin tramos (12 × 12)
  "..y..y..y...",
  ".wwwwwwwwww.",
  ".w..w..w..w.",
  ".wwwwwwwwww.",
  ".w..w..w..w.",
  ".wwwwwwwwww.",
  ".w..w..w..w.",
  ".wwwwwwwwww.",
  "..wwwwwwww..",
  "...wwwwww...",
  "....wwww....",
  "............",
];
const P_RED = { w: "#8fa6b8", y: "#e0a03c" };

const PELICANO = [   // pelícano del muelle: cree que todos entran al mismo precio (13 × 12)
  ".............",
  "....kkkk.....",
  "...kwwwwk....",
  "...kwkwwk....",
  "...kwwwwkyy..",
  "...kwwwwkyyy.",
  "....wwwww....",
  "...wwwwwww...",
  "..wwwwwwwww..",
  "...wwwwwww...",
  "....y...y....",
  "...yy...yy...",
];
const P_PELICANO = { w: "#f2f6ff", k: "#6b7683", y: "#e0a03c" };

const PESCADOR = [  // jefe de Chorrillos: el pescador que escoge mal el grafico (20 × 16)
  "......kkkkkkkk......",
  ".....kkkkkkkkkk.....",
  "....kkkkkkkkkkkk....",
  "......cccccccc......",
  ".....cccccccccc.....",
  ".....cckkcckkcc.....",
  ".....cccccccccc.....",
  "......cckkkkcc......",
  ".....cccccccccc.....",
  "....aayyyyyyyyaa....",
  "...aaayyyyyyyyaaa...",
  "...aaayyyyyyyyaaa...",
  "...aaaaaaaaaaaaaa...",
  "...aaaa......aaaa...",
  "...aaaa......aaaa...",
  "..kkkkk....kkkkk....",
];
const P_PESCADOR = { k: "#3b4a5c", c: "#e8b98d", a: "#2f5f7a", y: "#e0b23c" };
const CARRETILLA = [   // carretilla del parque industrial: carga todo de un lado (14 × 12)
  "..............",
  "..........mm..",
  ".........mm...",
  "..rrrrrrrrm...",
  ".rrrrrrrrrr...",
  ".rrrrrrrrrr...",
  "..rrrrrrrr....",
  "...m....m.....",
  "..kkk...m.....",
  ".kkkkk..m.....",
  "..kkk.........",
  "..............",
];
const P_CARRETILLA = { r: "#d9552f", m: "#8a7460", k: "#3b3b3b" };

const LADRILLO = [   // ladrillos apilados: los promedia como si todos pesaran igual (12 × 12)
  "............",
  "............",
  ".rrrrrrrrrr.",
  ".rrrr.rrrrr.",
  ".rrrrrrrrrr.",
  ".kkkkkkkkkk.",
  ".rrrrrrrrrr.",
  ".rrrrrrr.rr.",
  ".rrrrrrrrrr.",
  ".kkkkkkkkkk.",
  ".rrrrrrrrrr.",
  "............",
];
const P_LADRILLO = { r: "#b5503a", k: "#8a7460" };

const CASCO = [   // casco de obra: busca al del medio sin formar la fila (13 × 12)
  ".............",
  ".............",
  ".....www.....",
  "....ywwwy....",
  "...yywwwyy...",
  "...yywwwyy...",
  "..yyywwwyyy..",
  ".yyyyyyyyyyy.",
  "yyyyyyyyyyyyy",
  "kkkkkkkkkkkkk",
  ".............",
  ".............",
];
const P_CASCO = { y: "#e8b13c", w: "#f7d98a", k: "#8a6a2c" };

const CAPATAZ = [  // jefe de Villa El Salvador: busca el centro contando manzanas (20 × 16)
  "......yyyyyy........",
  ".....yyyyyyyy.......",
  "....yyyyyyyyyy......",
  "......cccccc........",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......ckkkkc........",
  ".....cccccccc.......",
  "....nnnnnnnnnn......",
  "...nnnnnnnnnnnn.....",
  "...nnnnnnnnnnww.....",
  "...nnnnnnnnnnww.....",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
];
const P_CAPATAZ = { y: "#e8b13c", c: "#e8b98d", k: "#3b3b3b", n: "#3f6b8a", w: "#f2f6ff" };

const MANIQUI = [   // maniquí de la vereda de Gamarra: cuando todos se repiten igual, no hay moda (12 × 12)
  "....kkkk....",
  "...kkkkkk...",
  "....kkkk....",
  "......k.....",
  "..rrrrrrrr..",
  ".rrrrrrrrrr.",
  ".rrrrrrrrrr.",
  ".rrrrrrrrrr.",
  "..rrrrrrrr..",
  "...kkkkkk...",
  "...kk..kk...",
  "...kk..kk...",
];
const P_MANIQUI = { k: "#8a7a6a", r: "#d0486a" };

const CARRETE = [   // carrete de hilo: dos colores empatados y no elige uno (12 × 12)
  "............",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "...cccrrr...",
  "...cccrrr...",
  "...cccrrr...",
  "...cccrrr...",
  "...cccrrr...",
  "...cccrrr...",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "............",
];
const P_CARRETE = { w: "#6b5a44", c: "#3f8fc4", r: "#e0562f" };

const TIJERA = [   // tijera de cortador: corta el intervalo por donde no era (13 × 12)
  ".............",
  "kk.........kk",
  ".kk.......kk.",
  "..kk.....kk..",
  "...kk...kk...",
  "....kk.kk....",
  ".....kkk.....",
  "....yy.yy....",
  "...yy...yy...",
  "..yy.....yy..",
  "..yy.....yy..",
  "...yy...yy...",
];
const P_TIJERA = { k: "#b8c0c8", y: "#e0562f" };

const JALADOR = [  // jefe de La Victoria: el jalador que le sube lo mismo a todos los precios (20 × 16)
  "......kkkkkkkk......",
  ".....kkkkkkkkkk.....",
  "......cccccccc......",
  "......ckcckcc.......",
  "......cccccccc......",
  ".......ckkkc........",
  "......cccccccc......",
  "...y..aaaaaaaa..y...",
  "..yy.aaaaaaaaaa.yy..",
  "...y.aaaaaaaaaa.y...",
  ".....aaaaaaaaaa.....",
  ".....aaaaaaaaaa.....",
  ".....nnnn.nnnn......",
  ".....nnnn.nnnn......",
  ".....nnnn.nnnn......",
  "....kkkkk.kkkkk.....",
];
const P_JALADOR = { k: "#241a2e", c: "#c99a6a", a: "#e0562f", n: "#2f3a56", y: "#e8c15a" };


const BOLETO = [   // el boleto del tren: pide el dato de la posición sin haber hecho la cola (13 × 12)
  ".............",
  ".............",
  ".wwwwwwwwwww.",
  ".wkkwwwwwwkw.",
  ".wwwwwwwwwww.",
  ".wwrrrrrrrww.",
  ".wwwwwwwwwww.",
  ".wkkwwwwwwkw.",
  ".wwwwwwwwwww.",
  ".w.w.w.w.w.w.",
  ".............",
  ".............",
];
const P_BOLETO = { w: "#f2ead8", k: "#8a7460", r: "#c2264a" };

const TARJETA = [   // la tarjeta del Metro: canta el porcentaje y cree que ese es el valor (14 × 12)
  "..............",
  "..............",
  ".cccccccccccc.",
  ".cyyccccccccc.",
  ".cyycccwwwwcc.",
  ".cccccccccccc.",
  ".ccwwccccwwcc.",
  ".ccwwccccwwcc.",
  ".cccccccccccc.",
  ".cccccccccccc.",
  "..............",
  "..............",
];
const P_TARJETA = { c: "#3f8f55", y: "#e8c15a", w: "#f2f6ff" };

const TOPE = [   // el tope del final de la vía: jura que después de ahí todavía hay percentil (13 × 12)
  ".............",
  ".............",
  "..rrrrrrrrr..",
  "..wwwwwwwww..",
  "..rrrrrrrrr..",
  "..wwwwwwwww..",
  "..rrrrrrrrr..",
  "...kkkkkkk...",
  "..kkkkkkkkk..",
  ".kkk.kkk.kkk.",
  "kkkkkkkkkkkkk",
  ".............",
];
const P_TOPE = { r: "#c2264a", w: "#f2f6ff", k: "#5c5c66" };

const TREN = [  // jefe de San Juan de Lurigancho: el tren que se baja en la estación entera (20 × 16)
  "....................",
  "....wwwwwwwwwwww....",
  "...wwwwwwwwwwwwww...",
  "..wwvvvvvvvvvvvvww..",
  "..wwvvvvvvvvvvvvww..",
  "..wwwwwwwwwwwwwwww..",
  "..wwggggggggggggww..",
  "..wwwwwwwwwwwwwwww..",
  "..wwrrrrrrrrrrrrww..",
  "..wwwwwwwwwwwwwwww..",
  "..wwvvwwwwwwwwvvww..",
  "..wwvvwwwwwwwwvvww..",
  "..wwwwwwwwwwwwwwww..",
  "..kkkkkkkkkkkkkkkk..",
  "...kk..kk..kk..kk...",
  "....................",
];
const P_TREN = { w: "#f2f6ff", v: "#4a6b8a", g: "#3f8f55", r: "#c2264a", k: "#5c5c66" };

const PIEDRA = [   // la piedra que bajó con el huaico: un solo dato y le infla el rango (13 × 12)
  ".............",
  ".............",
  "....gggggg...",
  "...gggggggg..",
  "..gggghhhggg.",
  ".ggggghhhgggg",
  ".ggggghhhgggg",
  ".gggggggggggg",
  "..gggggggggg.",
  "...kkkkkkkk..",
  ".............",
  ".............",
];
const P_PIEDRA = { g: "#8a8078", h: "#a8a098", k: "#5e574c" };

const TERMOMETRO = [   // el termómetro del sol eterno: compara sin mirar el promedio (12 × 12)
  "............",
  "....wwww....",
  "....wrrw....",
  "....wrrw....",
  "....wrrw....",
  "....wrrw....",
  "....wrrw....",
  "...wwrrww...",
  "..wwrrrrww..",
  "..wrrrrrrw..",
  "...wwrrww...",
  "............",
];
const P_TERMOMETRO = { w: "#f2f6ff", r: "#c2264a" };

const CINTA = [   // la cinta métrica: jura que la varianza también sale en metros (14 × 12)
  "..............",
  "..............",
  "...yyyyyyy....",
  "..yyyyyyyyy...",
  ".yyyykkkyyyy..",
  ".yyykkkkkyyy..",
  ".yyyykkkyyyy..",
  "..yyyyyyyyy...",
  "...yyyyyyy....",
  "....wwwwwwwww.",
  "....wkwkwkwkw.",
  "..............",
];
const P_CINTA = { y: "#e8b13c", k: "#5c4632", w: "#f2ead8" };

const CHACARERO = [  // jefe de Chaclacayo: le suma lo mismo a todo y jura que quedó más disperso (20 × 16)
  "....yyyyyyyyyy......",
  "...yyyyyyyyyyyy.....",
  "......cccccc........",
  ".....cccccccc.......",
  ".....cckkcckkc......",
  ".....cccccccc.......",
  "......cmmmmc........",
  ".....vvvvvvvv.......",
  "....vvvvvvvvvv..kk..",
  "...vvvvvvvvvvv..kk..",
  "...vvvvvvvvvvv..kk..",
  "...nnnnnnnnnn.kkkk..",
  "...nnnn..nnnn.......",
  "...nnnn..nnnn.......",
  "..kkkkk..kkkkk......",
  "....................",
];
const P_CHACARERO = { y: "#e8c15a", c: "#c9945c", k: "#5c4632", m: "#3b2a1a", v: "#4f8f6b", n: "#3f5670" };

const NEBLINA = [   // la camanchaca que moja una ladera y deja la otra pelada: nombra la colita al revés (15 × 11)
  "...............",
  "....wwww.......",
  "..wwwwwwww.....",
  ".wwwwwwwwwww...",
  "wwwwwwwwwwwwww.",
  "wwggwwwwwwggww.",
  ".wwwwwwwwwwww..",
  "..wwwwwwwwww...",
  "...w.w..w.w....",
  "...............",
  "...............",
];
const P_NEBLINA = { w: "#dfe6ea", g: "#5a6a74" };

const LUCUMA = [   // la lúcuma de las lomas: le dan la varianza y la mete sin sacarle la raíz (12 × 13)
  "............",
  "......nn....",
  ".....nn.....",
  "...vvvvvv...",
  "..vvvvvvvv..",
  "..aaaaaaaa..",
  ".aaaaaaaaaa.",
  ".aaaakkaaaa.",
  ".aaaakkaaaa.",
  ".aaaaaaaaaa.",
  "..aaaaaaaa..",
  "...aaaaaa...",
  "............",
];
const P_LUCUMA = { n: "#6b4a30", v: "#3f8f5a", a: "#e8a13c", k: "#8a5a20" };

const CABALLO = [   // el caballo de paso con dos pasos: es bimodal y aun así pide Pearson (16 × 13)
  "................",
  "...........kkk..",
  "..........kkkkk.",
  "..........kkcck.",
  "...........cccc.",
  "..kkkkkkkkkccc..",
  ".kkkkkkkkkkkk...",
  "kkkkkkkkkkkkk...",
  "kkkkkkkkkkkkk...",
  ".kkkkkkkkkkkk...",
  ".kk.kkkk.kkk....",
  ".kk.kkkk.kkk....",
  ".ww.wwww.www....",
];
const P_CABALLO = { k: "#6b4a30", c: "#3b2a1a", w: "#2e2620" };

const GUIA = [  // jefe de Pachacámac: sube a medir la puntita sin revisar si el cerro tiene una sola (20 × 16)
  ".....ggggggg........",
  "....ggggggggg.......",
  "....gcccccccg.......",
  "....cckkcckkc.......",
  "....cccccccc........",
  ".....ccmmcc.........",
  "....vvvvvvvv........",
  "...vvvvvvvvvv.mm....",
  "..cvvvvvvvvvvcmm....",
  "..cvvvvvvvvvvcmm....",
  "...vvvvvvvvvv.mm....",
  "....vvvvvvvv........",
  "....nnnn.nnnn.......",
  "....nnnn.nnnn.......",
  "...kkkkk.kkkkk......",
  "....................",
];
const P_GUIA = { g: "#c2913c", c: "#c9945c", k: "#241a2e", m: "#8a6a48", v: "#3f7a4a", n: "#4a5a6b" };

const SOMBRILLA = [   // la sombrilla de Ancón: la planta en el promedio creyendo que ahí va la mediana (15 × 13)
  "...............",
  "......rrr......",
  "....rrwwwrr....",
  "..rrrwwwwwrrr..",
  ".rrrwwwwwwwrrr.",
  "rrrwwwwwwwwwrrr",
  "ddddddddddddddd",
  "......kkk......",
  ".......k.......",
  ".......k.......",
  ".......k.......",
  ".......k.......",
  "......kkk......",
];
const P_SOMBRILLA = { r: "#c2264a", w: "#f2ead8", d: "#8a1c38", k: "#8a9099" };

const FLOTADOR = [   // el flotador que se olvidó del 1,5 al armar los límites (14 × 12)
  "..............",
  "....rrrrrr....",
  "..rrrrrrrrrr..",
  ".rrrwwwwwwrrr.",
  ".rrww....wwrr.",
  "rrww......wwrr",
  "rrww......wwrr",
  ".rrww....wwrr.",
  ".rrrwwwwwwrrr.",
  "..rrrrrrrrrr..",
  "....rrrrrr....",
  "..............",
];
const P_FLOTADOR = { r: "#e8823c", w: "#f2ead8" };

const YATE = [   // el yate fondeado lejos: se salió de los límites y cree que el bigote llega hasta él (18 × 13)
  "..................",
  ".........k........",
  ".........ks.......",
  ".........kss......",
  ".........krrr.....",
  ".........kssss....",
  ".........ksssss...",
  "....hhhhhhhhhhh...",
  "...hhhhhhhhhhhhh..",
  "...hbbbbbbbbbbbh..",
  "...hhhhhhhhhhhhh..",
  "....hhhhhhhhhhh...",
  "..................",
];
const P_YATE = { k: "#2e3238", s: "#f2ead8", h: "#2f4a68", b: "#7ec4d8", r: "#c2264a" };

const SALVAVIDAS = [  // jefe de Ancón: decide a ojo quién es atípico en vez de calcular los límites (20 × 16)
  ".....yyyyyyy........",
  "....yyyyyyyyy.......",
  "....cyyyyyyyc.......",
  "....cckkcckkc.......",
  "....cccccccc........",
  ".....cccccc.........",
  "....rrccccrr........",
  ".ccrrrrccrrrrcc.....",
  ".ccrrrrrrrrrrcc.....",
  ".ccrrrrrrrrrrcc.....",
  "...rrrrrrrrrr.......",
  "....rrrrrrrr........",
  "....cccc.cccc.......",
  "....cccc.cccc.......",
  "...kkkkk.kkkkk......",
  "....................",
];
const P_SALVAVIDAS = { y: "#e8c15a", c: "#c9945c", k: "#2e3238", r: "#c2264a" };

const VARILLA = [   // las varillas que asoman de la azotea: promedia los porcentajes sumándolos (13 × 13)
  ".............",
  ".rr.rr.rr.rr.",
  "..r..r..r..r.",
  "..r..r..r..r.",
  "..r..r..r..r.",
  "..r..r..r..r.",
  ".ccccccccccc.",
  "ccccccccccccc",
  "ccccccccccccc",
  ".kkkkkkkkkkk.",
  ".k.........k.",
  ".k.........k.",
  ".............",
];
const P_VARILLA = { r: "#c2703c", c: "#b0aca0", k: "#8a3b2a" };

const MEZCLADORA = [   // la mezcladora que echa porcentajes crudos en vez de factores (15 × 13)
  "...............",
  "....oooooo.....",
  "..oooooooooo...",
  ".oooooooooooo..",
  ".ooookkkkoooo..",
  ".oooooooooooo..",
  "..oooooooooo...",
  "....oooooo.....",
  ".......k.......",
  "....kkkkkkk....",
  "...k.......k...",
  "..kkk.....kkk..",
  "..kkk.....kkk..",
];
const P_MEZCLADORA = { o: "#e8823c", k: "#3b3630" };

const ESCALERA = [   // la escalera al piso que viene: se queda con el factor y no le resta el uno (14 × 13)
  "..............",
  "...........ccc",
  "...........ckk",
  "........cccckk",
  "........ckkkkk",
  ".....ccccckkkk",
  ".....ckkkkkkkk",
  "..ccccckkkkkkk",
  "..ckkkkkkkkkkk",
  "ccccckkkkkkkkk",
  "ckkkkkkkkkkkkk",
  "ckkkkkkkkkkkkk",
  "..............",
];
const P_ESCALERA = { c: "#e8c15a", k: "#8a3b2a" };

const MAESTRO = [  // jefe de Los Olivos: saca el promedio de crecimiento sumando y dividiendo (20 × 16)
  ".....yyyyyyy........",
  "....yyyyyyyyy.......",
  "...yyyyyyyyyyy......",
  "....ccccccccc.......",
  "....cckkcckkc.......",
  ".....cccccc.........",
  "....bbbbbbbb........",
  "..ccbbbbbbbbcc......",
  "..ccbbbbbbbbccmm....",
  "..ccbbbbbbbbccmm....",
  "...bbbbbbbbbb.......",
  "....bbbbbbbb........",
  "....nnnn.nnnn.......",
  "....nnnn.nnnn.......",
  "...kkkkk.kkkkk......",
  "....................",
];
const P_MAESTRO = { y: "#e8c15a", c: "#c9945c", k: "#2e3238", b: "#3f6f9d", n: "#4a4a52", m: "#8a9099" };


const RESORTE = [  // trampolín: se pisa y sale disparado mucho más alto (14 × 9)
  "..............",
  "..pppppppppp..",
  "..pppppppppp..",
  "..kkkkkkkkkk..",
  "...mmmmmmmm...",
  "....mmmmmm....",
  "...mmmmmmmm...",
  ".kkkkkkkkkkkk.",
  "..............",
];
const P_RESORTE = { p: "#e8504f", k: "#2a2438", m: "#cdd3da" };

/* =========================================================
   NAZCA — los geoglifos que se levantaron de la pampa.
   Van con contorno crema sobre cuerpo oscuro para que no se
   pierdan contra la arena, que es del mismo color que ellos.
   ========================================================= */
const COLIBRI = [  // el colibrí de perfil: cree que un evento puede ser más grande que su espacio muestral (16 × 12)
  "................",
  ".......cc.......",
  "......cccc......",
  ".....cccccc.....",
  "....cccccc......",
  "...aaaaaaaaa....",
  "..aaaaaaaalallll",
  "..aaaaaaaaaa....",
  "...aaaaaaaa.....",
  "..aaaaaa........",
  "aaaa............",
  "................",
];
const P_COLIBRI = { a: "#3a2f4a", c: "#2fd08a", l: "#f2ead8" };

const MONO = [     // el mono de la cola en espiral: jura que todo espacio infinito es continuo (16 × 14)
  "................",
  "....mmmm........",
  "...mmmmmm.......",
  "...mlmmlm.......",
  "...mmmmmm.......",
  "....mmmm........",
  "..mmmmmmmm......",
  "..mmmmmmmmm.ll..",
  "...mmmmmmm.l..l.",
  "...mmmmmm..l.ll.",
  "...mm..mm..l....",
  "...mm..mm...llll",
  "..mmm..mmm......",
  "................",
];
const P_MONO = { m: "#e8964f", l: "#f2ead8" };

const ARANA = [    // la araña de las ocho patas: cree que si la intersección de los tres es vacía, son excluyentes de dos en dos (16 × 12)
  "................",
  "l............l..",
  ".l....aa....l...",
  "..l..aaaa..l....",
  "l..l.aaaa.l..l..",
  ".llllaaaallll...",
  ".llllaaaallll...",
  "l..l.aaaa.l..l..",
  "..l..aaaa..l....",
  ".l....aa....l...",
  "l............l..",
  "................",
];
const P_ARANA = { a: "#d8303c", l: "#3a2f4a" };

const ASTRONAUTA = [  // el «astronauta» de la ladera: mete el vacío y todo omega dentro de una partición (14 × 15)
  ".....ccc......",
  "....ccccc.....",
  "....clclc.....",
  "....ccccc.....",
  ".....ccc......",
  "...cccccc.c...",
  "..ccccccccc...",
  "..cccccccc....",
  "..cccccccc....",
  "...cccccc.....",
  "...cc..cc.....",
  "...cc..cc.....",
  "...cc..cc.....",
  "..ccc..ccc....",
  "..............",
];
const P_ASTRONAUTA = { c: "#5aa8e8", l: "#f2ead8" };

const PUQUIO = [   // el puquio en espiral de Cantalloc: suma los dos conjuntos sin restar lo que comparten (14 × 12)
  "..............",
  "..pppppppppp..",
  ".pggggggggggp.",
  ".pgppppppppgp.",
  ".pgpggggggpgp.",
  ".pgpgppppgpgp.",
  ".pgpgppppgpgp.",
  ".pgpggggggpgp.",
  ".pgpppppppppp.",
  ".pgggggggggg..",
  "..pppppppppp..",
  "..............",
];
const P_PUQUIO = { p: "#4a3f2e", g: "#2fb0d8" };

const PILOTO = [   // jefe de Nazca: el único que ve el espacio muestral entero desde arriba, y aun así cuenta mal (18 × 16)
  ".....bbbbbb.......",
  "....bbbbbbbb......",
  "....bssssssb......",
  "....gggggggg......",
  "....gwggggwg......",
  "....ssssssss......",
  ".....ssmmss.......",
  "...wwwwwwwwww.....",
  "..jjjwwwwwwjjj....",
  "..jjjjjjjjjjjj....",
  "..jjjjjjjjjjjj.ww.",
  "..jjjjjjjjjjjj.ww.",
  "...jjjjjjjjjj.....",
  "....nnnn.nnnn.....",
  "...kkkkk.kkkkk....",
  "..................",
];
const P_PILOTO = { b: "#4a2e1c", g: "#2a2438", w: "#f7efe0", s: "#d9a273", m: "#8a3a2e", j: "#6b3420", n: "#2e2a26", k: "#1a1220" };

/* =========================================================
   TRUJILLO — Chan Chan, la marinera y las huacas. El fondo es
   adobe claro, así que acá todo va oscuro o muy saturado.
   ========================================================= */
const FRISO = [    // el friso de los peces volteados: usa combinatorias cuando el orden sí importa (14 × 12)
  "..............",
  ".aaaaaaaaaaaa.",
  ".a..........a.",
  ".a.pppp.....a.",
  ".a.pkppp....a.",
  ".a.pppp.....a.",
  ".a.....pppp.a.",
  ".a....pppkp.a.",
  ".a.....pppp.a.",
  ".a..........a.",
  ".aaaaaaaaaaaa.",
  "..............",
];
const P_FRISO = { a: "#5a4630", p: "#2fb0d8", k: "#f7efe0" };

const PANUELO = [  // la pañoleta de la marinera: usa permutaciones cuando el orden NO importa (14 × 12)
  "..............",
  "...rrrrrr.....",
  "..rwwwwwwr....",
  ".rwwwwwwwwr...",
  "rwwwwwwwwwwr..",
  ".rwwwwwwwwwwr.",
  "..rwwwwwwwwr..",
  "...rwwwwwwr...",
  "....rwwwwr....",
  ".....rwwr.....",
  "......rr......",
  "..............",
];
const P_PANUELO = { w: "#f7efe0", r: "#d8303c" };

const VASIJA = [   // la vasija del mismo diseño repetido: no divide entre los factoriales de lo que se repite (14 × 13)
  "..............",
  ".....vvvv.....",
  ".....vvvv.....",
  "....vvvvvv....",
  "...vvvvvvvv...",
  "..vvvvvvvvvv..",
  "..vwvwvwvwvv..",
  "..vvvvvvvvvv..",
  "..vwvwvwvwvv..",
  "..vvvvvvvvvv..",
  "...vvvvvvvv...",
  "....vvvvvv....",
  "..............",
];
const P_VASIJA = { v: "#a83f2e", w: "#f2e2c4" };

const ADOBE = [    // el adobe del signo más: con dos grupos suma cuando tenía que multiplicar (16 × 11)
  "................",
  "..bbbbbbbbbbbb..",
  ".bbbbbbbbbbbbbb.",
  ".bbbbbbwbbbbbbb.",
  ".bbbbbbwbbbbbbb.",
  ".bbbbwwwwwbbbbb.",
  ".bbbbbbwbbbbbbb.",
  ".bbbbbbwbbbbbbb.",
  ".bbbbbbbbbbbbbb.",
  "..bbbbbbbbbbbb..",
  "................",
];
const P_ADOBE = { b: "#7a5a34", w: "#f2e2c4" };

const PERRO = [    // el perro sin pelo de la huaca: no distingue si el nombre vuelve a la bolsa o no (18 × 12)
  "..................",
  ".....pp....pp.....",
  ".....pp....pp.....",
  "....pppppppppp....",
  "....plppppplp.....",
  "....pppppppppp....",
  "..pppppppppppp....",
  ".ppppppppppppp.pp.",
  ".ppppppppppppp.pp.",
  ".pp..pp..pp..pp...",
  ".pp..pp..pp..pp...",
  "..................",
];
const P_PERRO = { p: "#3a3038", l: "#e8a53c" };

const CURACA = [   // jefe de Trujillo: teje el friso sin saber si cambiar el orden cambia el diseño (18 × 16)
  "...gg......gg.....",
  "...gggggggggg.....",
  "...gggggggggg.....",
  "....ssssssss......",
  "...gsksssksg......",
  "...gssssssssg.....",
  "....ssmmmmss......",
  "...uuuuuuuuuu.....",
  "..uuwwuuwwuuuu....",
  "..uuuuuuuuuuuu....",
  "..uuwwuuwwuuuu....",
  "..uuuuuuuuuuuu....",
  "...uuuuuuuuuu.....",
  "....nnnn.nnnn.....",
  "...kkkkk.kkkkk....",
  "..................",
];
const P_CURACA = { g: "#e8c15a", s: "#c9945c", k: "#241a2e", m: "#8a3a2e", u: "#2f6b7a", w: "#f2e2c4", n: "#3b3630" };

/* =========================================================
   IQUITOS — Belén, el río y la selva. El fondo es verde y
   marrón, así que acá mandan el rojo, el crema y el azul vivo.
   ========================================================= */
const PAICHE = [   // el paiche del porcentaje: da la probabilidad en % cuando en Esta 1 va en decimales (20 × 11)
  "....................",
  ".....ffffff.........",
  "...ffffffffff.....t.",
  "..fffffffffffff..tt.",
  ".flffffrrffffffftttt",
  ".fffffffrrfffffftttt",
  ".fffffffffffffff.tt.",
  "..fffffffffffff...t.",
  "...ffffffffff.......",
  ".....ffffff.........",
  "....................",
];
const P_PAICHE = { f: "#3f4a5a", l: "#f7efe0", r: "#e8503c", t: "#e8503c" };

const CHARAPA = [  // la charapa que no devuelve: confunde el muestreo con reemplazo y el que es sin reemplazo (16 × 10)
  "................",
  ".....cccccc.....",
  "...cccccccccc...",
  "..cyccyccyccyc..",
  "..cccccccccccc..",
  ".ccccccccccccc.h",
  ".ccccccccccccchh",
  "..hh......hh..h.",
  "..hh......hh....",
  "................",
];
const P_CHARAPA = { c: "#2a3a2e", y: "#f0c341", h: "#d8a83c" };

const PEQUEPEQUE = [  // el peque-peque de los denominadores: con reemplazo le cambia el denominador en cada saque (18 × 10)
  "..................",
  "...............kk.",
  "..............kk..",
  ".............kk...",
  "...wwwwwwwwwkk....",
  ".bbbbbbbbbbbbb....",
  "bbbbbbbbbbbbbb....",
  ".bbbbbbbbbbbb.....",
  "..bbbbbbbbbb......",
  "..................",
];
const P_PEQUEPEQUE = { b: "#2f7ad8", w: "#f7efe0", k: "#241a2e" };

const SACO = [     // el saco del «al menos uno»: se pone a sumar casos en vez de irse por el complemento (14 × 13)
  "..............",
  ".....kkk......",
  "....ssssss....",
  "...ssssssss...",
  "..ssssssssss..",
  "..ssssssssss..",
  "..rrrrrrrrrr..",
  "..ssssssssss..",
  "..ssssssssss..",
  "..rrrrrrrrrr..",
  "..ssssssssss..",
  "..ssssssssss..",
  "..............",
];
const P_SACO = { s: "#f2e2c4", r: "#d8303c", k: "#6b4a24" };

const CAMUCAMU = [ // el racimo de camu camu: usa combinatorias cuando el enunciado dice «uno tras otro» (14 × 12)
  "..............",
  ".....gg.......",
  "....gg........",
  "...cc.cc......",
  "..cccccccc....",
  ".cccccccccc...",
  ".ccwcccwccc...",
  ".cccccccccc...",
  "..cccccccc....",
  "...cccccc.....",
  "....cccc......",
  "..............",
];
const P_CAMUCAMU = { c: "#a02050", w: "#f7efe0", g: "#3f8f3a" };

const CASERO = [   // jefe de Iquitos: te vende del saco sin dejarte mirar lo que hay adentro (18 × 16)
  "....kkkkkkkk......",
  "...kkkkkkkkkk.....",
  "....ssssssss......",
  "....sbsssbss......",
  "....ssmmmmss......",
  "...ccccccccc..nnn.",
  "..cccccccccc.nnnnn",
  "..cwwwwwwwwc.nnnnn",
  "..cwwwwwwwwc.nnnnn",
  "..cwwwwwwwwc..nnn.",
  "..cwwwwwwwwc......",
  "...cccccccc.......",
  "....jjjj.jjjj.....",
  "....jjjj.jjjj.....",
  "...bbbbb.bbbbb....",
  "..................",
];
const P_CASERO = { k: "#1f6b4a", s: "#c9945c", b: "#241a2e", m: "#8a3a2e", c: "#d8303c", w: "#f7efe0", n: "#c9a05c", j: "#2f4a6b" };

/* =========================================================
   MONTECARLO — la plaza del casino a la hora dorada. El fondo es
   piedra crema, cobre verde y mar turquesa, así que acá todo va en
   NEGRO DE SMOKING y rojo de casino. Nada crema suelto.
   ========================================================= */
const RULETA = [       // la ruleta: cada tirada es un experimento nuevo, no se acuerda de la anterior (16 × 13)
  "................",
  ".....kkkkkk.....",
  "...kkkkkkkkkk...",
  "..kkrrwwrrrrkk..",
  ".kkrrrrkkrrrrkk.",
  ".kkrrkkkkkkrrkk.",
  ".kkrkkkggkkkrkk.",
  ".kkrkkkggkkkrkk.",
  ".kkrrkkkkkkrrkk.",
  ".kkrrrrkkrrrrkk.",
  "..kkrrrrrrrrkk..",
  "...kkkkkkkkkk...",
  ".....kkkkkk.....",
];
const P_RULETA = { k: "#1f2228", r: "#b3243c", w: "#f2efe4", g: "#d9b24a" };

const CRONOMETRO = [   // el cronómetro del Gran Premio: el tiempo se MIDE, así que es variable continua (14 × 16)
  "..............",
  "......gg......",
  ".....gggg.....",
  "....kkkkkk....",
  "..kkkkkkkkkk..",
  ".kkwwwwwwwwkk.",
  ".kwwwwwwwwwwk.",
  "kkwwwwwwwwwwkk",
  "kkwwwwrwwwwwkk",
  "kkwwwwrwwwwwkk",
  "kkwwwrrrwwwwkk",
  ".kwwwwwwwwwwk.",
  ".kkwwwwwwwwkk.",
  "..kkkkkkkkkk..",
  "....kkkkkk....",
  "..............",
];
const P_CRONOMETRO = { g: "#d9b24a", k: "#2a2e36", w: "#f2efe4", r: "#b3243c" };

const CROUPIER = [     // el croupier del 26: cree que lo que ya salio cambia lo que viene (16 x 17)
  "................",
  "...gggggggggg...",
  "..gggggggggggg..",
  "......ssss......",
  ".....sksskss....",
  ".....ssmmss.....",
  "......ssss......",
  "....wwwwwwww....",
  "...wwwcrrcwww...",
  "..swwccccccwws..",
  "...wwccccccww...",
  "....wwccccww....",
  "....wwwwwwww....",
  "....jjj..jjj....",
  "...kkkk..kkkk...",
  "................",
  "................",
];
const P_CROUPIER = { g: "#2f6b4a", s: "#d9a273", k: "#1b1e26", m: "#8a3a2e", w: "#f2efe4", c: "#1b1e26", r: "#b3243c", j: "#2a2d33" };

const MESA = [         // la mesa de juego cuyas probabilidades no suman uno (18 × 12)
  "..................",
  "..kkkkkkkkkkkkkk..",
  ".kggggggggggggggk.",
  ".kggrrggggggrrggk.",
  ".kggggggggggggggk.",
  ".kgwwgwwgwwgwwggk.",
  ".kggggggggggggggk.",
  "..kkkkkkkkkkkkkk..",
  "...kk........kk...",
  "...kk........kk...",
  "...kk........kk...",
  "..................",
];
const P_MESA = { k: "#3a2a1c", g: "#2f6b4a", r: "#b3243c", w: "#e8dcc0" };

const FICHA = [        // la ficha del hueco: calcula sin despejar la probabilidad que falta (14 × 14)
  "..............",
  "....kkkkkk....",
  "..kkwwkkwwkk..",
  ".kkwwkkkkwwkk.",
  ".kwwkkkkkkwwk.",
  "kkkkkrrrrkkkkk",
  "kkkkrrrrrrkkkk",
  "kkkkrrrrrrkkkk",
  "kkkkkrrrrkkkkk",
  ".kwwkkkkkkwwk.",
  ".kkwwkkkkwwkk.",
  "..kkwwkkwwkk..",
  "....kkkkkk....",
  "..............",
];
const P_FICHA = { k: "#1f2228", w: "#f2efe4", r: "#b3243c" };

const BANQUERO = [     // jefe: el banquero del casino, que no sabe transformar una variable (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  "......ssssss......",
  "......sksskss.....",
  "......ssmmss......",
  ".......ssss.......",
  "....cccccccccc....",
  "...cccwwwwwwccc...",
  "..sccwwwrrwwwccs..",
  "..sccwwwwwwwwccs..",
  "...cccwwwwwwccc...",
  "....cccggggcccc...",
  "....cccccccccc....",
  "....cccc..cccc....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_BANQUERO = { k: "#13161e", s: "#d9a273", c: "#1b1e26", w: "#f2efe4", r: "#b3243c", g: "#d9b24a", m: "#8a3a2e", j: "#23262c" };

const METRO = [    // el vagón del Métro de París, con su librea verde y su rótulo esmaltado (32 × 14)
  "...gggggggggggggggggggggggggg...",
  "..gggggggggggggggggggggggggggg..",
  ".gggwwwwwwwwwwwwwwwwwwwwwwwwggg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwwwwwwwwwwwwwwwwwwwwwwwwwwgg.",
  ".gggggggggggggggggggggggggggggg.",
  ".ggggyyyyyggggggggggggyyyyygggg.",
  ".gggggggggggggggggggggggggggggg.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  "...kkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "....kk..kk............kk..kk....",
  "................................",
];
const P_METRO = { g: "#2f6b4a", w: "#f2efe4", b: "#44586a", y: "#e8c15a", k: "#2a2620" };

/* =========================================================
   BASILEA — la ciudad de Jacob Bernoulli. El fondo es piedra pálida,
   tejado rojo y Rin verde, así que acá los bichos van en NEGRO DE
   TINTA, verde botella y oro. Nada pálido suelto y nada teja.
   ========================================================= */
const DADO = [         // el dado del «cinco o más»: cuenta mal los casos favorables (14 × 12)
  "..............",
  "..kkkkkkkkkk..",
  ".kwwwwwwwwwwk.",
  ".kwkwwwwwwkwk.",
  ".kwwwwwwwwwwk.",
  ".kwwwwkkwwwwk.",
  ".kwwwwkkwwwwk.",
  ".kwwwwwwwwwwk.",
  ".kwkwwwwwwkwk.",
  ".kwwwwwwwwwwk.",
  "..kkkkkkkkkk..",
  "..............",
];
const P_DADO = { k: "#20242c", w: "#f0ece0" };

const MONEDA = [       // la moneda que cambia de peso: cree que la probabilidad de éxito puede variar entre pruebas (14 × 14)
  "..............",
  "....kkkkkk....",
  "..kkggggggkk..",
  ".kggggggggggk.",
  "kkggggwwggggkk",
  "kkggggwwggggkk",
  "kkgwwwwwwwwgkk",
  "kkgwwwwwwwwgkk",
  "kkggggwwggggkk",
  "kkggggwwggggkk",
  ".kggggggggggk.",
  "..kkggggggkk..",
  "....kkkkkk....",
  "..............",
];
const P_MONEDA = { k: "#6b5a2a", g: "#d9b24a", w: "#f0ece0" };

const TAMBOR = [       // el tambor de la Fasnacht: cree que un golpe influye en el siguiente (18 × 12)
  "..................",
  "..kkkkkkkkkkkkkk..",
  ".kwwwwwwwwwwwwwwk.",
  ".kkkkkkkkkkkkkkkk.",
  ".kwkwwwkwwwkwwwkk.",
  ".kkwwwkwwwkwwwkwk.",
  ".kwkwwwkwwwkwwwkk.",
  ".kkwwwkwwwkwwwkwk.",
  ".kkkkkkkkkkkkkkkk.",
  ".kwwwwwwwwwwwwwwk.",
  "..kkkkkkkkkkkkkk..",
  "..................",
];
const P_TAMBOR = { k: "#20242c", w: "#f0ece0" };

const BASILISCO = [    // el basilisco de la fuente, emblema de Basilea: aplica la binomial sin revisar los requisitos (18 × 15)
  "..................",
  "..........rr......",
  ".........rrrr.....",
  "........gggggg....",
  "........ggykgg....",
  ".....gggggggggg...",
  "....gggggggggggg..",
  "...gggggggggggg...",
  "..gggggggggg......",
  "..gggggggg........",
  "...gggggg.........",
  "....gggg..........",
  ".....gg...........",
  "....kk..kk........",
  "..................",
];
const P_BASILISCO = { r: "#c2263a", g: "#3f6b4a", y: "#e8c15a", k: "#20242c" };

const FRASCO = [       // el frasco de la botica: escribe mal la función de probabilidad (12 × 15)
  "............",
  ".....kk.....",
  ".....kk.....",
  "....kkkk....",
  "...kkkkkk...",
  "..kkbbbbkk..",
  "..kbbbbbbk..",
  "..kbwwwwbk..",
  "..kbwwwwbk..",
  "..kbbbbbbk..",
  "..kbbbbbbk..",
  "..kbbbbbbk..",
  "..kkbbbbkk..",
  "...kkkkkk...",
  "............",
];
const P_FRASCO = { k: "#20242c", b: "#2e5a4a", w: "#f0ece0" };

const BOTICARIO = [    // jefe: tiene la fórmula pero no sabe sacarle la media, la varianza ni la utilidad (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  "......ssssss......",
  "......sksskss.....",
  "......ssmmss......",
  ".......ssss.......",
  "....wwwwwwwwww....",
  "...wwwwwwwwwwww...",
  "..swwaaaaaaaawws..",
  "..swwaaaaaaaawws..",
  "...wwaaaaaaaaww...",
  "....waaaaaaaaw....",
  "....waaaaaaaaw....",
  "....wwaaaaaaww....",
  "....jjjj..jjjj....",
  "...kkkkk..kkkkk...",
  "..................",
];
const P_BOTICARIO = { k: "#20242c", s: "#d9a273", w: "#f0ece0", a: "#2e5a4a", m: "#8a3a2e", j: "#2a2d33" };

const TRANVIA = [      // el tranvía verde de Basilea, que es la salida del distrito (32 × 15)
  "..............k.................",
  "...........kkkkkkk..............",
  "...gggggggggggggggggggggggggg...",
  "..gggggggggggggggggggggggggggg..",
  ".gggwwwwwwwwwwwwwwwwwwwwwwwwggg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwbbbbwwwbbbbwwwbbbbwwwbbbbgg.",
  ".ggwwwwwwwwwwwwwwwwwwwwwwwwwwgg.",
  ".gggggggggggggggggggggggggggggg.",
  ".ggggyyyyyggggggggggggyyyyygggg.",
  ".gggggggggggggggggggggggggggggg.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  "...kkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "....kk..kk............kk..kk....",
  "................................",
];
const P_TRANVIA = { g: "#2f7a3e", w: "#f0ece0", b: "#44586a", y: "#e0b24a", k: "#2a2620" };

const BILLETE = [     // el billete de diez marcos: pone la desviación donde va la varianza, N(mu; sigma) en vez de N(mu; sigma cuadrado) (18 × 14)
  "..................",
  "..................",
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  ".kkkkkkvvvvkkvvok.",
  ".kkccckvvvkvvkvvk.",
  ".kkkkkkvvkvvvvkvk.",
  ".kkkkkkvvkvvvvkvk.",
  ".kkccckvkvvvvvvkk.",
  ".kkccckvkkkkkkkkk.",
  ".kokkkkvvvvvvvvvk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
  "..................",
];
const P_BILLETE = { k: "#20201c", v: "#8fae76", c: "#e4e0cc", o: "#c05a3a" };

const BALANZA = [     // la balanza sin estandarizar: no pasa la X a la escala de Z y después busca en la tabla igual (18 × 14)
  "..................",
  ".......kkkk.......",
  ".......kkkk.......",
  "..kkkkkkkkkkkkkk..",
  "..kkkkkkkkkkkkkk..",
  "...k....ss....k...",
  "...ss...ss....k...",
  "kkkkkkk.ss.kkkkkkk",
  ".sssss..ss..sssss.",
  "..kkk...ss...kkk..",
  "........ss........",
  "........ss........",
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
];
const P_BALANZA = { k: "#20201c", s: "#7f94a4" };

const ESPEJO = [      // el espejo de la simetría: usa el truco P(Z>z)=P(Z<-z) y le da vuelta el signo (18 × 14)
  "..................",
  ".....kkkkkkkk.....",
  "....kggggggggk....",
  "....kgbbbggggk....",
  "....kggbbbgggk....",
  "....kgggbbbggk....",
  "....kggggggggk....",
  "....kggggggggk....",
  "....kggggggggk....",
  ".....kkkkkkkk.....",
  "........kk........",
  "........kk........",
  "........kk........",
  ".......kkkk.......",
];
const P_ESPEJO = { k: "#20201c", g: "#9fc0cc", b: "#e4f2f6" };

const JARRA = [       // la jarra que suma en vez de restar: en el intervalo junta las dos áreas acumuladas y se pasa de 1 (18 × 14)
  "..................",
  "....kkkkkk........",
  "..kkkksskkkkk.....",
  "..kkkkkkkkkkk.....",
  "..kkkkkkkkkk......",
  "..kppppppppkkkkk..",
  "..kppppppppk...k..",
  "..kbbbbbbbbk...k..",
  "..kbbbbbbbbk...k..",
  "..kppppppppk...k..",
  "..kppppppppkkkkk..",
  "..kppppppppk......",
  "..kppppppppk......",
  "..kkkkkkkkkk......",
];
const P_JARRA = { k: "#20201c", p: "#c3c8c0", b: "#4a6a9a", s: "#9aa6ae" };

const BIRRETE = [     // el birrete que estandariza de más: pasa el cuantil a Z cuando el cuantil ya trae su probabilidad puesta (18 × 14)
  "..................",
  "..................",
  "..................",
  "...kkkkkrrkkkkk...",
  ".kkkkkkkkkkkkkkkk.",
  ".kkkkkkkkkkkkkrkk.",
  ".....kkkkkkkk.r...",
  ".....knnnnnnk.r...",
  ".....knnnnnnk.r...",
  ".....knnnnnnkrrr..",
  ".....knnnnnnkrrr..",
  ".....kkkkkkkkrrr..",
  ".....kkkkkkkk.....",
  "..................",
];
const P_BIRRETE = { k: "#20201c", n: "#33374a", r: "#c05a3a" };

const TELEGRAFO = [   // el telégrafo al revés: en el proceso inverso va de X a Z, cuando ahora se arranca de la probabilidad (18 × 14)
  "..................",
  "cccck.............",
  "cccck.............",
  "....k......kkkkk..",
  "....k......kbbbk..",
  "...kkkk....ksssk..",
  "...ksskkkkkkbbbk..",
  "...ksskkkkkkkkkk..",
  "..kkkkkkkkkkkkkkk.",
  "..kmmmmmmmmmmmmmk.",
  "..kmkkkkkkkkkkkmk.",
  "..kmmmmmmmmmmmmmk.",
  "..kmmmmmmmmmmmmmk.",
  "..kkkkkkkkkkkkkkk.",
];
const P_TELEGRAFO = { k: "#20201c", m: "#6b4a30", s: "#9aa6ae", b: "#4a6a9a", c: "#e4e0cc" };

const ASTRONOMO = [   // jefe: el astrónomo de Gotinga, que mide una y otra vez y no sabe decidir dónde cortar la curva (18 × 17)
  "....kkkkkkkk......",
  "..kkkkkkkkkkkk....",
  "....kkkkkkkk......",
  "....kpkppkpk.kkkk.",
  "....kppppppk.kkkk.",
  "....kppkkppk..kok.",
  "....kkkkkkkk..kok.",
  "..kkkkcccckkkkkok.",
  "..knnnccccnnnkkok.",
  "..knnnccccnnnkkok.",
  "..knnnccccnnnkkok.",
  "..knnnnccnnnnkkok.",
  "..kkkkkkkkkkkkkkk.",
  "..kkkkkkkkkkkk....",
  "...kkk...kkk......",
  "...kkk...kkk......",
  "..kkkkk.kkkkk.....",
];
const P_ASTRONOMO = { k: "#20201c", p: "#d9a273", n: "#33374a", c: "#e4e0cc", o: "#b58a3c" };

const LOCOMOTORA = [  // la locomotora, que es la salida del distrito (32 × 16)
  "..hhhhh.........................",
  "..hhhhh.........................",
  "....kkkkk.......................",
  ".....kkk..........kkkkkkkk......",
  ".....knk..........kkkkkkkk......",
  ".....knk..........krrrrrrk......",
  ".....knk..........krkkkkrk......",
  ".....knk..........krkcckrkkkkkk.",
  "..kkkkkkkkkkkkkkkkkrkcckrkkmmmk.",
  "..koooooooooooooookrkkkkrkkmmmk.",
  "..knnnnnnnnnnnknnnkrrrrrrkkmmmk.",
  "..kooookooookkkkkokrrrkrrkkmkmk.",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
  ".....kkokk.kkkokkk..kkokk.kkokk.",
  ".....kkkkk.kkkkkkk..kkkkk.kkkkk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.",
];
const P_LOCOMOTORA = { k: "#20201c", n: "#33374a", r: "#8a3a2c", c: "#cfe0e8", m: "#6b4a30", o: "#b58a3c", h: "#b9c3c0" };

const ARPA = [       // el arpa desafinada: confunde el parámetro, que es único, con el estimador, que cambia con cada muestra (18 × 14)
  "..................",
  "...kkkkkkkkkkk....",
  "..kkkbkkkkkkkkk...",
  "..kkko.b.....kk...",
  "..kkko.o.b...kk...",
  "..kk.o.o.o.b.kk...",
  "..kk.o.o.o.o.kk...",
  "..kk.o.o.o.o.bkb..",
  "..kk.o.o.o.o.kko..",
  "..kk.o.o.o.o.kko..",
  "..kk.o.o.o.o.kko..",
  "..kk.o.o.o.o.kko..",
  "..kk.o.o.o.o.kko..",
  "..kkkkkkkkkkkkk...",
];
const P_ARPA = { k: "#23201a", o: "#d8b24a", b: "#e8e0c4" };

const CUCHARA = [    // la cuchara de una sola prueba: cree que una muestra sola ya le cuenta cómo salió la tanda entera (18 × 14)
  ".......kkk........",
  "......kkskk.......",
  "......ks.sk.......",
  ".......kksk.......",
  "........ksk.......",
  "........ksk.......",
  "........ksk.......",
  ".......kkskk......",
  "....kkksssskkk....",
  "...kssssssssssk...",
  "..ksppppppppppsk..",
  "..ksppppppppppsk..",
  "...kssppppppssk...",
  "....kkkkkkkkkk....",
];
const P_CUCHARA = { k: "#23201a", s: "#b8c0c4", p: "#c9a23c" };

const CEBADA = [     // la cebada que no promedia: no ve que el promedio de todos los promedios muestrales da la media poblacional (18 × 14)
  "..k....k....k.....",
  "...k...k...k......",
  "....k..k..k.......",
  ".....k.k.k........",
  "......kkkkk.......",
  "......koook.......",
  ".....kkoookk......",
  ".....kooooook.....",
  "....kkooooookk....",
  "....kooooooook....",
  "....kkooooookk....",
  ".....kooooook.....",
  "......kkoookk.....",
  "....ttt.ktk.ttt...",
];
const P_CEBADA = { k: "#23201a", o: "#d8b24a", t: "#4a7a3a" };

const ESPUMA = [     // la espuma que no baja: no entiende que al agrandar la muestra el error estándar se achica (18 × 14)
  "..kkkeeeeeeeekkk..",
  "..kkeeeeeeeeeekk..",
  "..kkeeeeeeeeeekk..",
  "..kkeeeeeeeeeekk..",
  "..kkeeeeeeeeeekk..",
  "..kkeeeeeeeeeekk..",
  "..kkennenneennkk..",
  "..kknhnnnnnnnnkk..",
  "..kknhnnnnbnnnkk..",
  "..kknhnnnnnnnnkk..",
  "..kknhnnnbnnnnkk..",
  "..kknnnnnnnnnnkk..",
  "..kknnnnnnnnnnkk..",
  "..kkkkkkkkkkkkkk..",
];
const P_ESPUMA = { k: "#23201a", n: "#8a4a1e", e: "#efe6cc", b: "#b5702a", h: "#d9b48a" };

const BARRIL = [     // el barril que no se repone: olvida corregir por población finita cuando el muestreo es sin reemplazo (18 × 14)
  ".......kkkk.......",
  ".......kaak.......",
  "..kkkkkkkkkkkkkk..",
  "..kmmmmmmmmmmmmk..",
  ".aaaaaaaaaaaaaaaa.",
  ".kmmmmmmmmmmmmmmk.",
  ".kmmmmmmmmmmmmmmk.",
  ".kmmmmmmmmmmmammk.",
  ".kmmmmmmmmmmmmmmk.",
  ".kmmmmmmmmmmmmmmk.",
  ".aaaaaaaaaaaaaaaa.",
  "..kmmmmmmmmmmmmk..",
  "..kkkkkkkkkkkkkk..",
  "..................",
];
const P_BARRIL = { k: "#23201a", m: "#8a5a34", a: "#8a9298" };

const DUENDE = [     // el duende que no cree en el teorema: si la variable no es normal se rinde, en vez de invocar el TLC (18 × 14)
  "..................",
  ".....kkkkkkkk.....",
  ".....kkkkkkkk.....",
  ".....kvoooovk.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  ".....kkkkkkkk.....",
  ".....kpkppkpk.....",
  ".....kprrrrpk.....",
  ".....krrrrrrk.....",
  "....kkkkkkkkkk....",
  "....kvvvoovvvk....",
  "....kvvvoovvvk....",
  "....kkkkookkkk....",
];
const P_DUENDE = { k: "#23201a", v: "#3f7a3a", p: "#d9a273", r: "#b5542c", o: "#d8b24a" };

const CERVECERO = [  // jefe: el cervecero de Saint James's Gate, que decide sobre la tanda entera con el vaso que tiene en la mano (18 × 17)
  ".....kkkkkkkk.....",
  "....kkkkkkkkkk....",
  ".....kkkkkkkk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  ".....kprrrrpk.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  "...knoooooooonk...",
  "...knnnnnkkkkkk...",
  "...knnnnnkmmmkk...",
  "...knnnnnkeeekk...",
  "...kkkkkkkkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_CERVECERO = { k: "#23201a", p: "#d9a273", n: "#6b4a30", r: "#b5542c", o: "#8a9298", e: "#efe6cc", m: "#2a1f18" };

const VAGONETA = [   // la vagoneta de la cervecería, que es la salida del distrito (32 × 16)
  "................................",
  "......kkkkkkk.....kkkkkkk.......",
  "......aaaaaaa.....aaaaaaa.......",
  "......kuuuuuk.....kuuuuuk.......",
  "...kkkkkkkkkkkkkkkkkkkkkkkkk....",
  "...kaaaaaaaaaaaaaaaaaaaaaaak....",
  "...kmmmkmmmmkmmmmkmmmmkmmmmk....",
  "...kmmmkmmmmkmmmmkmmmmkmmmmk....",
  "...kmmmkmmmmkmmmmkmmmmkmmmmk....",
  "...kmmmkmmmmkmmmmkmmmmkmmmmk....",
  "...kmmmkmmmmkmmmmkmmmmkmmmmk....",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "..kkkkkkkkkkkkkkkkkkkkkkkkkkk...",
  ".....kkaakkk........kkaakkk.....",
  ".....kkaakkk........kkaakkk.....",
  "......kkkkk..........kkkkk......",
];
const P_VAGONETA = { k: "#23201a", m: "#6b4a30", a: "#8a9298", u: "#8a5a34" };

const COLUMNA = [    // la columna: cree que la inferencial calcula exacto, cuando solo estima (18 × 14)
  "..kkkkkkkkkkkkkk..",
  ".kmmmmmmmmmmmmmmk.",
  ".kmommmmmmmmmmomk.",
  "..kmmmmmmmmmmmmk..",
  "..kmmmmmmmmmmmmk..",
  "...kkmsmsmsmskk...",
  "....kmsmsmsmsk....",
  "....kmsmsmsmsk....",
  "....kmsmsmsmsk....",
  "....kmsmsmsmsk....",
  "....kmsmsmsmsk....",
  "...kkmsmsmsmskk...",
  "..kmmmmmmmmmmmmk..",
  "..kmmmmmmmmmmmmk..",
];
const P_COLUMNA = { k: "#6b6356", m: "#d8cdb2", s: "#9a9078", o: "#c4b99c" };

const LECHUZA = [    // la lechuza: confía en un solo número en vez de en un intervalo (18 × 14)
  "..................",
  "...kkk......kkk...",
  "..kpppkkkkkkpppk..",
  "..kppppppppppppk..",
  "..kppbbbppbbbppk..",
  "...kbbkbbbbkbbk...",
  "..kpbkkkbbkkkbpk..",
  "..kpbbkboobkbbpk..",
  "..kppbbboobbbppk..",
  "..kpppppoopppppk..",
  "..kppdppdppdppdk..",
  "...kdppdppdppdk...",
  "....kpdppdppdk....",
  ".....koodpook.....",
];
const P_LECHUZA = { k: "#2a2418", p: "#a8894e", b: "#e8dcbc", o: "#d8a03c", d: "#8a6c3a" };

const ANFORA = [    // el ánfora: no sabe que menos varianza es más eficiencia (18 × 14)
  ".....kaaaaaak.....",
  ".....kaaaaaak.....",
  "...kkkkaaaakkkk...",
  "..kaaakaaaakaaak..",
  "..kakaaaaaaaakak..",
  "..kakaaaaaaaakak..",
  "..kaaaaaaaaaaaak..",
  "...knnnnnnnnnnk...",
  "...kaaaaaaaaaak...",
  "...kaaaaaaaaaak...",
  "...knnnnnnnnnnk...",
  "....kaaaaaaaak....",
  ".....kaaaaaak.....",
  ".....kaaaaaak.....",
];
const P_ANFORA = { k: "#2e2014", a: "#c2762c", n: "#2a1a12" };

const CORINTIO = [    // el capitel: se olvida de dividir entre la raíz de n (18 × 14)
  "...krrrrrrrrrrk...",
  "...krrrrrrrrrrk...",
  "..krrrrrrrrrrrrk..",
  "..krrrrrrrrrrrrk..",
  "...kbbbbkkbbbbk...",
  "...kbkkbkkbkkbk...",
  "..kbbkkbkkbkkbbk..",
  "..kbbkkbkkbkkbbk..",
  "..kbbkkbkkbkkbbk..",
  "..kbbbbbkkbbbbbk..",
  "..kbbbbbkkbbbbbk..",
  "..kbbbbbkkbbbbbk..",
  "..kbbbbbkkbbbbbk..",
  "..kbbbbbkkbbbbbk..",
];
const P_CORINTIO = { k: "#201a14", b: "#b08a3c", r: "#a8302a" };

const RAYO = [    // el rayo: usa Z para todo y se olvida del factor de corrección (18 × 14)
  "..........koaook..",
  ".........koaoook..",
  "........koaokkk...",
  ".......koaok......",
  "......koaokkk.....",
  ".....koaoooaok....",
  "......kkkoaok.....",
  ".......koaok......",
  "......koaok.......",
  ".....koaok........",
  "....koaok.........",
  "...koaook.........",
  "...kaoook.........",
  "....kkkk..........",
];
const P_RAYO = { k: "#3a2e10", o: "#f0cc3c", a: "#fdf0a0" };

const OLIVO = [    // el olivo: no saca bien el error estándar de la proporción (18 × 14)
  "......kvvvvkkkmmk.",
  "......kvvvvnnnmk..",
  ".......kvvknnnk...",
  "........kvvnnnk...",
  ".......kkvvvvk....",
  ".kkkk.kvvvvvk.....",
  "kvvvvknnnvvk......",
  "kvvvvknnnvk.......",
  ".kvvkknnnk........",
  "..knnnmkk.........",
  "..knnnk...........",
  "..knnnk...........",
  ".kmmkk............",
  "..kk..............",
];
const P_OLIVO = { k: "#2a2a18", m: "#8a7a52", v: "#6f9a52", n: "#3f4a20" };

const ORACULO = [    // jefe: el oráculo, que transforma el intervalo y compara dos grupos (18 × 17)
  ".....kkkkkkkk.....",
  "....kvvvvvvvvk....",
  "...kvvvvvvvvvvk...",
  "....kkppppppkk....",
  ".....kppppppk.....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  ".....kpkkkkpk.....",
  "....kkppppppkk....",
  "..kkwwwdwwwdwwkk..",
  ".kpppwdwwwdwwpppk.",
  ".kpppdwwwdwwwpppk.",
  "..kkdwwwdwwwdwkk..",
  "...kwwwdwwwdwwk...",
  "...kwwdwwwdwwwk...",
  "....kooooooook....",
  "....kookookook....",
];
const P_ORACULO = { k: "#2a2420", v: "#4a7a3a", p: "#d9b07a", w: "#e8dcbc", d: "#cfc6ac", o: "#a8893c" };

const TRIRREME = [    // el trirreme, que es el vehículo de salida del distrito (32 × 16)
  "........kkkkkkkkkkkkkkk.........",
  ".......kmmmmmmmmmmmmmmmk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  ".......krvvvrvvvrvvvrvvk........",
  "........kkkkkkmmkkkkkkk.........",
  "...kkkkkkkkcccccccccckkkkkkkk...",
  "kkkooooooooooooooooooooooooook..",
  "ccccbbbccccccccccccccccccccccck.",
  "ccccbkbccccccccccccccccccccccck.",
  "kkccbbbccccccccccccccccccccccck.",
  "..kkkkkkmmkmmkmmkmmkmmkmmkmmkk..",
  ".......kmmkmmkmmkmmkmmkmmkmmk...",
];
const P_TRIRREME = { k: "#2a2014", m: "#8a6a3a", v: "#e8dcbc", r: "#a8302a", c: "#6b4a2a", o: "#c2a05a", b: "#e8dcbc" };

const SAMOVAR = [    // el samovar: interpreta el intervalo como si hablara de la muestra (18 × 14)
  ".....kooooook.....",
  ".....kooooook.....",
  "......kooook......",
  ".....kkmmmmkk.....",
  "....kmmmmmmmmk....",
  "..kkddddddddddkk..",
  ".kommmmmmmmmmmmok.",
  ".koommmmmmmmooook.",
  ".koommmmmmmmooook.",
  ".koodddddddddoook.",
  "..kkkmmmmmmmmokk..",
  "...kmmmmmmmmmmk...",
  "..kooooooooooook..",
  "..kooooooooooook..",
];
const P_SAMOVAR = { k: "#2e2014", m: "#c2922c", o: "#8a6a24", d: "#9a7420" };

const OSO = [    // el oso: cree que con 95% de confianza ya es seguro (18 × 14)
  "....k..kkkk..k....",
  "...knkknnnnkknk...",
  "..knnnnnnnnnnnnk..",
  ".knnnnnnnnnnnnnnk.",
  "..knnnknnnnknnnk..",
  "...knnnnnnnnnnk...",
  "...knnnhhhhnnnk...",
  "...knnhhkkhhnnk...",
  "....knnhhhhnnk....",
  "....kknnnnnnkk....",
  "...knnnnhhnnnnk...",
  "..knnnhhhhhhnnnk..",
  "..knnnhhhhhhnnnk..",
  "..knnnhhhhhhnnnk..",
];
const P_OSO = { k: "#231a12", n: "#7a5434", h: "#b5906a" };

const MATRIOSHKA = [    // la matrioshka: no ve qué modelo lleva adentro el enunciado (18 × 14)
  "....kaaaaaaaak....",
  "....kaaaaaaaak....",
  "...kaaarppraaak...",
  "...kaaappppaaak...",
  "...kaaakppkaaak...",
  "...krrppccpprrk...",
  "..krrrrrpprrrrrk..",
  "..krrrwwwwwwrrrk..",
  "..krrrwwaawwrrrk..",
  "..krrrwwaawwrrrk..",
  "..krrrwwaawwrrrk..",
  "...krrwwwwwwrrk...",
  "....krrrrrrrrk....",
  ".....krrrrrrk.....",
];
const P_MATRIOSHKA = { k: "#2a1a18", r: "#c0392b", p: "#e8c4a0", a: "#e8b43c", w: "#f2ece0", c: "#d9736a" };

const TERMORUSO = [    // el termómetro: usa Z aunque no conozca la varianza de la población (18 × 14)
  "......kvvvvk......",
  "....kkkvrrvkkk....",
  "...keeevrrveeek...",
  "....kkkvrrvkkk....",
  "...keeevrrveeek...",
  "....kkkvrrvkkk....",
  "...keeevrrveeek...",
  "....kkkvrrvkkk....",
  "......kvrrvk......",
  ".....kvvvvvvk.....",
  ".....kvrrrrvk.....",
  ".....kvrrrrvk.....",
  ".....kvrrrrvk.....",
  ".....kvvvvvvk.....",
];
const P_TERMORUSO = { k: "#2a2a30", v: "#dfe6ea", r: "#c0392b", e: "#8a929a" };

const AJEDREZ = [    // la torre: se olvida del factor cuando es sin reemplazo (18 × 14)
  "..kmmkkmkkmkkmmk..",
  "..kmmkkmkkmkkmmk..",
  "..kmmmmmmmmmmmmk..",
  "...kmmmmmmmmmmk...",
  "...kmmmmmmmmmmk...",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "....kmdmmdmmdk....",
  "...kmmmmmmmmmmk...",
  "...kmmmmmmmmmmk...",
  "..kmmmmmmmmmmmmk..",
];
const P_AJEDREZ = { k: "#0e0e12", m: "#3a3a44", d: "#22222a" };

const SPUTNIK = [    // el sputnik: toma el dato de la tabla sin leer lo que le piden (18 × 14)
  ".k...............k",
  "kakk...........kka",
  ".kaakk.......kkaak",
  "..kkaakkkkkkkaakk.",
  "....kkadmmddakk...",
  "....kdmbbmmmdk....",
  "....kdmmmmmmdk....",
  "....kdmmmmmmdk....",
  "....kdmmmmmmdk....",
  "....kdmmmmmmdk....",
  "....kkadmmddakk...",
  "..kkaakkkkkkkaakk.",
  ".kaakk.......kkaak",
  "kakk...........kka",
];
const P_SPUTNIK = { k: "#0e0e14", m: "#5a6470", d: "#38404a", a: "#8a96a4", b: "#cfd8e0" };

const ZAR = [    // jefe: el zar, que decreta quién es mayor sin mirar el signo de los límites (18 × 17)
  "....kroorooork....",
  "....kooooooook....",
  "...kfoooooooofk...",
  "...kffffffffffk...",
  "...kffffffffffk...",
  "....kkppppppkk....",
  ".....kpkppkpk.....",
  ".....kppppppk.....",
  "...kkkppppppkkk...",
  "..krrrwwwwwwrrrk..",
  ".kpprowwwwwwrrppk.",
  ".kpprowwwwwwrrppk.",
  ".kpprowwwwwwrrppk.",
  ".kpprowwwwwwrrppk.",
  "..krrowwwwwwrrrk..",
  "..krrorrrrorrrrk..",
  "..krrorrrrorrrrk..",
];
const P_ZAR = { k: "#1e1612", f: "#5a4430", o: "#e8c45a", p: "#d9a273", w: "#f2ece0", r: "#8a2a3a" };

const TROIKA = [    // la troika, que es el vehículo de salida del distrito (32 × 16)
  ".........kcccckk................",
  ".........kcccccck...............",
  "........knnncckck...............",
  "........knnnccccck...........kk.",
  "........knnnccccck..........kmmk",
  "..kkkkkkknnnckkkk...........kmmk",
  ".knncccccnnnck...kkkkkkkkkkkkmmk",
  ".knnccccccccckk.koooooooooooommk",
  ".knnccccccccnnnkkmmmmmmmmmmmmmmk",
  ".knncccccccckkknnnmmmmmmmmmmmmk.",
  "..kccccccccck..kkmmmmmmmmmmmmmk.",
  "...kckckkckck.knnmmmmmmmmmmmmmkk",
  "...kckckkckck.knnnnnnnnnnnnnnnnn",
  "...kckckkckck..knnnnnnnnnnnnnnnn",
  "...kckckkckck...kkkkkkkkkkkkkkkk",
  "....k.k..k.k....................",
];
const P_TROIKA = { k: "#1e1a16", c: "#8a6a4a", n: "#3a2e24", m: "#8a2a3a", o: "#e8c45a" };

const VALIJA = [     // la valija: pone la igualdad en la hipótesis alterna (18 × 14)
  "..................",
  ".......kkkk.......",
  ".......k..k.......",
  "..kkkkkkkkkkkkkk..",
  "..kuukkuuuukkuuk..",
  "..kuukkuuuukkuuk..",
  "..kuukkppppkkuuk..",
  "..kuubkppppkbuuk..",
  "..kuukkppppkkuuk..",
  "..kuukkuuuukkuuk..",
  "..kuukkuuuukkuuk..",
  "..kuukkuuuukkuuk..",
  "..kkkkkkkkkkkkkk..",
  "..................",
];
const P_VALIJA = { k: "#231b14", u: "#8a5a34", p: "#e8e0c8", b: "#c9a24a" };

const RECIBO = [     // el recibo: plantea la hipótesis con la media de la muestra (18 × 14)
  "..................",
  "..kkkkkkkkkkkkkk..",
  "..kppppppppppppk..",
  "..kpkkkkkkkkkkpk..",
  "..kppppppppppppk..",
  "..kpggggggggpppk..",
  "..kppppppppppppk..",
  "..kpggggggggpppk..",
  "..kpppppppkkkkkk..",
  "..kpggggggkrprkk..",
  "..kpppppppkrprkk..",
  "..kpppppppkkkkkk..",
  "..kkkkkkkkkkkkkk..",
  "..................",
];
const P_RECIBO = { k: "#231b14", p: "#e8e4d4", g: "#9a9484", r: "#a8324a" };

const MOLINETE = [   // el molinete: no mira hacia dónde apunta la alterna (18 × 14)
  "..................",
  "..................",
  ".......kkkk.......",
  ".......kvvk.......",
  ".......kkkk.......",
  ".......kssk.......",
  ".sskkkkksskkkkkss.",
  ".kkkkkkksskkkkkkk.",
  ".......kssk.......",
  ".......kkkk.......",
  ".......kkkk.......",
  ".......kkkk.......",
  ".......kkkk.......",
  ".......kkkk.......",
];
const P_MOLINETE = { k: "#231b14", s: "#8e9aa0", v: "#5ac46e" };

const CHANGUITO = [  // el changuito: no parte el alfa en dos cuando la prueba es bilateral (18 × 14)
  "..................",
  "............kkkkk.",
  "..............kk..",
  "..............kk..",
  "..............kk..",
  "..kkkkkkkkkkkkkk..",
  "..kmmmkmmkmmkmmk..",
  "...kmmkmmkmmkmk...",
  "....kmkmmkmmkk....",
  "....kkkkkkkkkk....",
  "......k....k......",
  ".....kk...kk......",
  ".....kk...kk......",
  "..................",
];
const P_CHANGUITO = { k: "#231b14", m: "#9aa2a8" };

const BANDONEON = [  // el bandoneón: concluye sobre la Hp y no sobre lo que pide el examen (18 × 14)
  "..................",
  "..................",
  "..................",
  ".kkkk.k.k.k.kkkkk.",
  ".knnkkfkfkfkfknnk.",
  ".kbnkffffffffkbnk.",
  ".knnkffffffffknnk.",
  ".knbkffffffffknbk.",
  ".knnkffffffffknnk.",
  ".kbnkffffffffkbnk.",
  ".knnkkfkfkfkfknnk.",
  ".kkkk.k.k.k.kkkkk.",
  "..................",
  "..................",
];
const P_BANDONEON = { k: "#231b14", n: "#2f2a3a", f: "#7a4436", b: "#d8cfae" };

const GANCHO = [     // el gancho: confunde el error tipo I con el tipo II (18 × 14)
  "..................",
  "ssssssssssssssssss",
  "kkkkkkkkkkkkkkkkkk",
  "........kkkk......",
  "........kssk......",
  "........kkkk......",
  ".........sk.......",
  ".........sk.......",
  ".........sk.......",
  ".........kk.......",
  ".......kkkk.......",
  "......kkkk........",
  "......kk..........",
  ".......kkk........",
];
const P_GANCHO = { k: "#231b14", s: "#aab2b6" };

const OFICIAL = [    // jefe: el árbitro, que puede anular un gol bueno o dar uno malo (18 × 17)
  ".....kkkkkkkk.....",
  "....kkbbbbbbkk....",
  ".....kkkkkkkk.....",
  ".....kckcckck.....",
  ".....kcccccck.....",
  ".....kckkkkck.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  "...knnnnbbnnnnk...",
  "...knnnnbbkkkkk...",
  "...knnnnbbkpppk...",
  "...knnnnbbkpppk...",
  "...kkkkkkkkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_OFICIAL = { k: "#231b14", c: "#d9a273", n: "#2c3a4e", b: "#c9a24a", p: "#e8e4d4" };

const COLECTIVO = [  // el colectivo, que es la salida del distrito (32 × 16)
  "................................",
  "................................",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  ".kmmmmmmmmmmmmmmmmmmmmmmmmmmmk..",
  ".kmmkkkkmkkkkmkkkkmkkkkmkkvvvk..",
  ".ammkvvkmkvvkmkvvkmkvvkmkvvvvk..",
  ".ammkvvkmkvvkmkvvkmkvvkmkvvvvk..",
  ".ammkkkkmkkkkmkkkkmkkkkmkkvvvk..",
  ".krrrrrrrrrrrrrrrrrrrrrrrrrrrk..",
  ".kmmmmmmmmmmmmmmmmmmmmmmmmmmmk..",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkk..",
  ".....kkkkk...........kkkkk......",
  "....kksskkk.........kksskkk.....",
  "....kksskkk.........kksskkk.....",
  ".....kkkkk...........kkkkk......",
];
const P_COLECTIVO = { k: "#231b14", m: "#c9a24a", v: "#cfe0e4", r: "#a8324a", a: "#e8e4d4", s: "#8e9aa0" };

const PINGUINO = [     // el pingüino: cree que la no paramétrica pide datos normales (18 × 14)
  "..................",
  ".....kkkkkkkk.....",
  ".....kkkkkkkk.....",
  ".....kkpkkpkk.....",
  ".....kpkppkpk.....",
  ".....kppooppk.....",
  "...kkkppooppkkk...",
  "...kkkppppppkkk...",
  "...kkkppppppkkk...",
  "...kkkppppppkkk...",
  "...kkkppppppkkk...",
  ".....kppppppk.....",
  ".....kppppppk.....",
  ".....oookkooo.....",
];
const P_PINGUINO = { k: "#20201c", p: "#eeeadc", o: "#e0912a" };

const VUVUZELA = [     // la vuvuzela: no sabe leer el valor P del RStudio (18 × 14)
  "..................",
  "................k.",
  ".............kkka.",
  "..........kkkaaaa.",
  ".......kkkaaaaaaa.",
  "....kkkaaaaaaaaaa.",
  "kkkkaaaaaaaaaaaaa.",
  "kcckaaaaaaaaacccc.",
  "kkkkaaaaaaaaaaaaa.",
  "....kkkaaaaaaaaaa.",
  ".......kkkaaaaaaa.",
  "..........kkkaaaa.",
  ".............kkka.",
  "................k.",
];
const P_VUVUZELA = { k: "#20201c", a: "#e0912a", c: "#f6e2a8" };

const CASCOSA = [        // el casco: lee al revés el reporte de la proporción (18 × 14)
  "..................",
  "..................",
  "..................",
  ".....kkkkkkkk.....",
  "....kyyynnyyyk....",
  ".kkkkyyynnyyyyk...",
  "ckcckyyynnyyyyk...",
  "ckcckyyynnyyyyk...",
  ".kkkkyyynnyyyyk...",
  ".kkkkkkkkkkkkkkkk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
  "..................",
  "..................",
];
const P_CASCOSA = { k: "#20201c", y: "#e0b32a", n: "#a8801c", c: "#f6f0cc" };

const PROTEA = [       // la protea: se olvida del factor cuando la muestra es grande frente a N (18 × 14)
  "..................",
  ".......rrr........",
  "...rrr.rkr..rrr...",
  "...rkrkkkkkkrkr...",
  "..rrrrkppppkrrrrr.",
  "..rkr.kpkkpk..rkr.",
  "..rrrrkppppkrrrrr.",
  "...rkrkkkkkkrkr...",
  "...rrr..rkr.rrr...",
  "........rrr.......",
  "........tt........",
  "....tttttttttt....",
  "........tt........",
  "........tt........",
];
const P_PROTEA = { k: "#20201c", t: "#4e7a3a", r: "#d4566a", p: "#f6d8c0" };

const CABRIA = [       // la cabria: no sabe qué error cometió cuando aparece el valor real (18 × 14)
  "..................",
  "..................",
  ".....kkkkkkkk.....",
  ".....kkkkkkkk.....",
  ".....ss....ss.....",
  "....ss..oo..ss....",
  "....ssssoossss....",
  "...ss........ss...",
  "...ss........ss...",
  "..ssssssssssssss..",
  "..ss..........ss..",
  ".ss............ss.",
  "..kkkkkkkkkkkkkk..",
  "..kkkkkkkkkkkkkk..",
];
const P_CABRIA = { k: "#20201c", s: "#b5603a", o: "#e8c24a" };

const RAND = [         // el rand: compara dos grupos sin escribir la diferencia (18 × 14)
  "..................",
  "..................",
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  ".kvvvvvvvvvvvvvok.",
  ".kvkkkkkvvkkkkkvk.",
  ".kvkccckvvvvvvvvk.",
  ".kvkcnnkvvkkkkkvk.",
  ".kvkcnnkvvvvvvvvk.",
  ".kvkkkkkvvkkkvvvk.",
  ".kovvvvvvvvvvvvvk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
  "..................",
];
const P_RAND = { k: "#20201c", v: "#7aa86a", c: "#e8e4cc", n: "#4e7a3a", o: "#e0912a" };

const ESTADISTICO = [  // jefe: el estadístico, que compara dos regiones, dos distritos y dos tipos de analistas (18 × 17)
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  ".....kkkkkkkk.....",
  ".....kcckkcck.....",
  ".....kppppppk.....",
  ".....kppkkppk.....",
  ".....kkkkkkkk.....",
  "...kkkkkkkkkkkk...",
  "...kkkkkknnnnnk...",
  "...kkoooknnkknk...",
  "...kkoovknnkknk...",
  "...kkkkkknnnnnk...",
  "...kkkkkkkkkkkk...",
  "...kkkkkkkkkkkk...",
  "....kkk....kkk....",
  "....kkk....kkk....",
  "...kkkkk..kkkkk...",
];
const P_ESTADISTICO = { k: "#20201c", p: "#d9a273", c: "#e8f0f4", n: "#6a6a4a", v: "#e8e4cc", o: "#d4566a" };

const TELEFERICO = [   // el teleférico de la Montaña de la Mesa, que es la salida del distrito (32 × 16)
  "................................",
  "ssssssssssssssssssssssssssssssss",
  ".............kkkkkk.............",
  ".............kkkkkk.............",
  "...............kk...............",
  "...............kk...............",
  "...............kk...............",
  ".......kkkkkkkkkkkkkkkkkk.......",
  ".....kvvvvvvvvvvvvvvvvvvvvk.....",
  "....kvvvvvvvvvvvvvvvvvvvvvvk....",
  "....kccckcccckcccckcccckccck....",
  "....kccckcccckcccckcccckccck....",
  "....kvvvvvvvvvvvvvvvvvvvvvvk....",
  ".....kvoooooooooooooooooovk.....",
  ".......kkkkkkkkkkkkkkkkkk.......",
  "................................",
];
const P_TELEFERICO = { k: "#20201c", s: "#8a9298", v: "#c8502c", c: "#dceaf0", o: "#e0b32a" };

const ANILLO = [    // el anillo: cree que el número de la covarianza dice qué tan fuerte es la relación (18 × 14)
  "..................",
  "......kkkkkk......",
  "....kkooooookk....",
  "...kooywwooyook...",
  ".kkkooykkooykookkk",
  "kppkoooooooookpppk",
  "kpppkkkkkkkkkkpppk",
  ".kkppppppppppppkk.",
  "...kkkooooooookk..",
  "....kooookkoook...",
  ".....kooooooook...",
  "......kkkkkkkk....",
  "..................",
  "..................",
];
const P_ANILLO = { k: "#1a1420", o: "#e8b86a", y: "#fff2c0", w: "#ffffff", p: "#c49a5a" };

const SONDA = [    // la sonda: no sabe entre qué valores se mueve Pearson (18 × 14)
  "........kk........",
  "........kr........",
  ".......kkkk.......",
  "......kmmmmk......",
  "..kkkkmmccmmkkkk..",
  "..kbbkmmccmmkbbk..",
  "..kbbkmmmmmmkbbk..",
  "..kkkkmmmmmmkkkk..",
  "......kmmmmk......",
  ".......kmmk.......",
  "......kk..kk......",
  ".....ky....yk.....",
  "..................",
  "..................",
];
const P_SONDA = { k: "#141420", r: "#ff4a4a", m: "#c6ccd6", c: "#5ae0f0", b: "#e8a83a", y: "#f2d24a" };

const ASTEROIDE = [    // el asteroide: cree que correlación es causalidad (18 × 14)
  "..................",
  ".......kkkkk......",
  ".....kkgggggkk....",
  "....kgggdggggk....",
  "...kggwkggwkggk...",
  "...kgggggggggdk...",
  "..kgdgggkkgggggk..",
  "..kggggggggdgggk..",
  "...kgggdgggggggk..",
  "...kgggggggdggk...",
  "....kkgggggggk....",
  "......kkkkkkk.....",
  "..................",
  "..................",
];
const P_ASTEROIDE = { k: "#141418", g: "#8a8a96", d: "#5a5a66", w: "#ffffff" };

const CRISTAL = [    // el cristal: cree que Pearson cero es que no hay ninguna relación (18 × 14)
  "........kk........",
  ".......kcck.......",
  "......kcwcck......",
  ".....kccwccck.....",
  "....kcccccccck....",
  "...kccwkcckwcck...",
  "...kcccccccccck...",
  "....kcccckkccck...",
  ".....kcccccccck...",
  "......kcccccck....",
  ".......kcccck.....",
  "........kcck......",
  ".........kk.......",
  "..................",
];
const P_CRISTAL = { k: "#142030", c: "#9ad8f0", w: "#ffffff" };

const GUSANO = [    // el gusano: usa Pearson con variables cualitativas jerárquicas (18 × 14)
  "..................",
  "..................",
  "............kkkk..",
  "...........kvvvvk.",
  "..........kvwkvwk.",
  "..........kvvvvvk.",
  "..kkkk...kvvvvvk..",
  ".kvvvvk.kvvvvvk...",
  "kvvvvvvkvvvvvk....",
  "kvvkvvvvvvvvk.....",
  ".kvvvvvvvvvk......",
  "..kkvvvvvkk.......",
  "....kkkkk.........",
  "..................",
];
const P_GUSANO = { k: "#14201a", v: "#b06ad0", w: "#ffffff" };

const MEDUSA = [    // la medusa: no ve que un valor atípico tuerce a Pearson (18 × 14)
  "......kkkkkk......",
  "....kkppppppkk....",
  "...kppwppppwppk...",
  "..kppwkppppwkppk..",
  "..kppppppppppppk..",
  "..kppppkkkkppppk..",
  "...kkkkkkkkkkkk...",
  "...k.p.k.p.k.p.k..",
  "...p.k.p.k.p.k.p..",
  "...k.p.k.p.k.p.k..",
  "...p...p...p...p..",
  "..................",
  "..................",
  "..................",
];
const P_MEDUSA = { k: "#201428", p: "#e870b0", w: "#ffffff" };

const REYSATURNO = [    // jefe: el rey de los anillos, que ordena todo por posiciones (18 × 17)
  "....y..y..y..y....",
  "....yyyyyyyyyy....",
  "....ycyyyyyycy....",
  "....kkkkkkkkkk....",
  "...koooooooooook..",
  "...kokkoooookkok..",
  "...kowkoooooowkk..",
  "...koooooooooook..",
  "kkkkkooookkoookkkk",
  "kppppkoooooookpppk",
  ".kkkpppkkkkkpppkk.",
  "...kvvvvvvvvvvk...",
  "..kvvvyyyyyyvvvk..",
  ".kvvvvvyyyyvvvvvk.",
  ".kvvvvvvyyvvvvvvk.",
  "..kkvvvvvvvvvvkk..",
  "...kvvvvkkvvvvk...",
];
const P_REYSATURNO = { k: "#1a1420", y: "#f2c84a", c: "#5ae0f0", o: "#e8b86a", w: "#ffffff", p: "#c49a5a", v: "#3a5ab0" };

const NAVE = [    // la nave, que es el vehículo de salida del planeta (32 × 16)
  "................................",
  "................................",
  "..........kkkkkk................",
  ".........kccccccck..............",
  "........kcwccccccck.............",
  ".kkkkkkkkkkkkkkkkkkkkkkkkk......",
  "kmmmmmmmmmmmmmmmmmmmmmmmmmkk....",
  "kmrrmmmmmmmmmmmmmmmmmmmmmmmmkk..",
  "kmmmmmyymmmyymmmyymmmyymmmmmmmk.",
  "kmmmmmmmmmmmmmmmmmmmmmmmmmmmmkk.",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkk...",
  "....kmmk..........kmmk..........",
  "...kmmmmk........kmmmmk.........",
  "..oooooooo......oooooooo........",
  "...oyyyyo........oyyyyo.........",
  "....oooo..........oooo..........",
];
const P_NAVE = { k: "#141420", m: "#c6ccd6", c: "#9fe0f0", w: "#ffffff", r: "#c0392b", y: "#f2d24a", o: "#f0a83c" };

const LENTES = [    // los lentes: confunden el intercepto con la pendiente (18 × 14)
  "..................",
  "..................",
  "..................",
  "kkkkkkkkkkkkkkkkkk",
  "kccccck....kccccck",
  "kcwccckkkkkkcwccck",
  "kccccck....kccccck",
  "kcccrck....kcccrck",
  ".kkkkk......kkkkk.",
  "..................",
  "..................",
  "..................",
  "..................",
  "..................",
];
const P_LENTES = { k: "#141420", c: "#5ae0f0", w: "#ffffff", r: "#e83a5a" };

const BOLETOJ = [    // el boleto: cree que el error se queda en el modelo matemático (18 × 14)
  "..................",
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  ".kyyyyyyyyyyyyyyk.",
  "kyykyyyyyyyyyykyyk",
  "kyyyyrrrrrrrryyyyk",
  ".kyyyyyyyyyyyyyyk.",
  ".kyyyrryyyyrryyyk.",
  "kyyyyyyyyyyyyyyyyk",
  "kyykyyyyyyyyyykyyk",
  ".kyyyyyyyyyyyyyyk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
  "..................",
];
const P_BOLETOJ = { k: "#201a10", y: "#f2d24a", r: "#c0392b" };

const CAJOTA = [    // la cajota: no ve que regresión, Pearson y covarianza comparten signo (18 × 14)
  "..................",
  "...kkkkkkkkkkkk...",
  "..kmmmmmmmmmmmmk..",
  ".kmmmmmmmmmmmmmmk.",
  ".kkkkkkkkkkkkkkkk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbbwkbbbbbbwkbbk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbbbbbkkkkbbbbbk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbbrrrrrrrrrrbbk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
];
const P_CAJOTA = { k: "#1e140c", m: "#d8a860", b: "#b07a40", w: "#ffffff", r: "#c0392b" };

const ESCALONJ = [    // la escalera: lee mal el coeficiente de determinación (18 × 14)
  "..................",
  "............kkkkk.",
  "............kgggk.",
  "........kkkkkgggk.",
  "........kgggggggk.",
  "....kkkkkgggggggk.",
  "....kgwkgggwkggk..",
  "kkkkkgggggggggggk.",
  "kgggggggggggggggk.",
  "kgggggggggggggggk.",
  "kggggggkkkkggggk..",
  "kgggggggggggggggk.",
  "kkkkkkkkkkkkkkkkk.",
  "..................",
];
const P_ESCALONJ = { k: "#141c14", g: "#7ac07a", w: "#ffffff" };

const DNI = [    // el DNI: usa Pearson con calificaciones de 1 a 7 (18 × 14)
  "..................",
  ".kkkkkkkkkkkkkkkk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbkkkkbbbbbbbbbk.",
  ".kbkppkbmmmmmmbbk.",
  ".kbkpwkbbbbbbbbbk.",
  ".kbkppkbmmmmbbbbk.",
  ".kbkkkkbbbbbbbbbk.",
  ".kbbbbbbmmmmmmmbk.",
  ".kbbbbbbbbbbbbbbk.",
  ".kbmmmmmmmmmmmbbk.",
  ".kkkkkkkkkkkkkkkk.",
  "..................",
  "..................",
];
const P_DNI = { k: "#141420", b: "#bfe0f0", p: "#e8b896", w: "#ffffff", m: "#5a6a8a" };

const LUNITA = [    // la lunita: no sabe por qué se llaman mínimos cuadrados (18 × 14)
  "......kkkkkk......",
  "....kkyyyyyykk....",
  "...kyyoyyyyyyyk...",
  "..kyyyyyyyoyyyyk..",
  "..kyywkyyyywkyyk..",
  ".kyyyyyyyyyyyyyyk.",
  ".kyoyyyyyyyyyoyyk.",
  ".kyyyykkkkkkyyyyk.",
  "..kyyyyyyyyyyyyk..",
  "..kyyyyyoyyyyyyk..",
  "...kyyyyyyyyyyk...",
  "....kkyyyyyykk....",
  "......kkkkkk......",
  "..................",
];
const P_LUNITA = { k: "#2a1a08", y: "#f2d24a", o: "#e8763a", w: "#ffffff" };

const JUPITERINO = [    // jefe: el señor de las lunas, que arma la recta con matrices (18 × 17)
  "....r..r..r..r....",
  "....rrrrrrrrrr....",
  "....ryrrrrrryr....",
  "....kkkkkkkkkk....",
  "...koooooooooook..",
  "...kccccccccccck..",
  "...kowkoooooowkk..",
  "...koooooooooook..",
  "...kccckkkkcccck..",
  "....koooooooook...",
  "...kkrrrrrrrrrkk..",
  "..krrrrryyrrrrrk..",
  ".krrrrryyyyrrrrrk.",
  ".kcrrrrryyrrrrrck.",
  ".kckrrrrrrrrrrkck.",
  "..kkrrrrrrrrrrkk..",
  "...krrrrkkrrrrk...",
];
const P_JUPITERINO = { k: "#1a1010", r: "#c0502a", y: "#f2d24a", o: "#e8c08a", c: "#c08a5a", w: "#ffffff" };





/* ---------------------------------------------------------------
   LOS QUE LE FALTABAN AL CALLAO (14 × 12)
   El Callao tenía tres bichos para siete preguntas, así que tres errores
   distintos compartían cara. Estos cuatro cierran la cuenta. La boya y el
   chaleco vienen del Callao de Eco 2: el fondo del puerto es idéntico byte
   a byte en los tres repos, así que sus colores ya pelearon contra él.
   --------------------------------------------------------------- */
const TABLILLA = [    // la tablilla: confunde la lista del marco muestral con la muestra (14 × 12)
  "...kkkcckkk...",
  "..kbbbbbbbbk..",
  "..kbbbbbbbbk..",
  "..kbllllllbk..",
  "..kbbbbbbbbk..",
  "..kbllllllbk..",
  "..kbbbbbbbbk..",
  "..kbllllllbk..",
  "..kbbbbbbbbk..",
  "..kbllllllbk..",
  "..kbbbbbbbbk..",
  "...kkkkkkkk...",
];
const P_TABLILLA = { k: "#0a2224", b: "#28bdbd", l: "#10343a", c: "#cfd8dc" };

const MEGAFONO = [    // el megáfono: quiere encuestar a todos aunque no se pueda (14 × 12)
  "..............",
  "...........kk.",
  "........kkkbdk",
  ".....kkkbbbbdk",
  ".kkkkbbbbbbbdk",
  "kddddbbbbbbbdk",
  "kddddbbbbbbbdk",
  "kddddbbbbbbbdk",
  ".kddkbbbbbbbdk",
  ".kddkkkkbbbbdk",
  ".kddk...kkkbdk",
  "..kk.......kk.",
];
const P_MEGAFONO = { k: "#2a0c22", b: "#d94aae", d: "#5c1c48" };

const BOYA = [    // la boya: marca dónde termina el territorio que el PBI cuenta (14 × 12)
  ".....kllk.....",
  ".....kmmk.....",
  "....kvvvvk....",
  "....kbbbbk....",
  "....kbbbbk....",
  "...kbbbbbbk...",
  "..kbbbbbbbbk..",
  "..kvvvvvvvvk..",
  "..kvvvvvvvvk..",
  "...kbbbbbbk...",
  "....kbbbbk....",
  ".....kkkk.....",
];
const P_BOYA = { k: "#0b2a1a", b: "#2fc96e", v: "#0e4a2b", m: "#14472e", l: "#ffd84a" };

const CHALECO = [    // el chaleco: cree que ganar plata y decidir bien son lo mismo (14 × 12)
  ".koook..koook.",
  ".koook..koook.",
  "kooook..kooook",
  "koooookkoooook",
  "kooooooooooook",
  "kookooooookook",
  "kooooooooooook",
  "kssssssssssssk",
  "kooooooooooook",
  "koooooppoooook",
  "kppppppppppppk",
  ".kkkkkkkkkkkk.",
];
const P_CHALECO = { k: "#20240e", o: "#b4d62e", p: "#7a9418", s: "#3c4a20" };

/* ---------------------------------------------------------------
   REGISTRO Y COCINADO
   --------------------------------------------------------------- */

const P_COLADOR = { k: "#042a28", b: "#17d1c0", a: "#5ce8d6", d: "#07554f" };
const COLADOR = [    // el muestreo es el proceso; la muestra, lo que queda (14 × 12)
  "..............",
  ".kkkkkkkkkkkk.",
  "kaaaaaaaaaaaak",
  "kaaaaaaaaaaaak",
  ".kbbbbbbbbbbaa",
  ".kbdbdbdbdbbaa",
  ".kbbbbbbbbbbkk",
  "..kbdbdbdbbk..",
  "..kbbbbbbbbk..",
  "...kbbbbbbk...",
  "....kkkkkk....",
  "..............",
];

const P_PECOSA = { k: "#1b0b2e", b: "#8c25f4", l: "#f2e9ff" };
const PECOSA = [    // las cinco pecas del truco PECAS (14 × 12)
  "...kkkkkkkk...",
  "..kbbbbbbbbk..",
  "..kbbbbbbbbk..",
  ".kbbbbbbbbbbk.",
  ".kbbkkbbkkbbk.",
  ".kbbkkbbkkbbk.",
  ".kblbbblbblbk.",
  ".kbbblbbblbbk.",
  ".kbbbkkkkbbbk.",
  "..kbbbbbbbbk..",
  "..kbbbbbbbbk..",
  "...kkkkkkkk...",
];

const P_CAPAS = { k: "#2e0a28", b: "#d925c4", a: "#ffb8f2", d: "#4d0f42" };
const CAPAS = [    // el estrato: adentro iguales, afuera diferentes (14 × 12)
  "..kkkkkkkkkk..",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  "kddddddddddddk",
  "kaaaaaaaaaaaak",
  "kaaaaaaaaaaaak",
  "kddddddddddddk",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  "..kddddddddk..",
  "...kkkkkkkk...",
];

const P_CHISMOSA = { k: "#070f2e", b: "#2b4fd8", a: "#9fb4ff", d: "#0a1f6b" };
const CHISMOSA = [    // la unidad informante, la que contesta por la manzana (14 × 12)
  ".kkkkkkkkkkkk.",
  "kbbbbbbbbbbbbk",
  "kbddddbbaaddbk",
  "kbdaaabbaaddbk",
  "kbdaaabbaaddbk",
  "kbddddbbaaddbk",
  "kbaaaabbaaddbk",
  "kbaaaabbaaddbk",
  "kbaaaabbddddbk",
  "kbaaaabbddddbk",
  "kbbbbbbbbbbbbk",
  "kbbbbbbbbbbbbk",
];

const P_LUPA = { k: "#042a28", b: "#17d1c0", a: "#5ce8d6", d: "#07554f" };
const LUPA = [    // la variable está dentro de la pregunta de investigación (14 × 12)
  "...kbbbbbk....",
  "..kbaaaaabk...",
  ".kbakkkaaabk..",
  ".kbaaaakaabk..",
  ".kbaakkaaabk..",
  ".kbaaaaaaabk..",
  ".kbaakaaaabk..",
  "..kbaaaaabkkk.",
  "...kbbbbbddddk",
  "....kkkkkddddk",
  "........kddddk",
  "........kddddk",
];

const P_CUADRO = { k: "#2e0a28", b: "#d925c4", a: "#ffb8f2", d: "#4d0f42" };
const CUADRO = [    // naturaleza y escala, con la fila del medio mal llenada (14 × 12)
  ".kkkkkkkkkkkk.",
  "kbbbbbbbbbbbbk",
  "kbaaadaaaaaabk",
  "kbaaadaaaaaabk",
  "kbddddddddddbk",
  "kbbbbdbbbbbbbk",
  "kbbbbdbbbbbbbk",
  "kbddddddddddbk",
  "kbaaadaaaaaabk",
  "kbaaadaaaaaabk",
  "kbbbbbbbbbbbbk",
  ".kkkkkkkkkkkk.",
];

const P_GASEOSA = { k: "#1b0b2e", b: "#8c25f4", a: "#c89bff", d: "#3d0a6b" };
const GASEOSA = [    // parece continua, pero solo hay unos pocos tamaños fijos (14 × 12)
  "....kddddk....",
  "....kddddk....",
  "....kbbbbk....",
  "....kbbbbk....",
  "..kkbbbbbbkk..",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
  ".kaaaaaaaaaak.",
  ".kaddaddaddak.",
  ".kaaaaaaaaaak.",
  ".kbbbbbbbbbbk.",
  ".kbbbbbbbbbbk.",
];

const P_CARNET = { k: "#070f2e", b: "#2b4fd8", a: "#6f8aff", d: "#0a1f6b" };
const CARNET = [    // el número del DNI no mide nada: solo nombra (14 × 12)
  ".kkkkkkkkkkkk.",
  "kbbbbbbbbbbbbk",
  "kbaaaabbbbbbbk",
  "kbaddabaaaaabk",
  "kbaddabbbbbbbk",
  "kbaaaabaaaaabk",
  "kbaaaabbbbbbbk",
  "kbbbbbbaaaabbk",
  "kbddddbbbbbbbk",
  "kbddddbbbbbbbk",
  "kbbbbbbbbbbbbk",
  ".kkkkkkkkkkkk.",
];
const DEFINICIONES = {
  jose_quieto:  [JOSE_QUIETO, P_JOSE],
  jose_paso_a:  [JOSE_PASO_A, P_JOSE],
  jose_paso_b:  [JOSE_PASO_B, P_JOSE],
  jose_salta:   [JOSE_SALTA, P_JOSE],
  gaviota:      [GAVIOTA, P_GAVIOTA],
  ancla:        [ANCLA, P_ANCLA],
  contenedor:   [CONTENEDOR, P_CONTE],
  pulpo:        [PULPO, P_PULPO],
  megafono:     [MEGAFONO, P_MEGAFONO],
  boya:         [BOYA, P_BOYA],
  chaleco:      [CHALECO, P_CHALECO],
  tablilla:     [TABLILLA, P_TABLILLA],
  paloma:       [PALOMA, P_PALOMA],
  cometa:       [COMETA, P_COMETA],
  cono:         [CONO, P_CONO],
  lupa:         [LUPA, P_LUPA],
  cuadro:       [CUADRO, P_CUADRO],
  gaseosa:      [GASEOSA, P_GASEOSA],
  carnet:       [CARNET, P_CARNET],
  colador:      [COLADOR, P_COLADOR],
  pecosa:       [PECOSA, P_PECOSA],
  capas:        [CAPAS, P_CAPAS],
  chismosa:     [CHISMOSA, P_CHISMOSA],
  combi:        [COMBI, P_COMBI],
  moneda_a:     [MONEDA_A, P_OBJ],
  moneda_b:     [MONEDA_B, P_OBJ],
  bloque:       [BLOQUE, P_OBJ],
  bloque_usado: [BLOQUE_USADO, P_OBJ],
  resorte:      [RESORTE, P_RESORTE],
  colibri:      [COLIBRI, P_COLIBRI],
  mono:         [MONO, P_MONO],
  arana:        [ARANA, P_ARANA],
  astronauta:   [ASTRONAUTA, P_ASTRONAUTA],
  puquio:       [PUQUIO, P_PUQUIO],
  piloto:       [PILOTO, P_PILOTO],
  friso:        [FRISO, P_FRISO],
  panuelo:      [PANUELO, P_PANUELO],
  vasija:       [VASIJA, P_VASIJA],
  adobe:        [ADOBE, P_ADOBE],
  perro:        [PERRO, P_PERRO],
  curaca:       [CURACA, P_CURACA],
  paiche:       [PAICHE, P_PAICHE],
  charapa:      [CHARAPA, P_CHARAPA],
  pequepeque:   [PEQUEPEQUE, P_PEQUEPEQUE],
  saco:         [SACO, P_SACO],
  camucamu:     [CAMUCAMU, P_CAMUCAMU],
  casero:       [CASERO, P_CASERO],
  pua:          [PUA, P_OBJ],
  bandera:      [BANDERA, P_OBJ],
  meta:         [META, P_OBJ],
  item_vida:    [ITEM_VIDA, P_OBJ],
  item_estrella:[ITEM_ESTRELLA, P_OBJ],
  item_ceviche: [ITEM_CEVICHE, P_OBJ],
  item_rayo:    [ITEM_RAYO, P_OBJ],
  item_foco:    [ITEM_FOCO, P_OBJ],
  bus:          [BUS, P_BUS],
  mototaxi:     [MOTOTAXI, P_MOTO],
  limosina:     [LIMOSINA, P_LIMO],
  taxi:         [TAXI, P_TAXI],
  cuy:          [CUY, P_CUY],
  farol:        [FAROL, P_FAROL],
  torito:       [TORITO, P_TORITO],
  flor:         [FLOR, P_FLOR],
  banca:        [BANCA, P_BANCA],
  ardilla:      [ARDILLA, P_ARDILLA],
  monumento:    [MONUMENTO, P_MONUMENTO],
  globo:        [GLOBO, P_GLOBO],
  diana:        [DIANA, P_DIANA],
  algodon:      [ALGODON, P_ALGODON],
  payaso:       [PAYASO, P_PAYASO],
  maletin:      [MALETIN, P_MALETIN],
  corbata:      [CORBATA, P_CORBATA],
  cafe:         [CAFE, P_CAFE],
  ejecutivo:    [EJECUTIVO, P_EJECUTIVO],
  parapente:    [PARAPENTE, P_PARAPENTE],
  tabla:        [TABLA, P_TABLA],
  cangrejo:     [CANGREJO, P_CANGREJO],
  gato:         [GATO, P_GATO],
  guitarra:     [GUITARRA, P_GUITARRA],
  aerosol:      [AEROSOL, P_AEROSOL],
  cajon:        [CAJON, P_CAJON],
  bohemio:      [BOHEMIO, P_BOHEMIO],
  bote:         [BOTE, P_BOTE],
  red:          [RED, P_RED],
  pelicano:     [PELICANO, P_PELICANO],
  pescador:     [PESCADOR, P_PESCADOR],
  carretilla:   [CARRETILLA, P_CARRETILLA],
  ladrillo:     [LADRILLO, P_LADRILLO],
  casco:        [CASCO, P_CASCO],
  capataz:      [CAPATAZ, P_CAPATAZ],
  maniqui:      [MANIQUI, P_MANIQUI],
  carrete:      [CARRETE, P_CARRETE],
  tijera:       [TIJERA, P_TIJERA],
  jalador:      [JALADOR, P_JALADOR],
  boleto:       [BOLETO, P_BOLETO],
  tarjeta:      [TARJETA, P_TARJETA],
  tope:         [TOPE, P_TOPE],
  tren:         [TREN, P_TREN],
  piedra:       [PIEDRA, P_PIEDRA],
  termometro:   [TERMOMETRO, P_TERMOMETRO],
  cinta:        [CINTA, P_CINTA],
  chacarero:    [CHACARERO, P_CHACARERO],
  neblina:      [NEBLINA, P_NEBLINA],
  lucuma:       [LUCUMA, P_LUCUMA],
  caballo:      [CABALLO, P_CABALLO],
  guia:         [GUIA, P_GUIA],
  sombrilla:    [SOMBRILLA, P_SOMBRILLA],
  flotador:     [FLOTADOR, P_FLOTADOR],
  yate:         [YATE, P_YATE],
  salvavidas:   [SALVAVIDAS, P_SALVAVIDAS],
  varilla:      [VARILLA, P_VARILLA],
  mezcladora:   [MEZCLADORA, P_MEZCLADORA],
  escalera:     [ESCALERA, P_ESCALERA],
  maestro:      [MAESTRO, P_MAESTRO],
  ruleta:       [RULETA, P_RULETA],
  cronometro:   [CRONOMETRO, P_CRONOMETRO],
  croupier:     [CROUPIER, P_CROUPIER],
  mesa:         [MESA, P_MESA],
  ficha:        [FICHA, P_FICHA],
  banquero:     [BANQUERO, P_BANQUERO],
  metro:        [METRO, P_METRO],
  dado:         [DADO, P_DADO],
  moneda:       [MONEDA, P_MONEDA],
  tambor:       [TAMBOR, P_TAMBOR],
  basilisco:    [BASILISCO, P_BASILISCO],
  frasco:       [FRASCO, P_FRASCO],
  boticario:    [BOTICARIO, P_BOTICARIO],
  tranvia:      [TRANVIA, P_TRANVIA],
  billete:      [BILLETE, P_BILLETE],
  balanza:      [BALANZA, P_BALANZA],
  espejo:       [ESPEJO, P_ESPEJO],
  jarra:        [JARRA, P_JARRA],
  birrete:      [BIRRETE, P_BIRRETE],
  telegrafo:    [TELEGRAFO, P_TELEGRAFO],
  astronomo:    [ASTRONOMO, P_ASTRONOMO],
  locomotora:   [LOCOMOTORA, P_LOCOMOTORA],
  arpa:         [ARPA, P_ARPA],
  cuchara:      [CUCHARA, P_CUCHARA],
  cebada:       [CEBADA, P_CEBADA],
  espuma:       [ESPUMA, P_ESPUMA],
  barril:       [BARRIL, P_BARRIL],
  duende:       [DUENDE, P_DUENDE],
  cervecero:    [CERVECERO, P_CERVECERO],
  vagoneta:     [VAGONETA, P_VAGONETA],
  columna:      [COLUMNA, P_COLUMNA],
  lechuza:      [LECHUZA, P_LECHUZA],
  anfora:       [ANFORA, P_ANFORA],
  corintio:     [CORINTIO, P_CORINTIO],
  rayo:         [RAYO, P_RAYO],
  olivo:        [OLIVO, P_OLIVO],
  oraculo:      [ORACULO, P_ORACULO],
  trirreme:     [TRIRREME, P_TRIRREME],
  samovar:      [SAMOVAR, P_SAMOVAR],
  oso:          [OSO, P_OSO],
  matrioshka:   [MATRIOSHKA, P_MATRIOSHKA],
  termoruso:    [TERMORUSO, P_TERMORUSO],
  ajedrez:      [AJEDREZ, P_AJEDREZ],
  sputnik:      [SPUTNIK, P_SPUTNIK],
  zar:          [ZAR, P_ZAR],
  troika:       [TROIKA, P_TROIKA],
  valija:       [VALIJA, P_VALIJA],
  recibo:       [RECIBO, P_RECIBO],
  molinete:     [MOLINETE, P_MOLINETE],
  changuito:    [CHANGUITO, P_CHANGUITO],
  bandoneon:    [BANDONEON, P_BANDONEON],
  gancho:       [GANCHO, P_GANCHO],
  oficial:      [OFICIAL, P_OFICIAL],
  colectivo:    [COLECTIVO, P_COLECTIVO],
  pinguino:     [PINGUINO, P_PINGUINO],
  vuvuzela:     [VUVUZELA, P_VUVUZELA],
  cascosa:      [CASCOSA, P_CASCOSA],
  protea:       [PROTEA, P_PROTEA],
  cabria:       [CABRIA, P_CABRIA],
  rand:         [RAND, P_RAND],
  estadistico:  [ESTADISTICO, P_ESTADISTICO],
  teleferico:   [TELEFERICO, P_TELEFERICO],
  anillo:       [ANILLO, P_ANILLO],
  sonda:        [SONDA, P_SONDA],
  asteroide:    [ASTEROIDE, P_ASTEROIDE],
  cristal:      [CRISTAL, P_CRISTAL],
  gusano:       [GUSANO, P_GUSANO],
  medusa:       [MEDUSA, P_MEDUSA],
  reysaturno:   [REYSATURNO, P_REYSATURNO],
  nave:         [NAVE, P_NAVE],
  lentes:       [LENTES, P_LENTES],
  boletoj:      [BOLETOJ, P_BOLETOJ],
  cajota:       [CAJOTA, P_CAJOTA],
  escalonj:     [ESCALONJ, P_ESCALONJ],
  dni:          [DNI, P_DNI],
  lunita:       [LUNITA, P_LUNITA],
  jupiterino:   [JUPITERINO, P_JUPITERINO],
};

const cocidos = {};   // nombre -> { canvas, ancho, alto } (ya escalados)
const espejos = {};   // versiones volteadas horizontalmente

/** Pinta una definición en un lienzo fuera de pantalla. */
function cocinar(filas, paleta, escala) {
  const ancho = filas[0].length, alto = filas.length;
  const c = document.createElement("canvas");
  c.width = ancho * escala; c.height = alto * escala;
  const g = c.getContext("2d");
  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < filas[y].length; x++) {
      const color = paleta[filas[y][x]];
      if (!color) continue;                    // "." o letra no definida = transparente
      g.fillStyle = color;
      g.fillRect(x * escala, y * escala, escala, escala);
    }
  }
  return { canvas: c, ancho: c.width, alto: c.height };
}

function voltear(sprite) {
  const c = document.createElement("canvas");
  c.width = sprite.ancho; c.height = sprite.alto;
  const g = c.getContext("2d");
  g.translate(sprite.ancho, 0); g.scale(-1, 1);
  g.drawImage(sprite.canvas, 0, 0);
  return { canvas: c, ancho: c.width, alto: c.height };
}

/** Cocina todos los sprites. Devuelve la lista de problemas encontrados (vacía si todo bien). */
export function prepararSprites(escala = 2) {
  const problemas = [];
  for (const [nombre, [filas, paleta]] of Object.entries(DEFINICIONES)) {
    const ancho = filas[0].length;
    filas.forEach((f, i) => {
      if (f.length !== ancho) problemas.push(`${nombre}: la fila ${i} mide ${f.length} y debería medir ${ancho}`);
    });
    cocidos[nombre] = cocinar(filas, paleta, escala);
    espejos[nombre] = voltear(cocidos[nombre]);
  }
  return problemas;
}

/**
 * Dibuja un sprite con su esquina superior izquierda en (x, y).
 * Con `escala` se puede agrandar (por ejemplo, José en modo grande).
 */
export function pintar(ctx, nombre, x, y, mirandoIzquierda = false, escala = 1) {
  const s = (mirandoIzquierda ? espejos : cocidos)[nombre];
  if (!s) return;
  if (escala === 1) {
    ctx.drawImage(s.canvas, Math.round(x), Math.round(y));
  } else {
    ctx.drawImage(s.canvas, Math.round(x), Math.round(y),
      Math.round(s.ancho * escala), Math.round(s.alto * escala));
  }
}

/** Tamaño ya escalado de un sprite, útil para centrarlo sobre una caja. */
export function medida(nombre) {
  const s = cocidos[nombre];
  return s ? { ancho: s.ancho, alto: s.alto } : { ancho: 0, alto: 0 };
}

/** Copia de un sprite en un canvas suelto (para mostrarlo dentro del HTML). */
export function miniatura(nombre, escala = 3) {
  const [filas, paleta] = DEFINICIONES[nombre] || DEFINICIONES.gaviota;
  return cocinar(filas, paleta, escala).canvas;
}
