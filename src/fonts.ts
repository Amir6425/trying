import { continueRender, delayRender, staticFile } from "remotion";

// IranSansX Pro fonts supplied in the repository by the user.
// Your own fonts: drop the .ttf into public/fonts/ and change the family/file below — every style reads these two names.
export const FONT_TEXT = "IranSansXProText";
export const FONT_NUM = "IranSansXProHeadline";

const fonts: [string, string][] = [
  [FONT_TEXT, "fonts/IRANSansXFaNum-DemiBold.ttf"],
  [FONT_NUM, "fonts/IRANSansXFaNum-Bold.ttf"],
];

const handle = delayRender("Loading fonts");
Promise.all(
  fonts.map(([family, file]) => {
    const face = new FontFace(family, `url('${staticFile(file)}') format('truetype')`);
    return face.load().then((f) => document.fonts.add(f));
  }),
)
  .then(() => continueRender(handle))
  .catch((err) => console.error("Font load failed", err));
