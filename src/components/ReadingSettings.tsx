import type { QuartzComponent, QuartzComponentConstructor } from "@quartz-community/types";
import style from "./styles/reading-settings.scss";
// @ts-expect-error - inline script import handled by Quartz bundler
import afterScript from "./scripts/settings.inline.ts";
// @ts-expect-error - inline script import handled by Quartz bundler
import beforeScript from "./scripts/before.inline.ts";
// @ts-expect-error - inline script import handled by Quartz bundler
import snowScript from "./scripts/snow.inline.ts";

type Choice = readonly [value: string, label: string];

interface Group {
  key: string;
  legend: string;
  choices: readonly Choice[];
}

// "default" означает исходный вид сайта; скрипт не ставит атрибут для этого значения.
const GROUPS: readonly Group[] = [
  {
    key: "scheme",
    legend: "Цветовая схема",
    choices: [
      ["default", "Как на сайте"],
      ["sepia", "Сепия"],
      ["paper", "Бумага"],
      ["terminal", "Терминал"],
    ],
  },
  {
    key: "font",
    legend: "Шрифт",
    choices: [
      ["default", "Как на сайте"],
      ["serif", "С засечками"],
      ["sans", "Без засечек"],
      ["mono", "Моно"],
    ],
  },
  {
    key: "size",
    legend: "Размер текста",
    choices: [
      ["s", "Мелкий"],
      ["default", "Обычный"],
      ["l", "Крупный"],
      ["xl", "Очень крупный"],
      ["xxl", "Огромный"],
    ],
  },
  {
    key: "lh",
    legend: "Межстрочный интервал",
    choices: [
      ["tight", "Плотный"],
      ["default", "Обычный"],
      ["loose", "Свободный"],
      ["xloose", "Очень свободный"],
    ],
  },
  {
    key: "width",
    legend: "Ширина текста",
    choices: [
      ["narrow", "Узкая"],
      ["default", "Обычная"],
      ["wide", "Широкая"],
      ["full", "На всю ширину"],
    ],
  },
  {
    key: "contrast",
    legend: "Контраст",
    choices: [
      ["default", "Обычный"],
      ["high", "Повышенный"],
    ],
  },
  {
    key: "left",
    legend: "Левая панель (на широких экранах)",
    choices: [
      ["default", "Показать"],
      ["off", "Скрыть"],
    ],
  },
  {
    key: "right",
    legend: "Правая панель (на широких экранах)",
    choices: [
      ["default", "Показать"],
      ["off", "Скрыть"],
    ],
  },
];

export interface ReadingSettingsOptions {
  // Зарезервировано под будущие параметры.
  reserved?: never;
}

export default ((_opts?: ReadingSettingsOptions) => {
  const Component: QuartzComponent = () => {
    return (
      <div class="rs-root" data-open="false">
        <canvas class="rs-snow-canvas" aria-hidden="true"></canvas>
        <button
          type="button"
          class="rs-snow"
          aria-pressed="true"
          aria-label="Снежинки"
          title="Снежинки: включить или выключить"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M12 12V2.5M12 6l-2.2-2.2M12 6l2.2-2.2"
                transform={`rotate(${deg} 12 12)`}
              />
            ))}
          </svg>
        </button>
        <button
          type="button"
          class="rs-toggle"
          aria-label="Настройки чтения"
          aria-expanded="false"
          aria-controls="rs-panel"
          title="Настройки чтения"
        >
          Аа
        </button>

        <div class="rs-panel" id="rs-panel" role="dialog" aria-label="Настройки чтения">
          <p class="rs-title">Настройки чтения</p>

          {GROUPS.map((group) => (
            <fieldset class="rs-group" key={group.key}>
              <legend>{group.legend}</legend>
              <div class="rs-row">
                {group.choices.map(([value, label]) => (
                  <button
                    type="button"
                    class="rs-opt"
                    key={`${group.key}-${value}`}
                    data-rs-set={group.key}
                    data-rs-value={value}
                    aria-pressed={value === "default" ? "true" : "false"}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}

          <button type="button" class="rs-reset" data-rs-reset="true">
            Сбросить настройки
          </button>
        </div>
      </div>
    );
  };

  Component.css = style;
  Component.beforeDOMLoaded = beforeScript;
  Component.afterDOMLoaded = afterScript + ";\n" + snowScript;

  return Component;
}) satisfies QuartzComponentConstructor;
