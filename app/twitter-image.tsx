import { renderShareCard, SHARE_CARD_SIZE } from "@/lib/share-card";

export const size = SHARE_CARD_SIZE;
export const contentType = "image/png";

export default function TwitterImage() {
  return renderShareCard(
    "Python models checked against what was actually measured, mostly for weather, wind and energy.",
  );
}
