import { ChipLabel } from "#lib";
const colors = [
  "gray",
  "blue",
  "light-blue",
  "cyan",
  "green",
  "lime",
  "yellow",
  "orange",
  "red",
  "magenta",
  "purple",
] as const;

export default function Page() {
  return (
    <>
      {(["text", "outlined", "filled-1", "filled-2"] as const).map((appearance) => (
        <div key={appearance} style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {colors.map((color) => (
            <ChipLabel key={color} appearance={appearance} color={color}>
              {color}
            </ChipLabel>
          ))}
        </div>
      ))}
      <ChipLabel title="今の状態">公開中</ChipLabel>
    </>
  );
}
