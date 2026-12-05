import { e, eCss, eText } from "../../lib/embel-v0.1.2/embel.esm.js";
import Layout from "../../components/layout.component.js";
import { Horizontal } from "../../components/orientations.component.js";
import EmojiButton from "../../components/emojiButton.component.js";
import AppData from "../../stores/appdata.store.js";
import SessionData from "../../stores/sessiondata.store.js";
import { BASE_URL } from "../../config.js";
import { timeSince } from "../../algorithms/time.js";

/**
 * @param {AppData} appData
 * @param {string} commandment
 * @param {import("../../stores/appdata.store.js").Sin} sin
 */
function SinPartial(appData, commandment, sin) {
  const textStart_s = eCss({
    textAlign: "start",
  });

  /** @type {HTMLLIElement} */
  let container_r = null;

  const deleteSin = async () => {
    await appData.deleteSin(commandment, sin.uuid);
    container_r.remove();
  };

  container_r = e.Li(() =>
    Horizontal(() => {
      EmojiButton({ click: deleteSin }, "🗑️");
      e.P(textStart_s, () => {
        e.A(
          {
            href: BASE_URL + `/sin/detail.html?u=${sin.uuid}&c=${commandment}`,
          },
          sin.title,
        );
        e.Span(() => {
          let txt = " ";
          for (let i = 0; i < sin.weight; i++) {
            txt += "⚠️";
          }
          eText(txt);
        });
      });
    }),
  );

  return container_r;
}

/**
 * @param {AppData} appData
 * @param {string} key
 * @returns
 */
function CommandmentPartial(appData, key) {
  const textStart_s = eCss({
    textAlign: "start",
  });

  const createSin = () => {
    window.location.href = BASE_URL + `/sin/detail.html?c=${key}`;
  };

  return e.Li(() => {
    Horizontal(() => {
      e.H3(textStart_s, appData.data.commandments[key]);
      EmojiButton({ click: createSin }, "➕");
    });

    e.Ul(() => {
      for (let sin of appData.data.sins[key]) {
        SinPartial(appData, key, sin);
      }
    });
  });
}

async function Page() {
  const commandmentList_s = eCss({
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  });
  const title_s = eCss({
    textAlign: "start",
  });
  const settingsLink_s = eCss({
    width: "fit-content",
  });

  const appData = new AppData(new SessionData());
  await appData.load();

  const resetSins = async () => {
    await appData.resetSins();
    window.location.reload();
  };

  Layout(() => {
    // Title
    Horizontal(() => {
      e.H1(title_s, "Sins");
      e.A(settingsLink_s, { href: BASE_URL + "/settings.html" }, () =>
        EmojiButton("⚙️"),
      );
    });

    // Commandment/sin list
    e.Ol(commandmentList_s, () =>
      Object.keys(appData.data.commandments).map((k) =>
        CommandmentPartial(appData, k),
      ),
    );

    // Reset button
    e.Button(
      { click: resetSins },
      `Reset ${timeSince(appData.data.lastConfession)} of sins`,
    );
  });
}

Page();
