"use client";

import {
  type ComponentProps,
  type ComponentType,
  createContext,
  type ReactNode,
  useContext,
} from "react";

export type LinkComponentProps = ComponentProps<"a"> & { href: string };

const LinkContext = createContext<ComponentType<LinkComponentProps> | "a">("a");

export interface LinkProviderProps {
  /** 部品の中のリンクに使うコンポーネント。hrefと、aの属性を受け取る */
  component: ComponentType<LinkComponentProps>;
  children: ReactNode;
}

/** 部品の中のリンクで、ページを読み直さずに移動できるようにする */
export function LinkProvider({ component, children }: LinkProviderProps) {
  return <LinkContext value={component}>{children}</LinkContext>;
}

/** 部品の中で使う <a>。ページの中へのリンクと、行き先のないリンクは、いつもただの <a> になる */
export function Anchor({ href, ...rest }: ComponentProps<"a">) {
  const Component = useContext(LinkContext);
  return href === undefined || href.startsWith("#") ? (
    <a href={href} {...rest} />
  ) : (
    <Component href={href} {...rest} />
  );
}
