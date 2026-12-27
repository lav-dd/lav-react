import { HamburgerMenuButton, HamburgerMenuIconButton } from "#lib";

export default function Page() {
  return (
    <>
      <HamburgerMenuButton />
      <HamburgerMenuButton action="close" />
      <HamburgerMenuIconButton />
      <HamburgerMenuIconButton action="close" />
    </>
  );
}
