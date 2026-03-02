import { forwardRef, HTMLAttributes } from "react";
import { LucideProps } from "lucide-react";

export type LucideVisualProps = Pick<
  LucideProps,
  "size" | "color" | "strokeWidth" | "absoluteStrokeWidth"
>;

interface MaterialWrapperProps
  extends HTMLAttributes<HTMLSpanElement>, LucideVisualProps {
  iconName: string;
}

const MaterialIconWrapper = forwardRef<HTMLSpanElement, MaterialWrapperProps>(
  (
    {
      iconName,
      size = 24,
      color,
      style,
      className,
      strokeWidth,
      absoluteStrokeWidth,
      ...props
    },
    ref,
  ) => {
    return (
      <span
        ref={ref}
        className={`material-symbols-outlined ${className || ""}`}
        style={{
          fontSize: size,
          color: color,
          display: "inline-block",
          lineHeight: 1,
          userSelect: "none",
          ...style,
        }}
        {...props}
      >
        {iconName}
      </span>
    );
  },
);

MaterialIconWrapper.displayName = "MaterialIconWrapper";
export default MaterialIconWrapper;
