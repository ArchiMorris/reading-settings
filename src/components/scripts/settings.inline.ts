// @ts-nocheck
// Логика панели "Настройки чтения".
// Каждая настройка это атрибут data-rs-<имя> на <html>. Стили лежат в CSS.
// Сохранение: localStorage (ключ rs-settings). Сброс: очистка ключа.
;(function () {
  var KEY = "rs-settings"
  var KEYS = ["scheme", "font", "size", "lh", "width", "contrast", "left", "right"]
  var DESKTOP_MIN = 801 // граница мобильной раскладки Quartz: 800px

  function load() {
    try {
      var raw = localStorage.getItem(KEY)
      return raw ? JSON.parse(raw) : {}
    } catch (e) {
      return {}
    }
  }

  function save(s) {
    try {
      localStorage.setItem(KEY, JSON.stringify(s))
    } catch (e) {}
  }

  var state = load()

  // Колонки сетки расставляются по порядку (без именованных областей): когда
  // скрытая панель убрана из потока, остальные сдвигаются в её колонку.
  // Поэтому скрытые колонки убираются из списка, а ширина средней колонки
  // фиксируется (как была), и вся сетка центрируется в окне.
  function applyGrid() {
    var body = document.getElementById("quartz-body")
    if (!body) return
    body.style.removeProperty("grid-template-columns")
    body.style.removeProperty("justify-content")
    var hideL = state.left === "off"
    var hideR = state.right === "off"
    if ((!hideL && !hideR) || window.innerWidth < DESKTOP_MIN) return

    var cols = getComputedStyle(body).gridTemplateColumns.split(" ").filter(Boolean)
    var next
    if (cols.length === 3) {
      next = []
      if (!hideL) next.push(cols[0])
      next.push(cols[1])
      if (!hideR) next.push(cols[2])
    } else if (cols.length === 2 && hideL) {
      next = [cols[1]]
    } else {
      return
    }
    body.style.gridTemplateColumns = next.join(" ")
    body.style.justifyContent = "center"
  }

  function sync() {
    var buttons = document.querySelectorAll("[data-rs-set]")
    Array.prototype.forEach.call(buttons, function (b) {
      var k = b.getAttribute("data-rs-set")
      var v = b.getAttribute("data-rs-value")
      b.setAttribute("aria-pressed", String((state[k] || "default") === v))
    })
  }

  function apply() {
    var el = document.documentElement
    KEYS.forEach(function (k) {
      var v = state[k]
      if (v && v !== "default") el.setAttribute("data-rs-" + k, v)
      else el.removeAttribute("data-rs-" + k)
    })
    applyGrid()
    sync()
  }

  function setOpen(open) {
    var root = document.querySelector(".rs-root")
    if (!root) return
    root.setAttribute("data-open", open ? "true" : "false")
    var toggle = root.querySelector(".rs-toggle")
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false")
  }

  if (!window.__rsBound) {
    window.__rsBound = true

    document.addEventListener("click", function (e) {
      var target = e.target
      if (!target || !target.closest) return

      var opt = target.closest("[data-rs-set]")
      if (opt) {
        state[opt.getAttribute("data-rs-set")] = opt.getAttribute("data-rs-value")
        save(state)
        apply()
        return
      }

      if (target.closest("[data-rs-reset]")) {
        state = {}
        try {
          localStorage.removeItem(KEY)
        } catch (err) {}
        apply()
        return
      }

      var root = document.querySelector(".rs-root")
      if (!root) return
      if (target.closest(".rs-toggle")) {
        setOpen(root.getAttribute("data-open") !== "true")
      } else if (!target.closest(".rs-root")) {
        setOpen(false)
      }
    })

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false)
    })

    var timer
    window.addEventListener("resize", function () {
      clearTimeout(timer)
      timer = setTimeout(applyGrid, 120)
    })
  }

  // После перехода между страницами (режим SPA) разметка панели создаётся заново.
  document.addEventListener("nav", function () {
    state = load()
    apply()
  })

  apply()
})()
