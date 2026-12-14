const menu = document.querySelector("#menu"),
  toggle = document.querySelector("#toggle");
function show(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
}
toggle.onclick = () => show(!menu.classList.contains("open"));
menu.onclick = () => show(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    show(false);
    toggle.focus();
  }
});
const dialog = document.querySelector(".viewer"),
  image = dialog.querySelector("img");
document.querySelectorAll(".zoom").forEach(
  (a) =>
    (a.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      setScale(false);
      image.src = a.href;
      image.alt = a.firstElementChild.alt;
      dialog.showModal();
      image.parentElement.scrollTo(0, 0);
    }),
);
const scale = dialog.querySelector(".scale");
function setScale(large) {
  image.classList.toggle("full", large);
  scale.textContent =
    document.documentElement.lang === "ru"
      ? large
        ? "По размеру"
        : "Увеличить"
      : large
        ? "Fit image"
        : "Zoom in";
  if (!large) image.parentElement.scrollTo(0, 0);
}
dialog.onclick = (e) => {
  if (e.target === image || e.target === scale)
    setScale(!image.classList.contains("full"));
  else if (e.target === dialog || e.target.closest("button")) dialog.close();
};
image.parentElement.tabIndex = 0;
document
  .querySelector(".print")
  ?.addEventListener("click", () => window.print());
document.querySelector(".language").onclick = (e) => {
  e.currentTarget.hash = location.hash;
};
document.querySelectorAll(".vc-demo").forEach((box) => {
  const fit = box.querySelector(".vm-fit");
  if (fit)
    new ResizeObserver(() =>
      fit.style.setProperty("--s", fit.clientWidth / 560),
    ).observe(fit);
  const dots = [...box.querySelectorAll(".vc-dot")],
    animations = box.getAnimations({ subtree: true });
  const play = document.createElement("button"),
    ru = document.documentElement.lang === "ru";
  let active = false,
    step = 0;
  function playback(value) {
    active = value;
    animations.forEach((a) => (value ? a.play() : a.pause()));
    play.textContent = value
      ? ru
        ? "Пауза"
        : "Pause"
      : ru
        ? "Смотреть демо"
        : "Play demo";
  }
  function go(i) {
    step = (i + dots.length) % dots.length;
    playback(false);
    animations.forEach(
      (a) => (a.currentTime = 1000 * (Number(dots[step].dataset.t) + 0.7)),
    );
    dots.forEach((d, j) => d.setAttribute("aria-pressed", j === step));
  }
  box.append(play);
  play.onclick = () => {
    dots.forEach((d) => d.removeAttribute("aria-pressed"));
    playback(!active);
  };
  dots.forEach((d, i) => (d.onclick = () => go(i)));
  box.querySelectorAll(".vc-arrow").forEach(
    (b) =>
      (b.onclick = () => {
        if (active) {
          let time =
            (animations[0].currentTime / 1000) %
            (Number(box.dataset.len) || 18.6);
          step = dots.findLastIndex((d) => Number(d.dataset.t) <= time);
        }
        go(step + Number(b.dataset.dir));
      }),
  );
  go(0);
});

document.querySelectorAll(".views").forEach((group) => {
  const card = group.closest(".feature");
  const screen = card.querySelector("img");
  const captions = card.querySelectorAll(".screen-copy span");
  group.hidden = false;
  group.onclick = (e) => {
    const button = e.target.closest("button");
    if (!button || button.getAttribute("aria-pressed") === "true") return;
    screen.src = button.dataset.screen;
    screen.alt = button.textContent;
    Array.from(group.children).forEach((item, index) => {
      item.setAttribute("aria-pressed", item === button);
      captions[index].setAttribute("aria-hidden", item !== button);
    });
  };
});

document.querySelectorAll(".concept").forEach((trigger) => {
  const modal = document.getElementById(trigger.getAttribute("aria-controls"));
  trigger.onclick = () => {
    modal.showModal();
    modal.querySelector(".modal-body").scrollTop = 0;
  };
  modal.querySelector("button").onclick = () => modal.close();
  modal.onclick = (e) => {
    if (e.target === modal) modal.close();
  };
});

document.querySelectorAll(".revision").forEach((comparison) => {
  const controls = comparison.querySelector(".revision-buttons");
  const frames = comparison.querySelectorAll("figure");
  function select(index) {
    frames.forEach((frame, i) => {
      frame.hidden = i !== index;
      controls.children[i].setAttribute("aria-pressed", i === index);
    });
  }
  Array.from(controls.children).forEach((button, i) => {
    button.onclick = () => select(i);
  });
  select(1);
  controls.hidden = false;
});
