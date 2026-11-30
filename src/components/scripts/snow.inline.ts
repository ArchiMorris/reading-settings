// @ts-nocheck
// Падающий снег: лёгкая анимация на canvas поверх страницы.
// Включается и выключается кнопкой со снежинкой, выбор запоминается в localStorage (ключ rs-snow).
// Если у посетителя в системе включено "уменьшить движение", снег по умолчанию выключен.
;(function () {
  var KEY = "rs-snow"
  var MIN_FLAKES = 22 // меньше этого не бывает даже на маленьком экране
  var MAX_FLAKES = 70 // потолок на больших экранах: чтобы снег не мешал чтению
  var AREA_PER_FLAKE = 26000 // одна снежинка на столько пикселей площади окна
  var TWO_PI = Math.PI * 2

  var canvas = null
  var ctx = null
  var raf = 0
  var flakes = []
  var w = 0
  var h = 0
  var last = 0
  var color = "#ffffff"
  var running = false

  function reducedMotion() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    } catch (e) {
      return false
    }
  }

  function stored() {
    try {
      return localStorage.getItem(KEY)
    } catch (e) {
      return null
    }
  }

  function isOn() {
    var v = stored()
    if (v === "on") return true
    if (v === "off") return false
    return !reducedMotion()
  }

  function remember(on) {
    try {
      localStorage.setItem(KEY, on ? "on" : "off")
    } catch (e) {}
  }

  // На тёмном фоне снег белый, на светлом (сепия, бумага) серо-голубой, иначе его не видно.
  function pickColor() {
    var dark = true
    try {
      var raw = getComputedStyle(document.documentElement).getPropertyValue("--light").trim()
      var m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(raw)
      if (m) {
        var hex = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1]
        var r = parseInt(hex.slice(0, 2), 16)
        var g = parseInt(hex.slice(2, 4), 16)
        var b = parseInt(hex.slice(4, 6), 16)
        dark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 140
      }
    } catch (e) {}
    color = dark ? "#ffffff" : "#8aa3bb"
  }

  function targetCount() {
    var n = Math.round((w * h) / AREA_PER_FLAKE)
    return Math.max(MIN_FLAKES, Math.min(MAX_FLAKES, n))
  }

  function make(initial) {
    return {
      x: Math.random() * w,
      y: initial ? Math.random() * h : -8,
      r: 1.1 + Math.random() * 1.7, // радиус 1.1-2.8 px
      v: 0.35 + Math.random() * 0.8, // скорость падения
      a: 0.35 + Math.random() * 0.4, // прозрачность
      p: Math.random() * TWO_PI, // фаза покачивания
      s: 0.4 + Math.random() * 0.8, // частота покачивания
    }
  }

  function resize() {
    if (!canvas || !ctx) return
    var dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = window.innerWidth
    h = window.innerHeight
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    var n = targetCount()
    while (flakes.length < n) flakes.push(make(true))
    if (flakes.length > n) flakes.length = n
  }

  function frame(t) {
    if (!running) return
    var dt = Math.min(48, t - last) / 16.67
    last = t
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = color
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i]
      f.y += f.v * dt
      f.x += Math.sin(f.p + f.y * 0.012 * f.s) * 0.35 * dt
      if (f.y > h + 6 || f.x < -10 || f.x > w + 10) {
        flakes[i] = f = make(false)
      }
      ctx.globalAlpha = f.a
      ctx.beginPath()
      ctx.arc(f.x, f.y, f.r, 0, TWO_PI)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    raf = requestAnimationFrame(frame)
  }

  function start() {
    if (running || !canvas) return
    running = true
    canvas.style.display = "block"
    pickColor()
    resize()
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }

  function stop() {
    running = false
    cancelAnimationFrame(raf)
    if (ctx && w) ctx.clearRect(0, 0, w, h)
    if (canvas) canvas.style.display = "none"
  }

  function syncButton(on) {
    var b = document.querySelector(".rs-snow")
    if (b) b.setAttribute("aria-pressed", String(on))
  }

  function init() {
    stop()
    flakes = []
    canvas = document.querySelector(".rs-snow-canvas")
    ctx = canvas ? canvas.getContext("2d") : null
    if (!canvas || !ctx) return
    var on = isOn()
    syncButton(on)
    if (on) start()
    else canvas.style.display = "none"
  }

  if (!window.__snowBound) {
    window.__snowBound = true

    document.addEventListener("click", function (e) {
      var t = e.target
      if (!t || !t.closest || !t.closest(".rs-snow")) return
      var on = !isOn()
      remember(on)
      syncButton(on)
      if (on) start()
      else stop()
    })

    var timer
    window.addEventListener("resize", function () {
      clearTimeout(timer)
      timer = setTimeout(function () {
        if (running) resize()
      }, 150)
    })

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) last = performance.now()
    })

    // Схема или тема поменялись: подбираем цвет снежинок заново.
    try {
      new MutationObserver(function () {
        if (running) pickColor()
      }).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-rs-scheme", "data-rs-contrast", "saved-theme"],
      })
    } catch (e) {}
  }

  document.addEventListener("nav", init)
  init()

  // Для проверки логики вне браузера (на сайте переменной нет, строка ничего не делает).
  if (typeof globalThis.__SNOW_TEST__ !== "undefined") {
    globalThis.__SNOW_TEST__ = {
      isOn: isOn,
      targetCount: targetCount,
      stop: stop,
      getFlakes: function () {
        return flakes.length
      },
    }
  }
})()
