import { Anchor } from "./LinkProvider.js";

export interface MegaMenuTitleProps {
  heading: string;
  description?: string;
  /** まとめのページへのリンク */
  link?: { label: string; href: string };
}

export function MegaMenuTitle({ heading, description, link }: MegaMenuTitleProps) {
  return (
    <div className="dads-mega-menu__title">
      <h2 className="dads-mega-menu__heading">{heading}</h2>
      {description && <p className="dads-mega-menu__description">{description}</p>}
      {link && (
        <p className="dads-mega-menu__parent-link">
          <Anchor className="dads-link" href={link.href}>
            {link.label}
          </Anchor>
        </p>
      )}
    </div>
  );
}
