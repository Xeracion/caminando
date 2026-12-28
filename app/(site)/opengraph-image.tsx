import { renderShareImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Caminando.lat: deja de buscar en un mar de becas";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return renderShareImage({
    title: "Deja de buscar en un mar de becas",
    dek: "Te doy las que son específicamente para ti",
    stops: [{ value: "Tu país" }, { value: "Lo que quieres estudiar" }, { value: "Tus 3 a 5 becas" }],
  });
}
