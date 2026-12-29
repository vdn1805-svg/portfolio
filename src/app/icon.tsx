import { iconImage } from "@/lib/iconImage";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

/** The icon in the browser tab. */
export default function Icon() {
  return iconImage(size.width, true);
}
