import { renderShareImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Caminando.lat: deja de dar vueltas, te llevo a las becas que son para ti";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return renderShareImage({
    title: "Deja de dar vueltas",
    dek: "Te llevo a las becas que son para ti",
    stops: [{ value: "Tu país" }, { value: "Lo que quieres estudiar" }, { value: "Tus 3 a 5 becas" }],
  });
}
