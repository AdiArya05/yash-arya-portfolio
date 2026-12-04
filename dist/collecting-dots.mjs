const clamp = value => Math.min(1, Math.max(0, value));
const smooth = value => value ** 3 * (10 + value * (6 * value - 15));

function travel(progress, distance) {
  const position = progress * distance;
  const easingDistance = Math.min(32, distance / 4);
  if (position < easingDistance) return position * smooth(position / easingDistance);
  const remaining = distance - position;
  return remaining < easingDistance
    ? distance - remaining * smooth(remaining / easingDistance)
    : position;
}

function center(element) {
  const { x, y, width, height } = element.getBoundingClientRect();
  return { x: x + width / 2, y: y + height / 2 + window.scrollY };
}

export function attachCollectingDots() {
  const origin = document.querySelector(".collecting-dots-origin");
  const track = document.querySelector(".folio-track");
  if (!origin || !track) return;
  const arrival = track.querySelector(".arrival-dot");

  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const abort = new AbortController();
  const listener = { signal: abort.signal };
  const layer = document.createElement("div");
  layer.className = "collecting-dots-flight";
  layer.setAttribute("aria-hidden", "true");
  const dots = [...origin.children].map(anchor => {
    const marker = document.getElementById(anchor.dataset.destination)
      ?.querySelector(".tl-head > .tl-dot");
    if (!marker) return null;

    const dot = document.createElement("i");
    layer.append(dot);
    return { anchor, marker, dot };
  }).filter(Boolean);

  let frame = 0;
  let scroll = window.scrollY;
  let previousTime = 0;
  let paths = [];

  function paint(viewportScroll) {
    for (const path of paths) {
      const { dot, finalLeg } = path;
      path.marker.classList.toggle("dot-arrived", scroll >= path.end);
      finalLeg?.marker.classList.toggle("dot-arrived", scroll >= finalLeg.end);
      const leg = finalLeg && scroll >= finalLeg.start ? finalLeg : path;
      const { marker, from, to, start, end, bendLength, spread, startScale, finalScale } = leg;
      const hidden = scroll >= end;
      if (dot.hidden !== hidden) dot.hidden = hidden;
      if (hidden) continue;

      const distanceScrolled = scroll - start;
      const progress = clamp(distanceScrolled / (end - start));
      const across = smooth(clamp(distanceScrolled / bendLength));
      const arc = Math.sin(Math.PI * progress) ** 2;
      const x = from.x + (to.x - from.x) * across - spread * arc;
      const y = from.y + travel(progress, to.y - from.y) + 14 * Math.sin(Math.PI * across) + 8 * arc;
      const distance = Math.hypot(to.x - x, to.y - y);
      const scale = startScale + .20 * arc + (finalScale - startScale) * across;
      const opacity = smooth(clamp((distance - 5) / 10));
      if (path.opacity !== opacity) {
        dot.style.opacity = opacity;
        path.opacity = opacity;
      }
      if (leg.opacityAtMarker !== opacity) {
        marker.style.setProperty("--landing", 1 - opacity);
        leg.opacityAtMarker = opacity;
      }
      dot.style.transform = `translate3d(${x}px,${y - viewportScroll}px,0) translate(-50%,-50%) scale(${scale})`;
    }
  }

  function tick(now) {
    frame = 0;
    const target = window.scrollY;
    const elapsed = previousTime ? Math.min(40, now - previousTime) : 16;
    previousTime = now;
    scroll += (target - scroll) * (1 - Math.exp(-elapsed / 95));

    if (Math.abs(target - scroll) > .2) {
      schedule();
    } else {
      scroll = target;
      previousTime = 0;
    }
    paint(target);
  }

  function schedule() {
    if (!media.matches && !frame) frame = requestAnimationFrame(tick);
  }

  function measure() {
    if (media.matches) return;
    const height = window.innerHeight;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - height);
    paths = dots.map((pair, index) => {
      const to = center(pair.marker);
      const start = Math.min(4 + index * 12, maxScroll * .45);
      const finishesTrail = arrival && index === dots.length - 1 && maxScroll > 8;
      const deadline = finishesTrail ? maxScroll - Math.min(132, maxScroll * .25) : maxScroll;
      const end = Math.max(start + 1, Math.min(deadline, Math.max(start + 92, to.y - height * .60)));
      const finalScale = 5.1 / pair.anchor.offsetWidth;
      const path = {
        ...pair,
        from: center(pair.anchor),
        to,
        start,
        end,
        bendLength: Math.min(146 + index * 5, (end - start) * .85),
        spread: (window.innerWidth < 620 ? 7 : 12) + index * 1.5,
        startScale: 1,
        finalScale
      };
      if (finishesTrail) {
        path.finalLeg = {
          marker: arrival,
          from: to,
          to: center(arrival),
          start: end + Math.min(24, (maxScroll - end) * .20),
          end: maxScroll,
          bendLength: maxScroll - end,
          spread: 6,
          startScale: finalScale,
          finalScale
        };
      }
      return path;
    });
    paint(window.scrollY);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    scroll = window.scrollY;
    if (media.matches) {
      layer.remove();
      origin.removeAttribute("data-animated");
      arrival?.classList.remove("dot-arrived");
      dots.forEach(({ marker, dot }) => {
        marker.classList.remove("dot-arrived");
        dot.hidden = false;
      });
      return;
    }
    track.before(layer);
    measure();
    origin.dataset.animated = "";
  }

  const resize = new ResizeObserver(measure);
  resize.observe(track);
  resize.observe(origin);
  window.addEventListener("scroll", schedule, { passive: true, ...listener });
  window.addEventListener("resize", measure, { passive: true, ...listener });
  media.addEventListener("change", syncMotion, listener);
  syncMotion();

  return () => {
    abort.abort();
    resize.disconnect();
    cancelAnimationFrame(frame);
    layer.remove();
  };
}
