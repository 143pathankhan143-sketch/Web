import {
  createElement,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useTilt } from "../../lib/useTilt";

type Props = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  /** Element type: "li" inside lists, "div" elsewhere. */
  as?: ElementType;
  max?: number;
};

/**
 * Card with 3D perspective tilt + pointer sheen.
 * Each instance owns its own tilt state (a shared hook ref would only
 * tilt the last card in a list).
 */
export default function TiltCard({
  children,
  className = "",
  as: Tag = "div",
  max,
  ...rest
}: Props) {
  const { ref, onPointerMove, onPointerLeave } = useTilt<HTMLElement>(max);

  return createElement(
    Tag,
    {
      ...rest,
      ref,
      onPointerMove,
      onPointerLeave,
      className: `tilt-card ${className}`,
    },
    children,
  );
}
