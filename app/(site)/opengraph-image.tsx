import { renderShareImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Caminando.lat: encuentra tu beca en dos clics";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return renderShareImage({
    title: "Encuentra tu beca en dos clics",
    dek: "Becas internacionales para latinoamericanos",
    stops: [{ value: "Elige tu país" }, { value: "Elige tu nivel" }, { value: "Mira tus becas" }],
  });
}
