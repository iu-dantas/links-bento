(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Ano no rodapé */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* Relógio (horário de Brasília) */
  const clock = document.getElementById("clock");
  const fmt = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
  const tick = () => {
    const [h, m] = fmt.format(new Date()).split(":");
    clock.innerHTML = `${h}<span class="colon">:</span>${m}`;
  };
  tick();
  setInterval(tick, 10_000);

  /* Palavras que giram no perfil */
  const words = [...document.querySelectorAll(".rotator .word")];
  if (words.length > 1 && !reduceMotion) {
    let i = 0;
    setInterval(() => {
      const cur = words[i];
      i = (i + 1) % words.length;
      const next = words[i];
      cur.classList.remove("is-on");
      cur.classList.add("is-out");
      next.classList.remove("is-out");
      next.classList.add("is-on");
      setTimeout(() => cur.classList.remove("is-out"), 650);
    }, 2200);
  }

  /* Marquee infinito: duplica os itens */
  const track = document.querySelector(".track");
  if (track) {
    [...track.children].forEach((li) => {
      const clone = li.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  }

  /* Luz que segue o cursor + leve inclinação 3D */
  const bento = document.getElementById("bento");
  const cards = [...bento.querySelectorAll(".card")];

  bento.addEventListener("pointermove", (e) => {
    for (const card of cards) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
  });

  if (finePointer && !reduceMotion) {
    cards.filter((c) => c.matches("a.card")).forEach((card) => {
      // espera a animação de entrada terminar antes de controlar o transform
      card.addEventListener("animationend", () => (card.style.animation = "none"), { once: true });

      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => (card.style.transform = ""));
    });
  }
})();
