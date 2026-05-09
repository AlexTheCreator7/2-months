const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

// ── DATOS (solo info, sin posición) ────────────────────
const starData = [
  // 0
  {
    label: "La primera vez que hablamos",
    date: "Agosto 2025",
    description: "No imaginaba que ese simple mensaje cambiaría todo. que con unas simples palabras creariamos esta historia tan bonita juntos",
    image: null,
  },
  // 1
  {
    label: "Cuando reimos juntos por primera vez",
    date: "Enero 2021",
    description: "Ahí supe que tenías algo especial.",
    image: null,
    quote: "Te reíste de algo tonto que dije y tu risa se convirtió en mi sonido favorito desde el primer día.",
  },
  // 2
  {
    label: "Las primeras conversaciones largas",
    date: "setiembre 2025",
    description: "Horas hablando y aún así no era suficiente, siempre con las llamadas y con el disc, siempre estamos hablando y queriendo hablar más, no importa la hora ni el día, siempre es un buen momento para hablar contigoa amor.",
    image: null,
  },
  // 3
  {
    label: "El inicio de algo bonito",
    date: "Diciembre 2025",
    description: "Sin darnos cuenta, ya éramos importantes, sin darnos cuenta ya estaba naciendo algo bonito amor.",
    image: null,
  },
  // 4
  {
    label: "Nuestra primera cita",
    date: "Octubre 2025",
    description: "Los nervios, las miradas, todo valió la pena, ese viaje valio cada segundo, cada minuto, cada hora, ese dia fue el meejor dia de mi vida, y lo mejor es que fue contigo, mi amor.",
    image: "assets/images/recuerdos/recuerdo5.jpeg",
  },
  // 5
  {
    label: "Ese día especial",
    date: "Octubre 2025",
    description: "El momento en que todo se sintió diferente, donde supe que esto era real, cuando nos regalaos las cosas fue algo muy especial",
    image: "assets/images/recuerdos/recuerdo6.jpeg",
  },
  // 6
  {
    label: "Las primeras salidas",
    date: "Diciembre 2025",
    description: "Cada momento contigo era único, y que tu vinieras aca fue la mejor semana de mi existencia, cada recuerdo lo llevo en mi corazon",
    image: "assets/images/recuerdos/recuerdo8.jpeg",
  },
  // 7
  {
    label: "Los pequeños detalles",
    date: "2025",
    description: "Ahí entendí que el amor está en lo simple, en esos pequeños momentos que compartimos cada día, cada detalle tuyo me enamora más y más, cada detalle tuyo es un tesoro para mi.",
    image: null ,
  },
  // 8
  {
    label: "Momentos inolvidables",
    date: "Diciembre 2025",
    description: "Cuando ese muelle me agarraste la mano, y fuiste tu xd, porque yo me moria de miedo, pero te juro que me senti muy feliz en ese momento y queria que fuera eterno.",
    image: "assets/images/recuerdos/recuerdo10.jpeg",
  },
  // 9
  {
    label: "Los dias en chiclayo ",
    date: "Diciembre 2025",
    description: "Descubriendo como era el otro despues de mucho tiempo hablando por chat, fue la primera interaccion que tubimos y simplemento me encanto",
    image: "assets/images/recuerdos/recuerdo11.jpeg",
  },
  // 10
  {
    label: "Ese abrazo especial",
    date: "Diciembre 2025",
    description: "Sentí que ahí era donde pertenecía, senti que era mi lugar favorito en el mundo, senti que ese abrazo era el mejor abrazo del mundo, senti que ese abrazo era el comienzo de algo hermoso",
    image: "assets/images/recuerdos/recuerdo12.jpeg",
  },
  // 11
  {
    label: "Las risas sin control",
    date: "Enero 2026",
    description: "Contigo todo es más divertido y ese dia fue muy divertido, me encanta reir contigo, me encanta que siempre encontremos algo para reirnos juntos jajajaj",
    image: "assets/images/recuerdos/recuerdo13.jpeg",
  },
  // 12
  {
    label: "Momentos simples",
    date: "Febrero 2026",
    description: "Pero contigo, todo se siente grande, cada momento contigo es valioso porque es contigo mi amor, tu lo eres todo",
    image: "assets/images/recuerdos/recuerdo14.jpeg",
  },
  // 13
  {
    label: "Dias que lo son todo",
    date: "Febrero 2025",
    description: "Cuando te di el anillo promesa el 2 de febrero ya que tambien fue tu cumpleaños, mantendre mi promesa de estar contigo en las buenas y en las malas",
    image: "assets/images/recuerdos/recuerdo15.jpeg",
  },
  // 14
  {
    label: "Días difíciles",
    date: "2025-26",
    description: "Pero siempre juntos, siempre fuertes, siemopre porque somos un equipo, siempre porque nuestro amor es más fuerte que cualquier dificultad, siempre porque juntos podemos superar cualquier cosa.",
    image: null,
  },
  // 15
  {
    label: "Apoyándonos",
    date: "2025-26",
    description: "Nunca soltándonos, pase lo que pase.",
    image: null,
  },
  // 16
  {
    label: "Creciendo juntos",
    date: "2025",
    description: "Aprendiendo uno del otro cada día, aprendiendo a ser mejores juntos, aprendiendo a amarnos más cada día, aprendiendo a construir algo real y bonito juntos.",
    image: null,
  },
  // 17
  {
    label: "Sueños compartidos",
    date: "Infinitooo",
    description: "Pensando en todo lo que vendrá, en todo lo que pasaremos pero juntos",
    image: null,
  },
  // 18
  {
    label: "Nuestro camino",
    date: "2026",
    description: "Construyendo algo real y bonito, somos tu y yo mi amor, nadie mas, los dos por simpre :3",
    image: "assets/images/recuerdos/recuerdo20.jpeg", 
  },
  // 19
  {
    label: "Tu sonrisa",
    date: "Siempre",
    description: "Lo que ilumina incluso mis días grises, unas de las cosas que mas me gustan de ti",
    image: null,
    quote: "Hay días en que lo único que necesito es recordar tu sonrisa para que todo tenga sentido.",
  },
  // 20
  {
    label: "Tu mirada",
    date: "Siempre",
    description: "Donde me pierdo y me encuentro, tus ojos son mi refugio y mi hogar, tus ojos son el espejo de tu alma y yo me siento afortunado de poder verlos cada día.",
    image: null,
  },
  // 21
  {
    label: "Tu forma de ser",
    date: "Siempre",
    description: "Eso que te hace única, eso que me enamora cada día, eso que me hace sentir tan afortunado de tenerte en mi vida, eso que me hace amarte más cada día.",
    image: null,
  },
  // 22
  {
    label: "Todo lo que eres",
    date: "Siempre",
    description: "Y todo lo que amo de ti, todo lo que signicas para mi, mi amor, mi niña y mi chiquita.",
    image: "assets/images/recuerdos/recuerdo24.jpeg",
  },
  // 23
  {
    label: "Lo que hemos construido",
    date: "Hoy",
    description: "Cada recuerdo forma este amor, cada recuerdo nos llevo hasta aqui amor",
    image: "assets/images/recuerdos/recuerdo25.jpeg",
  },
  // 24
  {
    label: "Te amo",
    date: "Siempre",
    description: "Y esto es solo el comienzo.",
    image: null,
    quote: "Te amo no solo cuando todo está bien, sino también en los silencios, en los días difíciles, en cada versión de nosotros.",
  },
  // 25
  {
    label: "Un día cualquiera contigo",
    date: "2025-26",
    description: "Incluso lo simple se vuelve especial si es contigo.",
    image: null,
  },
  // 26
  {
    label: "Tus mensajes",
    date: "Siempre",
    description: "Siempre logran sacarme una sonrisa, sea en el momento que sea, una notificacion tuya lo es todo para mi",
    image: null,
  },
  // 27
  {
    label: "Cuando te extraño",
    date: "Siempre",
    description: "Porque incluso en la distancia estás presente, siempre estas presente en mis dias ",
    image: null,
  },
  // 28
  {
    label: "Nuestros silencios",
    date: "Siempre",
    description: "Porque incluso sin hablar, todo se siente bien, el mundo se silencia y somos tu y yo mi amor",
    image: null,
  },
  // 29
  {
    label: "Tu compañía",
    date: "Siempre",
    description: "Es mi lugar favorito en el mundo.",
    image: null,
  },
  // 30
  {
    label: "Pequeños momentos",
    date: "Siempre",
    description: "Que terminan siendo los más grandes.",
    image: null,
  },
  // 31
  {
    label: "Cuando pienso en ti",
    date: "Siempre",
    description: "Es inevitable sonreír sin razón.",
    image: null,
  },
  // 32
  {
    label: "Nuestro presente",
    date: "Hoy",
    description: "Donde todo lo vivido cobra sentido.",
    image: null,
  },
  // 33
  {
    label: "Lo que viene",
    date: "Futuro",
    description: "Todo lo que aún nos falta por vivir juntos.",
    image: null,
  },
  // 34
  {
    label: "Cada día contigo",
    date: "Siempre",
    description: "Es una nueva razón para agradecer.",
    image: null,
  },
  // 35
  {
    label: "Nuestro amor",
    date: "Siempre",
    description: "No perfecto, pero real y fuerte.",
    image: null,
  },
  // 36
  {
    label: "Para siempre",
    date: "∞",
    description: "Porque esto no tiene final.",
    image: "assets/images/recuerdos/recuerdo36.jpeg",
  },
];

