import { e, eCss } from "../lib/embel-v0.1.2/embel.esm.js";
import { Vertical } from "./orientations.component.js";

export default function Layout(body, ...attr) {
  const container_s = eCss({
    margin: "2rem auto",
    width: "500px",
    maxWidth: "calc(100% - 2rem)",
  });

  return e.Main(container_s, () => {
    Vertical(...attr, body);
  });
}
