import { renderShareImage, shareContentType, shareSize } from "@/lib/share-image";

export const alt = "Pam Guerrero, fundadora de Caminando.lat";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return renderShareImage({
    title: "Pam Guerrero",
    dek: "Doctora en Turismo, ganadora de cinco becas y fundadora de Caminando.lat",
    photo: "/images/pam-guerrero.jpg",
    photoPosition: "center top",
  });
}
