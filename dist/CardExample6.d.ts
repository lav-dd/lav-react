import { type ComponentProps } from "react";
export interface CardExample6Props extends Omit<ComponentProps<"div">, "onChange">, Pick<ComponentProps<"input">, "checked" | "defaultChecked" | "onChange" | "name" | "value" | "disabled"> {
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: ComponentProps<"img"> & {
        src: string;
        alt: string;
    };
}
/** チェックボックスで選ぶカード */
export declare function CardExample6({ heading, headingLevel, image, checked, defaultChecked, onChange, name, value, disabled, className, children, ...rest }: CardExample6Props): import("react").JSX.Element;