// ── LAYOUT DESKTOP — T E  A M O (horizontal) ──────────
const layoutDesktop = [
  // ── T mayúscula ──────────────────────────────────
  { x: 7.0, y: 28.0, connections: [1] },
  { x: 11.5, y: 27.5, connections: [2, 3] },
  { x: 16.0, y: 28.0, connections: [] },
  { x: 11.8, y: 46.0, connections: [4] },
  { x: 13.5, y: 57.0, connections: [] },

  // ── e minúscula ─────────────────────────────────
  { x: 20.5, y: 50.0, connections: [10, 11] },
  { x: 19.5, y: 45.0, connections: [5] },
  { x: 21.5, y: 39.0, connections: [6] },
  { x: 24.5, y: 37.0, connections: [7] },
  { x: 26.5, y: 41.0, connections: [8] },
  { x: 23.5, y: 47.0, connections: [9] },
  { x: 22, y: 55.0, connections: [] },
  { x: 25, y: 55.0, connections: [11] },
  { x: 27.5, y: 50.0, connections: [12] },

  // ── a minúscula ────────────────────────────────
  { x: 42.5, y: 36.0, connections: [15] }, //1
  { x: 47.0, y: 30.0, connections: [16] }, //2
  { x: 51.0, y: 36.0, connections: [17] }, //3
  { x: 50.5, y: 42.0, connections: [18] }, //4
  { x: 50.0, y: 54.0, connections: [19, 20] }, //5
  { x: 51.5, y: 56.5, connections: [] }, //6
  { x: 46.0, y: 56.0, connections: [21] }, //7
  { x: 43.0, y: 49.0, connections: [22] }, //8
  { x: 46.0, y: 42.0, connections: [17] }, //9

  // ── m minúscula ────────────────────────────────
  { x: 55.0, y: 33.0, connections: [24, 25] },
  { x: 55.2, y: 49.0, connections: [] },
  { x: 59.5, y: 30.5, connections: [26] },
  { x: 63.0, y: 34.5, connections: [27, 28] },
  { x: 63.2, y: 49.5, connections: [] },
  { x: 67.0, y: 30.0, connections: [29] },
  { x: 70.5, y: 35.0, connections: [30] },
  { x: 70.8, y: 49.5, connections: [] },

  // ── o minúscula ────────────────────────────────
  { x: 77.0, y: 31.5, connections: [32, 36] },
  { x: 82.0, y: 28.5, connections: [33] },
  { x: 85.5, y: 36.0, connections: [34] },
  { x: 84.5, y: 47.5, connections: [35] },
  { x: 79.5, y: 52.0, connections: [36] },
  { x: 75.5, y: 44.5, connections: [] },
];

