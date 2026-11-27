// @ts-nocheck
// Выполняется из <head> до отрисовки страницы: применяет сохранённые
// настройки чтения, чтобы страница не мигала исходным видом.
;(function () {
  try {
    var raw = localStorage.getItem("rs-settings")
    if (!raw) return
    var s = JSON.parse(raw)
    var el = document.documentElement
    var keys = ["scheme", "font", "size", "lh", "width", "contrast", "left", "right"]
    for (var i = 0; i < keys.length; i++) {
      var v = s[keys[i]]
      if (v && v !== "default") el.setAttribute("data-rs-" + keys[i], v)
    }
  } catch (e) {}
})()
