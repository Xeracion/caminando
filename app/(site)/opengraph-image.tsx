import { renderShareImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Caminando.lat: encuentra las becas que van contigo";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return renderShareImage({
    title: "Encuentra las becas que van contigo",
    dek: "Becas internacionales para latinoamericanos",
    stops: [{ value: "Tu país" }, { value: "Lo que quieres estudiar" }, { value: "Tus 3 a 5 becas" }],
  });
}
