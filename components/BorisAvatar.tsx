const sprite = [
  "....................",
  ".......OOOO.........",
  "......OOHHOO........",
  ".....OOHHHHOO.......",
  ".....OHHHHHHO.......",
  ".....OHSSOHHO.......",
  ".....OSSOSOHO.......",
  "......OSSSOO........",
  ".......OSOO.........",
  "......OPPPO.........",
  ".....OPLPPPO........",
  "....OPLPPOOPO.......",
  "...OPLPPOSSSOOOO....",
  "...OPPPPPPOOMMMO....",
  "...OOPPPPOOMMMO.....",
  "....OOPOOOMMMO......",
  "....OOOOOMMMO.......",
  "..OOOOOOOOOOOOOO....",
  "..ODDDDDDDDDDDDO....",
  "..OOOOOOOOOOOOOO....",
];

const colors: Record<string, string> = {
  O: "#18142d",
  H: "#593853",
  S: "#efb88e",
  P: "#7552bd",
  L: "#a87be5",
  M: "#67d4c2",
  D: "#514365",
};

export default function BorisAvatar() {
  const pixels = sprite.flatMap((row, y) =>
    [...row].flatMap((pixel, x) => pixel === "." ? [] : [`${x}em ${y}em ${colors[pixel]}`]),
  );
  return <span className="boris-avatar" aria-hidden="true"><span style={{ boxShadow: pixels.join(",") }} /></span>;
}
