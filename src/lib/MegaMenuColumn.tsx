import { MenuList, type MenuListProps } from "./MenuList.js";

export type MegaMenuColumnProps = Pick<MenuListProps, "heading" | "children">;

export function MegaMenuColumn(props: MegaMenuColumnProps) {
  return (
    <div className="dads-mega-menu__menu">
      <MenuList {...props} />
    </div>
  );
}
