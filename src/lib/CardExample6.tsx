import { type ComponentProps, useId } from "react";
import { cx } from "./internal/cx.js";

export interface CardExample6Props
  extends
    Omit<ComponentProps<"div">, "onChange">,
    Pick<
      ComponentProps<"input">,
      "checked" | "defaultChecked" | "onChange" | "name" | "value" | "disabled"
    > {
  heading: string;
  headingLevel?: 2 | 3 | 4;
  image: ComponentProps<"img"> & { src: string; alt: string };
}

/** チェックボックスで選ぶカード */
export function CardExample6({
  heading,
  headingLevel = 2,
  image,
  checked,
  defaultChecked,
  onChange,
  name,
  value,
  disabled,
  className,
  children,
  ...rest
}: CardExample6Props) {
  const inputId = useId();
  const Heading = `h${headingLevel}` as const;

  return (
    <div {...rest} className={cx("dads-card-example-6", className)}>
      <div className="dads-card-example-6__main">
        <Heading className="dads-card-example-6__heading">
          <label htmlFor={inputId}>{heading}</label>
        </Heading>
        <p className="dads-card-example-6__contents">{children}</p>
      </div>
      <div className="dads-card-example-6__image">
        <span className="dads-card-example-6__checkbox">
          <span className="dads-checkbox" data-size="sm">
            <span className="dads-checkbox__checkbox">
              <input
                id={inputId}
                className="dads-checkbox__input"
                type="checkbox"
                {...{ checked, defaultChecked, onChange, name, value, disabled }}
              />
            </span>
          </span>
        </span>
        <img {...image} className="dads-card-example-6__image-img" />
      </div>
    </div>
  );
}