// ── LAYOUT MÓVIL — TE (arriba) / AMO (abajo) ──────────
const layoutMobile = [
  // ── T (0-4) — fila 1 izquierda
  { x: 8, y: 10, connections: [1] },
  { x: 18, y: 9.5, connections: [2, 3] },
  { x: 28, y: 10, connections: [] },
  { x: 18, y: 22, connections: [4] },
  { x: 22, y: 30, connections: [] },

  // ── e (5-13) — fila 1 derecha
  { x: 38, y: 28, connections: [10, 11] }, //1
  { x: 36, y: 24, connections: [5] }, //2
  { x: 38, y: 20, connections: [6] }, //3
  { x: 51, y: 18, connections: [7] }, //4
  { x: 56.5, y: 22, connections: [8] }, //5
  { x: 49, y: 26, connections: [9] }, //6
  { x: 40, y: 32, connections: [] }, //7
  { x: 52, y: 32, connections: [11] }, //8
  { x: 60, y: 28, connections: [12] }, //9

  // ── a (14-22) — fila 2 izquierda
  { x: 17, y: 50, connections: [15] },
  { x: 23, y: 48, connections: [16] },
  { x: 29, y: 52, connections: [17] },
  { x: 28, y: 58, connections: [18] },
  { x: 27, y: 65, connections: [19, 20] },
  { x: 31, y: 68, connections: [] },
  { x: 20, y: 70, connections: [21] },
  { x: 13, y: 66, connections: [22] },
  { x: 15, y: 58, connections: [17] },
  //48 - 65

  // ── m (23-30) — fila 2 centro
  { x: 43, y: 50, connections: [24, 25] },
  { x: 43, y: 65, connections: [] },
  { x: 48, y: 48, connections: [26] },
  { x: 53, y: 52, connections: [27, 28] },
  { x: 53, y: 65, connections: [] },
  { x: 58, y: 48, connections: [29] },
  { x: 63, y: 52, connections: [30] },
  { x: 63, y: 65, connections: [] },

  // ── o (31-36) — fila 2 derecha
  { x: 74, y: 50, connections: [32, 36] },
  { x: 83, y: 47, connections: [33] },
  { x: 90, y: 52, connections: [34] },
  { x: 89, y: 62, connections: [35] },
  { x: 81, y: 64, connections: [36] },
  { x: 73, y: 59, connections: [] },
];

