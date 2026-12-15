/* ==========================================================================
   檐下中国 · 全站脚本
   目录：01 站点信息  02 页头与滚动  03 移动端导航  04 滚动显现
        05 音频波形  06 屋顶切换  07 斗拱高亮  08 榫卯试装
        09 图集滚动  10 表单校验
   全部为原生 JavaScript，无第三方依赖。
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- 01 站点信息 ---------- */
  function applySiteInfo() {
    var info = window.SITE_INFO || {};
    Array.prototype.forEach.call(document.querySelectorAll("[data-info]"), function (el) {
      var key = el.getAttribute("data-info");
      var value = info[key];
      if (!value) return;
      if (el.tagName === "A") {
        el.textContent = value;
        if (key === "email") el.setAttribute("href", "mailto:" + value);
      } else {
        el.textContent = value;
      }
    });
  }

  /* ---------- 02 页头与滚动 ---------- */
  function initScroll() {
    var header = document.querySelector(".site-header");
    var bar = document.getElementById("progressBar");
    var toTop = document.querySelector(".to-top");

    function update() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var height = document.documentElement.scrollHeight - window.innerHeight;

      if (header) header.classList.toggle("is-scrolled", y > 8);
      if (bar) bar.style.width = (height > 0 ? Math.min(y / height, 1) * 100 : 0) + "%";
      if (toTop) toTop.classList.toggle("is-on", y > 560);
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------- 03 移动端导航 ---------- */
  function initNav() {
    var toggle = document.querySelector(".nav__toggle");
    var menu = document.getElementById("site-menu");
    if (!toggle || !menu) return;

    function close() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    Array.prototype.forEach.call(menu.querySelectorAll("a"), function (link) {
      link.addEventListener("click", close);
    });

    document.addEventListener("click", function (event) {
      if (!menu.classList.contains("is-open")) return;
      if (!event.target.closest(".nav")) close();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  }

  /* ---------- 04 滚动显现 ---------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("is-in");
        observer.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    items.forEach(function (el, index) {
      // 同一组元素错开一点，避免整块同时出现
      el.style.transitionDelay = (index % 4) * 0.08 + "s";
      observer.observe(el);
    });
  }

  /* ---------- 05 音频波形 ---------- */
  function initAudio() {
    var audio = document.getElementById("bgm");
    var wave = document.getElementById("wave");
    if (!audio || !wave) return;

    audio.addEventListener("play", function () { wave.classList.add("is-playing"); });
    audio.addEventListener("pause", function () { wave.classList.remove("is-playing"); });
    audio.addEventListener("ended", function () { wave.classList.remove("is-playing"); });
  }

  /* ---------- 06 屋顶切换 ---------- */
  function initRoofTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function activate(tab) {
      tabs.forEach(function (item) {
        var selected = item === tab;
        item.setAttribute("aria-selected", selected ? "true" : "false");
        item.setAttribute("tabindex", selected ? "0" : "-1");
        var panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { activate(tab); });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (!next) return;
        event.preventDefault();
        next.focus();
        activate(next);
      });
    });
  }

  /* ---------- 07 斗拱高亮 ---------- */
  function initDougong() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll("#dgParts button[data-part]"));
    var groups = Array.prototype.slice.call(document.querySelectorAll(".dg-part[data-part]"));
    if (!buttons.length || !groups.length) return;

    function activate(part) {
      buttons.forEach(function (btn) {
        var on = btn.getAttribute("data-part") === part;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      groups.forEach(function (group) {
        group.classList.toggle("is-active", group.getAttribute("data-part") === part);
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () { activate(btn.getAttribute("data-part")); });
    });

    groups.forEach(function (group) {
      group.addEventListener("click", function () { activate(group.getAttribute("data-part")); });
      group.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate(group.getAttribute("data-part"));
        }
      });
    });

    activate("ludou");
  }

  /* ---------- 08 榫卯试装 ---------- */
  function initAssembly() {
    var stage = document.getElementById("assembly");
    var button = document.getElementById("assemblyBtn");
    if (!stage || !button) return;

    button.addEventListener("click", function () {
      var done = stage.classList.toggle("is-done");
      button.setAttribute("aria-pressed", done ? "true" : "false");
      button.textContent = done ? "拆 开" : "拼 合";
      var title = stage.querySelector(".assembly__body h3");
      if (title) title.textContent = done ? "榫头已经归位" : "榫头正在门外";
    });
  }

  /* ---------- 09 图集滚动 ---------- */
  function initStrip() {
    var strip = document.getElementById("strip");
    var prev = document.getElementById("stripPrev");
    var next = document.getElementById("stripNext");
    if (!strip || !prev || !next) return;

    function step() {
      var item = strip.querySelector(".strip__item");
      var gap = parseFloat(getComputedStyle(strip).columnGap) || 20;
      return item ? item.getBoundingClientRect().width + gap : 320;
    }

    prev.addEventListener("click", function () {
      strip.scrollBy({ left: -step(), behavior: "smooth" });
    });
    next.addEventListener("click", function () {
      strip.scrollBy({ left: step(), behavior: "smooth" });
    });
  }

  /* ---------- 10 表单校验 ---------- */
  function initForm() {
    var form = document.getElementById("messageForm");
    if (!form) return;

    var status = document.getElementById("formStatus");
    var nameInput = form.querySelector("#name");
    var emailInput = form.querySelector("#email");
    var messageInput = form.querySelector("#message");
    var agreeInput = form.querySelector("#agree");

    function show(text, isError) {
      status.textContent = text;
      status.classList.add("is-visible");
      status.classList.toggle("is-err", !!isError);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var message = messageInput.value.trim();
      var emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (name.length < 1) {
        show("请先填写称呼。", true);
        nameInput.focus();
        return;
      }
      if (!emailOK) {
        show("邮箱格式看起来不太对，请再检查一下。", true);
        emailInput.focus();
        return;
      }
      if (message.length < 10) {
        show("留言至少写十个字，麻烦多写一点。", true);
        messageInput.focus();
        return;
      }
      if (!agreeInput.checked) {
        show("请先勾选“同意将该留言用于课程展示”。", true);
        agreeInput.focus();
        return;
      }

      show(name + "，留言已记下。这里只是前端演示，没有数据被上传，谢谢你的建议。", false);
      form.reset();
    });

    form.addEventListener("reset", function () {
      window.setTimeout(function () {
        status.textContent = "";
        status.classList.remove("is-visible", "is-err");
      }, 0);
    });
  }

  /* ---------- 启动 ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    applySiteInfo();
    initScroll();
    initNav();
    initReveal();
    initAudio();
    initRoofTabs();
    initDougong();
    initAssembly();
    initStrip();
    initForm();
  });
})();
