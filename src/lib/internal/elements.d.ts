import type { HTMLAttributes, RefAttributes } from "react";

// 名前にハイフンが入る属性（min-date、ondate-selected など）は、書かなくても型の検査を通る
interface CustomElement extends HTMLAttributes<HTMLElement>, RefAttributes<HTMLElement> {}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "dads-calendar": CustomElement;
      "dads-carousel": CustomElement;
      "dads-carousel-step-nav": CustomElement;
      "dads-combobox-select": CustomElement & {
        name?: string;
        required?: boolean;
        disabled?: "";
        form?: string;
        onchange?: (event: Event) => void;
      };
      "dads-date-picker": CustomElement;
      "dads-file-upload": CustomElement;
      "dads-language-selector": CustomElement;
      "dads-mega-menu": CustomElement;
      "dads-menu-list-box": CustomElement;
      "dads-progress-indicator": CustomElement & {
        INTENT: "explicit" | "passive";
        value?: number;
        active?: boolean;
      };
      "dads-scroll-shadow": CustomElement;
    }
  }
}
