import { IOVE_MARK_PATH, IOVE_MARK_VIEWBOX } from "../assets/iove-mark-path";

/**
 * IOVE geometric mark — official triangle + heart cutout (SVG).
 * Black/gray in raster exports is not part of the logo; only this shape.
 */

type Props = {
  className?: string;
  sizeClass?: string;
  fillClass?: string;
};

export default function BrandMark({
  className = "",
  sizeClass = "w-[min(42vw,22rem)] sm:w-[min(38vw,26rem)]",
  fillClass = "fill-bone-50",
}: Props) {
  return (
    <svg
      className={[sizeClass, "h-auto shrink-0", className].join(" ")}
      viewBox={IOVE_MARK_VIEWBOX}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="IOVE"
    >
      <path className={fillClass} d={IOVE_MARK_PATH} />
    </svg>
  );
}
