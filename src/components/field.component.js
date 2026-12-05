import { e, eFragment, eCss } from "../lib/embel-v0.1.2/embel.esm.js";

let field_unique_id = 0;

export default function Field(label, body, ...attr) {
  const label_s = eCss({
    textAlign: "start",
  });

  const field_id = "field-id-" + field_unique_id++;

  return eFragment(...attr, () => {
    e.Label(label_s, { for: field_id }, label);
    body(field_id);
  });
}
