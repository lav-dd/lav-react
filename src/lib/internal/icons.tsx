interface IconProps {
  className?: string;
}

export const CloseIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" viewBox="0 0 120 120" aria-hidden="true">
    <path
      d="M32 95L25 88L53 60L25 32L32 25L60 53L88 25L95 32L67 60L95 88L88 95L60 67L32 95Z"
      fill="currentcolor"
    />
  </svg>
);

/** 図の下側に「閉じる」の文字が入っている */
export const CompactCloseIcon = ({
  className,
  label = "閉じる",
}: IconProps & { label?: string }) => (
  <svg
    className={className}
    width="44"
    height="44"
    viewBox="0 0 44 44"
    role="img"
    aria-label={label}
  >
    <path
      d="m13 26-2-2 9-9-9-9 2-2 9 9 9-9 2 2-9 9 9 9-2 2-9-9-9 9ZM11.8 30v3.6H9v5.3H8V30h3.8ZM9 32.1v.7h1.7V32H9Zm0-.7h1.7v-.6H9v.6ZM16.4 30v7.6c0 .5 0 1-.5 1.1-.4.2-1 .2-2 .2 0-.3-.1-.7-.3-1h1.5c.2 0 .2-.1.2-.3v-4h-2.8V30h4Zm-2.8 2.1v.7h1.7v-.7h-1.7Zm0-1.3v.6h1.7v-.6h-1.7ZM13.3 34.6h1.4v.9h-1.4v2.2c0 .5 0 .7-.4.8-.3.2-.7.2-1.3.2l-.3-.9h.9l.1-.1v-1.5a8 8 0 0 1-2.3 1.9l-.6-.8c1-.4 1.8-1 2.5-1.8H9.7v-1h2.6v-.7h1v.8ZM23 31l1 1.6-.9.4c-.2-.6-.5-1.1-.9-1.6l.8-.3Zm1.3-.5 1 1.6-.8.4-1-1.6.8-.4Zm-4-.3c-.2 2-.1 4-.2 6 0 .3 0 .6.2.8.3.4.7.5 1.3.5 1.7 0 2.7-1 3.4-2l.9 1a5.3 5.3 0 0 1-4.3 2.2c-1 0-2-.3-2.3-1-.3-.3-.3-.6-.3-1.2v-6.3h1.4ZM28.8 30.5H31a60.3 60.3 0 0 0 2.8-.1l.6.8c-1.1.6-2 1.5-3 2.3l1-.1c1.5 0 3 .9 3 2.4 0 1.1-.6 2-1.6 2.4-.5.3-1.2.4-2 .4-1 0-2.3-.4-2.3-1.6 0-.9.8-1.5 1.7-1.5a2 2 0 0 1 2.1 2l-1 .2c0-.7-.4-1.3-1.1-1.3-.3 0-.7.2-.7.5 0 .6.7.7 1.1.7 1.7 0 2.6-.7 2.6-1.8 0-1-1.2-1.6-2-1.6-.9 0-1.5.2-2 .6-.7.3-1.2.8-1.8 1.5l-.8-.9 2.6-2.1 2.1-1.8c-1.1 0-2.2 0-3.3.2v-1.2Z"
      fill="currentcolor"
    />
  </svg>
);

export const NewTabIcon = ({ className }: IconProps) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 48 48"
    role="img"
    aria-label="新規タブで開きます"
  >
    <path
      d="M22 6V9H9V39H39V26H42V42H6V6H22ZM42 6V20H39V11.2L21 29L19 27L36.8 9H28V6H42Z"
      fill="currentcolor"
    />
  </svg>
);

export const BackLinkIcon = ({ className }: IconProps) => (
  <svg className={className} width="24" height="24" fill="none" aria-hidden="true">
    <path
      d="M6 7V14.5C6 16.8 8.2 19 10.5 19C12.8 19 15 16.8 15 14.5V6M10.709 9.7L15 5.414L19.291 9.7"
      stroke="currentcolor"
      strokeWidth="2"
    />
  </svg>
);

export const ChevronIcon = ({ className, size = 16 }: IconProps & { size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
  </svg>
);

export const PreviousIcon = ({ label }: { label?: string }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    role={label && "img"}
    aria-label={label}
    aria-hidden={label ? undefined : "true"}
  >
    <path d="m5.27 8 5.33-5.33-.93-.94L3.4 8l6.27 6.27.93-.94L5.27 8Z" fill="currentcolor" />
  </svg>
);

export const NextIcon = ({ label }: { label?: string }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    role={label && "img"}
    aria-label={label}
    aria-hidden={label ? undefined : "true"}
  >
    <path d="m6 1.73-.93.94L10.4 8l-5.33 5.33.93.94L12.27 8 6 1.73Z" fill="currentcolor" />
  </svg>
);

export const SearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
    <path d="m21 20.5-6-6a7.4 7.4 0 0 0 1.9-5A7.4 7.4 0 0 0 9.5 2 7.5 7.5 0 1 0 14 15.5l6 6 1-1ZM3.5 9.5a6 6 0 0 1 6-6 6 6 0 0 1 6 6 6 6 0 0 1-6 6 6 6 0 0 1-6-6Z" />
  </svg>
);

export const DisclosureIcon = () => (
  <svg
    className="dads-disclosure__icon"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="11" fill="currentcolor" />
    <circle className="dads-disclosure__icon-circle" cx="12" cy="12" r="8" fill="currentcolor" />
    <path className="dads-disclosure__icon-triangle" d="M17 10H7L12 15L17 10Z" fill="Canvas" />
  </svg>
);
