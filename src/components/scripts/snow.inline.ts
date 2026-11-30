// @ts-nocheck
// Падающий снег на CSS-анимациях: скрипт только создаёт снежинки один раз,
// а двигает их сам браузер на видеокарте (transform), поэтому лишней нагрузки
// на основной поток нет и снег не лагает даже когда страница занята (граф и т.п.).
// Включается и выключается кнопкой со снежинкой; выбор хранится в localStorage (ключ rs-snow).
// Если у посетителя в системе включено "уменьшить движение", снег по умолчанию выключен.
;(function () {
  var KEY = "rs-snow"
  var MIN_FLAKES = 14 // на маленьком экране (телефон)
  var MAX_FLAKES = 60 // потолок на больших экранах: чтобы снег не мешал чтению
  var AREA_PER_FLAKE = 26000 // одна снежинка на столько пикселей площади окна

  var layer = null
  var built = 0 // сколько снежинок сейчас создано
  var builtH = 0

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
    if (!layer) return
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
    layer.style.setProperty("--rs-flake-color", dark ? "#ffffff" : "#8aa3bb")
  }

  function targetCount() {
    var n = Math.round((window.innerWidth * window.innerHeight) / AREA_PER_FLAKE)
    return Math.max(MIN_FLAKES, Math.min(MAX_FLAKES, n))
  }

  function rnd(a, b) {
    return a + Math.random() * (b - a)
  }

  function build() {
    if (!layer) return
    var n = targetCount()
    layer.textContent = ""
    layer.style.setProperty("--rs-h", window.innerHeight + 20 + "px")
    for (var i = 0; i < n; i++) {
      var size = rnd(2.2, 5.2)
      // крупные снежинки (они "ближе") падают чуть быстрее
      var fall = rnd(11, 19) - (size - 2.2) * 1.4
      var sway = rnd(3.5, 7)
      var el = document.createElement("i")
      el.className = "rs-flake"
      el.style.setProperty("--x", rnd(0, 100).toFixed(1) + "%")
      el.style.setProperty("--s", size.toFixed(1) + "px")
      el.style.setProperty("--o", rnd(0.35, 0.75).toFixed(2))
      el.style.setProperty("--d", fall.toFixed(1) + "s")
      el.style.setProperty("--delay", (-rnd(0, fall)).toFixed(1) + "s")
      el.style.setProperty("--w", rnd(6, 22).toFixed(0) + "px")
      el.style.setProperty("--sd", sway.toFixed(1) + "s")
      el.style.setProperty("--sdelay", (-rnd(0, sway)).toFixed(1) + "s")
      layer.appendChild(el)
    }
    built = n
    builtH = window.innerHeight
  }

  function show(on) {
    var b = document.querySelector(".rs-snow")
    if (b) b.setAttribute("aria-pressed", String(on))
    if (!layer) return
    if (on) {
      if (!built) build()
      pickColor()
      layer.style.display = "block"
    } else {
      layer.style.display = "none"
    }
  }

  function init() {
    layer = document.querySelector(".rs-snow-layer")
    built = 0
    if (!layer) return
    show(isOn())
  }

  if (!window.__snowBound) {
    window.__snowBound = true

    document.addEventListener("click", function (e) {
      var t = e.target
      if (!t || !t.closest || !t.closest(".rs-snow")) return
      var on = !isOn()
      remember(on)
      show(on)
    })

    // При смене размера окна пересоздаём снежинки только если нужное число или высота изменились.
    var timer
    window.addEventListener("resize", function () {
      clearTimeout(timer)
      timer = setTimeout(function () {
        if (!layer || layer.style.display === "none") return
        if (targetCount() !== built || Math.abs(window.innerHeight - builtH) > 120) build()
      }, 250)
    })

    // Схема или тема поменялись: подбираем цвет снежинок заново.
    try {
      new MutationObserver(pickColor).observe(document.documentElement, {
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
      built: function () {
        return built
      },
    }
  }
})()
