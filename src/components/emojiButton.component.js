import { e, eCss } from "../lib/embel-v0.1.2/embel.esm.js";

export default function EmojiButton(...attr) {
  const container_s = eCss({
    width: "2rem",
  });

  return e.Button(container_s, ...attr);
}
