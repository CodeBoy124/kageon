import { e, eCss } from "../../lib/embel-v0.1.2/embel.esm.js";
import Layout from "../../components/layout.component.js";
import { Horizontal } from "../../components/orientations.component.js";
import AppData from "../../stores/appdata.store.js";
import SessionData from "../../stores/sessiondata.store.js";
import { BASE_URL } from "../../config.js";
import Field from "../../components/field.component.js";

/**
 * @param {AppData} appData
 * @param {string} commandment
 * @param {import("../../stores/appdata.store.js").Sin|null} existing
 */
function SinForm(appData, commandment, existing) {
  const heading_s = eCss({
    textAlign: "start",
  });
  const subtitle_s = eCss({
    textAlign: "start",
    opacity: "0.75",
  });

  const field_s = eCss({
    textAlign: "start",
  });

  const actions_s = eCss({
    gap: "0.5rem",
  });

  /** @type {HTMLInputElement} */
  let title_r = null;
  /** @type {HTMLTextAreaElement} */
  let description_r = null;
  /** @type {HTMLInputElement} */
  let weight_r = null;

  const saveSin = async () => {
    if (title_r.value == "") {
      alert("Cannot create untitled sin");
      return;
    }

    const sin = {
      uuid: existing ? existing.uuid : crypto.randomUUID(),
      title: title_r.value,
      description: description_r.value,
      weight: Number(weight_r.value) ?? 0,
    };
    await appData.saveSin(commandment, sin);

    window.location.href = BASE_URL + "/sin/overview.html";
  };

  return Layout(() => {
    // Title
    e.H1(heading_s, existing ? "Edit sin" : "New sin");
    e.I(subtitle_s, appData.data.commandments[commandment]);

    // Fields
    Field("Title", (id) => {
      title_r = e.Input(field_s, { id, value: existing?.title });
    });
    Field("Description", (id) => {
      description_r = e.Textarea(
        field_s,
        { id, rows: 4 },
        existing?.description,
      );
    });
    Field("Weight", (id) => {
      weight_r = e.Input(field_s, {
        id,
        type: "number",
        min: 0,
        value: existing?.weight ?? 0,
      });
    });

    // Actions
    Horizontal(actions_s, () => {
      e.A({ href: BASE_URL + "/sin/overview.html" }, () => e.Button("Cancel"));
      e.Button({ click: saveSin }, existing ? "Save changes" : "Add sin");
    });
  });
}

function ShowUserError(msg) {
  return Layout(() => {
    e.H1(heading_s, msg);
    e.A({ href: BASE_URL + "/sin/overview.html" }, "Back to overview");
  });
}

async function Page() {
  const params = new URLSearchParams(window.location.search);
  const commandment = params.get("c");
  const sinUuid = params.get("u");

  const appData = new AppData(new SessionData());
  await appData.load();

  const commandmentExists =
    commandment !== null && commandment in appData.data.commandments;
  if (!commandmentExists) {
    return ShowUserError("Unknown commandment");
  }

  /** @type {import("../../stores/appdata.store.js").Sin|null} */
  let existing = null;
  if (sinUuid !== null) {
    existing =
      appData.data.sins[commandment].find((s) => s.uuid === sinUuid) ?? null;
    if (existing === null) {
      return ShowUserError("Sin not found");
    }
  }

  return SinForm(appData, commandment, existing);
}

Page();
