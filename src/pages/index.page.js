import { e, eCss, eText } from "../lib/embel-v0.1.2/embel.esm.js";
import Layout from "../components/layout.component.js";
import { Horizontal, Vertical } from "../components/orientations.component.js";
import SessionData from "../stores/sessiondata.store.js";
import { BASE_URL } from "../config.js";
import EmojiButton from "../components/emojiButton.component.js";

function WelcomePartial() {
  return Vertical(() => {
    e.H1("Welcome");
    e.P(() => {
      e.I("Supercharged list for recording sins and seeking forgiveness");
      e.Br();
      eText("💾Record - 😔Repent - 🌈Improve");
    });
  });
}

function PasswordPartial() {
  const input_s = eCss({
    textAlign: "start",
  });

  /** @type {HTMLInputElement} */ let input_r = null;

  const click = () => {
    if (input_r == null || input_r.value == "") {
      alert("Empty password, enter something first");
      return;
    }
    let sessionStorage = new SessionData();
    sessionStorage.setPassword(input_r.value);
    window.location.href = BASE_URL + "/sin/overview.html";
  };

  return Horizontal(() => {
    input_r = e.Input(input_s, {
      type: "password",
      placeholder: "Enter a password",
    });
    EmojiButton({ click }, "✔️");
  });
}

function UsefullLinksPartial() {
  return Vertical(() => {
    e.H2("Usefull links");
    e.Ul(() => {
      e.Li(e.A({ href: BASE_URL + "/docs" }, "⭐Features & documentation"));
      e.Li(
        e.A(
          { href: "https://www.jesuits.org/spirituality/the-ignatian-examen/" },
          "Daily Examine",
        ),
      );
    });
  });
}

function Page() {
  const container_s = eCss({
    gap: "2rem",
  });

  Layout(() => {
    WelcomePartial();
    PasswordPartial();
    UsefullLinksPartial();
  }, container_s);
}

Page();
