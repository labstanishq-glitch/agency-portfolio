import {
  renderShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from "@/lib/shareImage";

export const alt = shareImageAlt;
export const size = shareImageSize;
export const contentType = shareImageContentType;

export default function OpenGraphImage() {
  return renderShareImage();
}
