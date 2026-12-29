import { QUESTION_IMAGE_LIMIT, QUESTION_IMAGE_TYPES } from "./question-assistant";

export const MAX_ORIGINAL_IMAGE_BYTES = 15_000_000;

/** Shrinks a photo when needed and encodes it for the AI. */
export async function prepareImage(file: File) {
  let blob: Blob = file;
  let mimeType = QUESTION_IMAGE_TYPES.find((type) => type === file.type)!;
  if (file.size > QUESTION_IMAGE_LIMIT) {
    const image = await createImageBitmap(file);
    try {
      const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const painter = canvas.getContext("2d");
      if (!painter) throw new Error("This browser could not resize the image.");
      painter.fillStyle = "white";
      painter.fillRect(0, 0, canvas.width, canvas.height);
      painter.drawImage(image, 0, 0, canvas.width, canvas.height);
      const resized = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.8),
      );
      if (!resized || resized.type !== "image/jpeg" || resized.size > QUESTION_IMAGE_LIMIT) {
        throw new Error("Crop the photo to just the question and try again.");
      }
      blob = resized;
      mimeType = "image/jpeg";
    } finally {
      image.close();
    }
  }
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  }
  return { mimeType, dataBase64: btoa(binary) };
}
