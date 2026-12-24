import { createCn } from "cn/config";

// Without this, cn reads our font sizes as text colors and drops one of them.
export const cn = createCn({
  extend: {
    theme: {
      text: [
        "display-xl",
        "display-numeral",
        "display-md",
        "display-sm",
        "ui-lg",
        "ui",
        "ui-sm",
        "ui-code",
      ],
      radius: ["code", "table", "callout"],
    },
  },
});
