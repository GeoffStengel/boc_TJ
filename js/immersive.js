import { OrthographicCamera, Scene, WebGLRenderer } from "../vendor/three.module.min.js";
import { createBottle, createTrails } from "./bottle.js";

/* === SCROLL CHOREOGRAPHY START === */
function observeSections() {
  if (!("IntersectionObserver" in window)) return () => {};
  const animations = gsap.context(() => {});
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      animations.add(() => {
        gsap.from(entry.target, {
          y: 36, opacity: .25, duration: .8, ease: "power3.out",
          clearProps: "transform,opacity"
        });
      });
    }
  }, { rootMargin: "0px 0px -4% 0px" });
  document.querySelectorAll(".section .reveal, .ingredient-label-summary, .closing-content, .product-grid")
    .forEach(element => observer.observe(element));
  return () => {
    observer.disconnect();
    animations.revert();
  };
}
/* === SCROLL CHOREOGRAPHY END === */

/* === INTERACTIVE SHOWCASE START === */
export function createExperience() {
  const stage = document.getElementById("bottleStage");
  const canvas = document.getElementById("bottleCanvas");
  const button = document.getElementById("spinBottle");
  const hero = document.getElementById("home");
  const photo = document.getElementById("heroProductImage");
  const controller = new AbortController();
  const listen = (target, type, callback) =>
    target.addEventListener(type, callback, { signal: controller.signal });

  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL 2 unavailable");
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 15);
  camera.position.z = 5;
  let bottle;
  let trails;

  function createModels() {
    bottle = createBottle();
    trails = createTrails(innerWidth < 700);
    scene.add(bottle.mesh, trails.group);
  }

  function disposeModels() {
    scene.clear();
    bottle?.dispose();
    trails?.dispose();
    bottle = null;
    trails = null;
  }

  createModels();
  const pose = { turn: 0, tilt: 0, yaw: 0, scale: 1, scroll: 0 };
  let motion = false;
  let visible = true;
  let ready = false;
  let disposed = false;
  let drag = null;
  let clock = 0;
  let frame = 0;
  let lastTime = 0;
  let slideRequest = 0;
  let selectedSlide = null;
  let stopSections;
  let entrance;
  let raisedCard;

  // Listen on the grid so newly filtered products inherit the same interaction.
  const grid = document.getElementById("productGrid");
  function lowerCard() {
    if (!raisedCard) return;
    gsap.to(raisedCard, {
      rotationX: 0, rotationY: 0, y: 0, duration: .4, overwrite: true, clearProps: "transform"
    });
    raisedCard = null;
  }
  listen(grid, "pointermove", event => {
    if (!motion || event.pointerType !== "mouse") return;
    const card = event.target.closest(".product-card");
    if (raisedCard !== card) lowerCard();
    if (!card) return;
    raisedCard = card;
    const rect = card.getBoundingClientRect();
    gsap.to(card, {
      rotationX: (0.5 - (event.clientY - rect.top) / rect.height) * 9,
      rotationY: ((event.clientX - rect.left) / rect.width - 0.5) * 12,
      y: -5, duration: .35, overwrite: true
    });
  });
  listen(grid, "pointerleave", lowerCard);

  function clearCardMotion() {
    raisedCard = null;
    const cards = grid.querySelectorAll(".product-card");
    gsap.killTweensOf(cards);
    gsap.set(cards, { clearProps: "transform" });
  }

  function render() {
    if (!ready || disposed || !visible || document.hidden) return;
    const model = bottle.mesh;
    model.rotation.set(
      pose.tilt + .045 * Math.sin(clock * .7),
      pose.turn + pose.yaw + Math.sin(clock * .82) * .14 + pose.scroll * .85,
      -.18 + Math.sin(clock * .65) * .05 + pose.scroll * .24
    );
    model.scale.setScalar(pose.scale);
    model.position.y = -.005 + .036 * Math.sin(clock * 1.35) + pose.scroll * .2;
    bottle.light(.16 * Math.sin(clock * 1.4) + pose.yaw * .3);
    trails.group.rotation.z = .39 + .10 * Math.sin(clock * .45);
    trails.group.position.y = -.24;
    trails.update(clock);
    renderer.render(scene, camera);
  }

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    // Keep the drawing buffer bounded on high-density phones and large monitors.
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75, Math.sqrt(1450000 / (width * height))));
    renderer.setSize(width, height, false);
    const half = Math.max(1.26, 1.05 * height / width);
    camera.top = half - .10;
    camera.bottom = -half - .10;
    camera.right = half * width / height;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    render();
  }

  function tick(now) {
    const elapsed = now - lastTime;
    if (elapsed >= (innerWidth < 700 ? 32 : 16)) {
      lastTime = now;
      clock += Math.min(elapsed, 50) / 1000;
      render();
    }
    frame = requestAnimationFrame(tick);
  }

  function syncLoop() {
    cancelAnimationFrame(frame);
    if (motion && visible && ready && !document.hidden && !disposed) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    } else {
      render();
    }
  }

  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncLoop();
  });
  viewObserver.observe(hero);
  listen(document, "visibilitychange", syncLoop);
  listen(window, "scroll", () => {
    if (!motion || !visible) return;
    pose.scroll = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight));
  });

  listen(canvas, "pointermove", event => {
    if (drag && event.pointerId === drag.id) {
      pose.turn = drag.start + (event.clientX - drag.x) * 6 / canvas.clientWidth;
      if (!motion) render();
    } else if (motion && !drag && event.pointerType === "mouse") {
      const rect = canvas.getBoundingClientRect();
      gsap.to(pose, {
        yaw: ((event.clientX - rect.left) / rect.width - .5) * .62,
        tilt: ((event.clientY - rect.top) / rect.height - .5) * .34,
        duration: .55, overwrite: "auto"
      });
    }
  });
  listen(canvas, "pointerleave", () => {
    if (motion) gsap.to(pose, { tilt: 0, yaw: 0, overwrite: "auto" });
  });
  listen(canvas, "pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    gsap.killTweensOf(pose, "turn");
    drag = { id: event.pointerId, x: event.clientX, start: pose.turn };
  });
  listen(canvas, "lostpointercapture", () => { drag = null; });
  listen(button, "click", () => {
    gsap.killTweensOf(pose, "turn");
    if (!motion) {
      pose.turn += Math.PI / 2;
      render();
      return;
    }
    gsap.to(pose, {
      turn: (Math.floor(pose.turn / (2 * Math.PI) + .2) + 1) * 2 * Math.PI,
      duration: 1.6, ease: "power2.inOut"
    });
  });
  listen(canvas, "webglcontextlost", event => {
    event.preventDefault();
    stage.hidden = true;
    ready = false;
    syncLoop();
    // Release the old buffers before the restored context receives new ones.
    disposeModels();
  });
  listen(canvas, "webglcontextrestored", () => {
    createModels();
    // Visitors can switch editions while the still artwork is displayed.
    if (selectedSlide) setSlide(selectedSlide);
  });

  function setMotion(enabled) {
    if (motion === enabled || disposed) return;
    motion = enabled;
    if (motion) {
      stopSections = observeSections();
    } else {
      stopSections?.();
      clearCardMotion();
      entrance?.revert();
      gsap.killTweensOf(pose);
      Object.assign(pose, { tilt: 0, yaw: 0, scale: 1, scroll: 0 });
    }
    syncLoop();
  }

  async function setSlide(slide) {
    selectedSlide = slide;
    const request = ++slideRequest;
    try {
      await photo.decode();
      if (disposed || request !== slideRequest || context.isContextLost()) return;
      const rgb = getComputedStyle(document.body).getPropertyValue("--signal")
        .trim().split(/\s+/).map(value => Number(value) / 255);
      bottle.change(slide.edition, photo, rgb);
      trails.change(rgb);
      gsap.killTweensOf(pose);
      Object.assign(pose, { turn: 0, scale: 1, yaw: 0, tilt: 0 });
      stage.hidden = false;
      canvas.setAttribute("aria-label", slide.alt);
      button.setAttribute("aria-label", "Rotate bottle — " + slide.edition);
      ready = true;
      if (motion) {
        entrance?.revert();
        entrance = gsap.context(() => {
          gsap.fromTo(pose, { turn: -1.4, scale: .65 }, {
            turn: 0, scale: 1, duration: 1.15, ease: "power3.out"
          });
          gsap.from(".hero-edition, .hero-description, .hero-actions", {
            x: -28, opacity: 0, stagger: .08, duration: .55,
            ease: "power2.out", clearProps: "transform,opacity"
          });
        });
      }
      resize();
      syncLoop();
    } catch (error) {
      if (disposed || request !== slideRequest) return;
      console.warn("[007-NRG] Bottle preview unavailable.", error.name);
      ready = false;
      stage.hidden = true;
      syncLoop();
    }
  }

  function dispose() {
    disposed = true;
    cancelAnimationFrame(frame);
    sizeObserver.disconnect();
    viewObserver.disconnect();
    controller.abort();
    stopSections?.();
    clearCardMotion();
    entrance?.revert();
    gsap.killTweensOf(pose);
    disposeModels();
    // A later visit reuses this canvas. Reset unpack flags after 2D texture uploads.
    renderer.resetState();
    context.pixelStorei(context.UNPACK_FLIP_Y_WEBGL, false);
    context.pixelStorei(context.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    renderer.dispose();
    stage.hidden = true;
  }

  return { setSlide, setMotion, dispose };
}
/* === INTERACTIVE SHOWCASE END === */
