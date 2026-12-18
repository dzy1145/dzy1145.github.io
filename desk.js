/* =========================================================
   C.e1031 · 个人网站交互
   无依赖，全部原生 JS；尊重 prefers-reduced-motion
   ========================================================= */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- 皮肤切换：墨夜 / Claude（MicroKit ThemeSwitchTrio · Circle 的 vanilla JS 版） ---------- */
  const rootEl = document.documentElement;
  const skinToggle = $("#skinToggle");
  const themeMeta = $('meta[name="theme-color"]');
  const SKIN_KEY = "ce1031-skin";
  const readSkin = () => (rootEl.dataset.skin === "claude" ? "claude" : "noir");

  const paintSkin = (skin) => {
    rootEl.dataset.skin = skin;
    rootEl.style.colorScheme = skin === "claude" ? "light" : "dark";
    if (themeMeta) {
      themeMeta.setAttribute("content", skin === "claude" ? "#fcf8ef" : "#201f27");
    }
    if (!skinToggle) return;
    const next = skin === "claude" ? "noir" : "claude";
    const label = next === "claude" ? "切换到 浅色模式" : "切换到深色模式";
    skinToggle.setAttribute("aria-pressed", String(skin === "claude"));
    skinToggle.setAttribute("aria-label", label);
    skinToggle.title = label;
  };

  const storeSkin = (skin) => {
    try {
      localStorage.setItem(SKIN_KEY, skin);
    } catch (error) {
      /* 隐私模式禁写 localStorage：当前切换仍生效，只是不记忆。 */
    }
  };

  let viewSwitchCount = 0;
  let viewSwitching = false;

  const switchSkin = (next, origin) => {
    if (viewSwitching) return;
    const finish = () => {
      paintSkin(next);
      storeSkin(next);
    };
    if (typeof document.startViewTransition !== "function" || reduceMotion.matches) {
      finish();
      return;
    }

    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const id = String(++viewSwitchCount);
    viewSwitching = true;
    rootEl.dataset.themeSwitch = id;

    try {
      const transition = document.startViewTransition(() => finish());
      transition.ready
        .then(() => {
          rootEl.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 460,
              easing: "cubic-bezier(0.4, 0, 0.2, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
      transition.finished
        .catch(() => {})
        .finally(() => {
          viewSwitching = false;
          if (rootEl.dataset.themeSwitch === id) delete rootEl.dataset.themeSwitch;
        });
    } catch (error) {
      // View Transition 在极少数环境下会同步抛错；退回即时换肤。
      viewSwitching = false;
      if (rootEl.dataset.themeSwitch === id) delete rootEl.dataset.themeSwitch;
      finish();
    }
  };

  if (skinToggle) {
    paintSkin(readSkin());
    skinToggle.addEventListener("click", () => {
      switchSkin(readSkin() === "claude" ? "noir" : "claude", skinToggle);
    });
  }

  /* ---------- 年份 ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const menu = $("#menu");
  const nav = $("#nav");
  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "关闭导航" : "打开导航");
    nav.classList.toggle("open", open);
    if (open) $("a", nav).focus();
  }
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $("header").addEventListener("click", e => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia("(max-width:760px)").addEventListener("change", () => setMenu(false));
  document.addEventListener("focusin", e => {
    if (!e.target.closest("header")) setMenu(false);
  });

  const links = $$("nav a");
  const sections = links.map(link => $(link.hash));
  function highlight() {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const active = atEnd ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= innerHeight * .35).pop();
    links.forEach((link, i) => {
      if (sections[i] === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", highlight, {passive:true});
  highlight();

  const filters = $$(".filters button");
  const projects = $$("article[data-os]");
  filters.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.platform;
    filters.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    projects.forEach(p => p.hidden = filter !== "all" && p.dataset.os !== filter);
  }));

  const status = $("#feedback");
  let timer;
  $("#copy").addEventListener("click", async () => {
    const address = $(".mail a").textContent;
    let copied = false;
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      const field = document.createElement("textarea");
      field.value = address;
      field.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.append(field);
      field.select();
      try { copied = document.execCommand("copy"); } catch {}
      field.remove();
      $("#copy").focus();
    }
    status.textContent = copied ? "邮箱已复制" : "请手动复制邮箱地址";
    clearTimeout(timer);
    timer = setTimeout(() => status.textContent = "", 2200);
  });
})();