// ── MERGE posición + datos ──────────────────────────────
function getStars() {
  const isMobile = window.innerWidth < 768;
  const layout = isMobile ? layoutMobile : layoutDesktop;
  return layout.map((pos, i) => ({ ...pos, ...starData[i] }));
}

// ── TAMAÑO DEL CANVAS ──────────────────────────────────
function resize() {
  const parent = canvas.parentElement;
  canvas.width = parent.offsetWidth;
  canvas.height = parent.offsetHeight;
  draw();
}

// ── HELPER: % a px ─────────────────────────────────────
function toPixel(star) {
  return {
    px: (star.x / 100) * canvas.width,
    py: (star.y / 100) * canvas.height,
  };
}

// ── ÍCONOS DE ESTRELLAS ────────────────────────────────
function renderStarIcons(stars) {
  document.querySelectorAll(".star-icon").forEach((el) => el.remove());

  stars.forEach((star) => {
    const { px, py } = toPixel(star);

    const icon = document.createElement("i");
    icon.className = "ri-star-fill star-icon";
    icon.style.left = px + "px";
    icon.style.top = py + "px";

    icon.addEventListener("click", () => showModal(star));
    canvas.parentElement.appendChild(icon);
  });
}

// ── LÍNEA CON GLOW ─────────────────────────────────────
function drawGlowLine(x1, y1, x2, y2) {
  ctx.save();

  ctx.shadowColor = "rgba(180, 210, 255, 0.6)";
  ctx.shadowBlur = 12;
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.shadowColor = "rgba(220, 235, 255, 0.9)";
  ctx.shadowBlur = 6;
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.restore();
}

// ── DIBUJO ─────────────────────────────────────────────
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const stars = getStars();

  stars.forEach((star) => {
    const { px, py } = toPixel(star);
    star.connections.forEach((targetIndex) => {
      const { px: tx, py: ty } = toPixel(stars[targetIndex]);
      drawGlowLine(px, py, tx, ty);
    });
  });

  renderStarIcons(stars);
}

// ── MODAL ──────────────────────────────────────────────
function showModal(star) {
  document.querySelector(".star-modal")?.remove();

  const modal = document.createElement("div");
  modal.className = "star-modal";

  let mediaHtml = "";
  if (star.image) {
    mediaHtml = `<img class="modal-img" src="${star.image}" alt="${star.label}" />`;
  } else if (star.quote) {
    mediaHtml = `<div class="modal-quote">${star.quote}</div>`;
  }

  modal.innerHTML = `
    <button class="modal-close"><i class="ri-close-line"></i></button>
    <div class="modal-header">
      <span class="modal-star-icon">★</span>
      <h3 class="modal-title">${star.label}</h3>
    </div>
    ${mediaHtml}
    <p class="modal-desc">${star.description}</p>
    <span class="modal-date">${star.date}</span>
  `;

  document.body.appendChild(modal);
  modal
    .querySelector(".modal-close")
    .addEventListener("click", () => modal.remove());
}

// ── INIT ───────────────────────────────────────────────
window.addEventListener("resize", resize);
resize();