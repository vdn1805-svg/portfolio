import { iconImage } from "@/lib/iconImage";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The icon on an iPhone home screen, which rounds the corners itself. */
export default function AppleIcon() {
  return iconImage(size.width, false);
}
