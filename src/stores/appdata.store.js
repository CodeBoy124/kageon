import { encrypt, decrypt } from "../algorithms/encryption.js";
import SessionData from "./sessiondata.store.js";

/**
 * @typedef {Object} Sin
 * @property {string} uuid
 * @property {number} weight
 * @property {string} title
 * @property {string} description
 */

/**
 * @typedef {Object} AppDataStructure
 * @property {{[commandment: string]: string}} commandments
 * @property {{[commandment: string]: Sin[]}} sins
 * @property {number} lastConfession
 */

export default class AppData {
  static #storageKey = "kageon_data";

  /**
   * @param {SessionData} password
   */
  constructor(password) {
    /** @type {SessionData} */
    this.password = password;
    /** @type {AppDataStructure} */
    this.data = {};
  }

  async load() {
    const rawText = localStorage.getItem(AppData.#storageKey);
    let appJson = {};
    if (rawText) {
      appJson = JSON.parse(await decrypt(rawText, this.password));
    }

    /** @type {AppDataStructure} */
    this.data = {
      commandments: {
        c1:
          appJson.commandments?.c1 ??
          "1) I am the Lord thy God: You shall have no other gods but me.",
        c2:
          appJson.commandments?.c2 ??
          "2) You shall not take the name of the Lord your God in vain.",
        c3:
          appJson.commandments?.c3 ??
          "3) Remember to keep holy the Lord's Day.",
        c4: appJson.commandments?.c4 ?? "4) Honor your father and mother.",
        c5: appJson.commandments?.c5 ?? "5) You shall not kill.",
        c6: appJson.commandments?.c6 ?? "6) You shall not commit adultery.",
        c7: appJson.commandments?.c7 ?? "7) You shall not steal.",
        c8:
          appJson.commandments?.c8 ??
          "8) You shall not bear false witness against your neighbor.",
        c9:
          appJson.commandments?.c9 ??
          "9) You shall not covet your neighbor's wife.",
        c10:
          appJson.commandments?.c10 ??
          "10) You shall not covet your neighbor's goods.",
      },
      sins: {
        c1: appJson.sins?.c1 ?? [],
        c2: appJson.sins?.c2 ?? [],
        c3: appJson.sins?.c3 ?? [],
        c4: appJson.sins?.c4 ?? [],
        c5: appJson.sins?.c5 ?? [
          { uuid: "1", weight: 1, title: "Hello", description: "" },
        ],
        c6: appJson.sins?.c6 ?? [],
        c7: appJson.sins?.c7 ?? [
          { uuid: "2", weight: 0, title: "Hello", description: "" },
        ],
        c8: appJson.sins?.c8 ?? [],
        c9: appJson.sins?.c9 ?? [],
        c10: appJson.sins?.c10 ?? [],
      },
      lastConfession:
        appJson.lastConfession ??
        Math.floor(new Date().getTime() / 1000 / 60 / 60 / 24),
    };
  }

  async save() {
    localStorage.setItem(
      AppData.#storageKey,
      await encrypt(JSON.stringify(this.data), this.password),
    );
  }

  /**
   * Adds the sin to the commandment, or updates it when a sin with the same uuid already exists
   * @param {string} commandment
   * @param {Sin} sin
   */
  async saveSin(commandment, sin) {
    const sins = this.data.sins[commandment];
    const index = sins.findIndex((v) => v.uuid === sin.uuid);
    if (index === -1) {
      sins.push(sin);
    } else {
      sins[index] = sin;
    }
    await this.save();
  }

  async deleteSin(commandment, uuid) {
    this.data.sins[commandment] = this.data.sins[commandment].filter(
      (v) => v.uuid != uuid,
    );
    await this.save();
  }

  async resetSins() {
    for (let key in this.data.sins) {
      this.data.sins[key] = [];
    }
    this.data.lastConfession = Math.floor(
      new Date().getTime() / 1000 / 60 / 60 / 24,
    );
    await this.save();
  }
}
