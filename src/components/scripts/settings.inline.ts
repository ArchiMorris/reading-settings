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

  // Сетка сайта построена на именованных областях (grid-template-areas).
  // Чтобы скрытая панель освободила место, из раскладки убирается её колонка:
  // и из списка ширин, и из строк областей. Ширина средней колонки при этом
  // фиксируется, а вся сетка центрируется. Если раскладка не такая, как ожидается,
  // сетка не трогается, и панель только прячется (запасной вариант в CSS).
  function applyGrid() {
    var body = document.getElementById("quartz-body")
    var root = document.documentElement
    root.removeAttribute("data-rs-collapsed")
    if (!body) return
    body.style.removeProperty("grid-template-columns")
    body.style.removeProperty("grid-template-areas")
    body.style.removeProperty("justify-content")

    var hideL = state.left === "off"
    var hideR = state.right === "off"
    if ((!hideL && !hideR) || window.innerWidth < DESKTOP_MIN) return

    var cs = getComputedStyle(body)
    var cols = cs.gridTemplateColumns.split(" ").filter(Boolean)
    var areas = cs.gridTemplateAreas
    if (!areas || areas === "none") return
    var rowStrings = areas.match(/"[^"]*"/g)
    if (!rowStrings) return
    var rows = rowStrings.map(function (r) {
      return r.slice(1, -1).trim().split(/\s+/)
    })
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].length !== cols.length) return
    }

    function columnIs(idx, name) {
      return rows.every(function (r) {
        return r[idx] === name || r[idx] === "."
      })
    }

    var keep = cols.map(function () {
      return true
    })
    var collapsed = []
    if (hideL && columnIs(0, "grid-sidebar-left")) {
      keep[0] = false
      collapsed.push("left")
    }
    if (hideR && cols.length === 3 && columnIs(2, "grid-sidebar-right")) {
      keep[2] = false
      collapsed.push("right")
    }
    if (!collapsed.length) return

    var newCols = cols.filter(function (_, i) {
      return keep[i]
    })
    var newRows = rows.map(function (r) {
      return (
        '"' +
        r
          .filter(function (_, i) {
            return keep[i]
          })
          .join(" ") +
        '"'
      )
    })
    body.style.gridTemplateColumns = newCols.join(" ")
    body.style.gridTemplateAreas = newRows.join(" ")
    body.style.justifyContent = "center"
    root.setAttribute("data-rs-collapsed", collapsed.join(" "))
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

  // Граф Quartz читает цвета при отрисовке и перерисовывается на событие
  // "themechange" (его шлёт переключатель темы). Шлём его и мы, когда цвета
  // меняет схема или контраст, иначе мини-граф остаётся в старых цветах.
  function notifyGraph() {
    try {
      document.dispatchEvent(
        new CustomEvent("themechange", {
          detail: { theme: document.documentElement.getAttribute("saved-theme") || "dark" },
        }),
      )
    } catch (e) {}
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
        var key = opt.getAttribute("data-rs-set")
        state[key] = opt.getAttribute("data-rs-value")
        save(state)
        apply()
        if (key === "scheme" || key === "contrast") notifyGraph()
        return
      }

      if (target.closest("[data-rs-reset]")) {
        state = {}
        try {
          localStorage.removeItem(KEY)
        } catch (err) {}
        apply()
        notifyGraph()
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
  function delayedGraphRefresh() {
    var el = document.documentElement
    if ((state.scheme && state.scheme !== "default") || state.contrast === "high") {
      setTimeout(notifyGraph, 700)
      // даём графу время перерисоваться и только потом плавно показываем
      setTimeout(function () {
        el.removeAttribute("data-rs-gwait")
      }, 1100)
    } else {
      el.removeAttribute("data-rs-gwait")
    }
  }

  document.addEventListener("nav", function () {
    state = load()
    apply()
    delayedGraphRefresh()
  })

  apply()
  delayedGraphRefresh()
})()
