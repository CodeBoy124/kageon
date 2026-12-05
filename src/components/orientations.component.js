import { e, eCss } from "../lib/embel-v0.1.2/embel.esm.js";

function ContentLayout(...attr) {
  const container_s = eCss({
    display: "flex",
    width: "100%",
    height: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "5px",
  });
  return e.Div(container_s, ...attr);
}

export function Vertical(...attr) {
  const container_s = eCss({
    flexDirection: "column",
  });
  return ContentLayout(container_s, ...attr);
}

export function Horizontal(...attr) {
  return ContentLayout(...attr);
}
