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
    // Мини-граф перерисовывается после загрузки (см. settings.inline.ts).
    // Пока это не случилось, прячем его, чтобы не было видно "дёрганья".
    if ((s.scheme && s.scheme !== "default") || s.contrast === "high") {
      el.setAttribute("data-rs-gwait", "1")
      // Страховка: если что-то пошло не так, граф всё равно появится.
      setTimeout(function () {
        el.removeAttribute("data-rs-gwait")
      }, 2500)
    }
  } catch (e) {}
})()
