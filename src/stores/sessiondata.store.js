export default class SessionData {
  static #storageKey = "kageon_session";

  constructor() {
    this.password = null;
    this.#load();
  }

  #load() {
    let rawJson = sessionStorage.getItem(SessionData.#storageKey);
    if (rawJson) {
      rawJson = JSON.parse(rawJson);
    }
    this.password = rawJson?.password;
  }

  #save() {
    sessionStorage.setItem(
      SessionData.#storageKey,
      JSON.stringify({
        password: this.password,
      }),
    );
  }

  setPassword(newPassword) {
    this.password = newPassword;
    this.#save();
  }
}
