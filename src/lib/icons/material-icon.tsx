import { forwardRef, HTMLAttributes } from "react";
import MaterialIconWrapper, { LucideVisualProps } from "./material-symbol";

export const Receipt = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement> & LucideVisualProps
>((props, ref) => (
  <MaterialIconWrapper {...props} ref={ref} iconName="receipt" />
));

export const Team_Dashboard = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement> & LucideVisualProps
>((props, ref) => (
  <MaterialIconWrapper {...props} ref={ref} iconName="team_dashboard" />
));

export const Volunteer_Activism = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement> & LucideVisualProps
>((props, ref) => (
  <MaterialIconWrapper {...props} ref={ref} iconName="volunteer_activism" />
));

export const Diversity = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement> & LucideVisualProps
>((props, ref) => (
  <MaterialIconWrapper {...props} ref={ref} iconName="diversity_3" />
));

export const Groups = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement> & LucideVisualProps
>((props, ref) => (
  <MaterialIconWrapper {...props} ref={ref} iconName="groups" />
));
