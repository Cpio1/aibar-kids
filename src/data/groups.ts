export type GroupKey = "junior" | "middle" | "senior";

export type GroupTheme = {
  key: GroupKey;
  /** основной цвет формы */
  color: string;
  /** насыщенный цвет для текста/иконок (контраст ≥ 4.5:1 на светлом) */
  deep: string;
  /** мягкий фон */
  soft: string;
};

export const groupThemes: GroupTheme[] = [
  { key: "junior", color: "#79CBEA", deep: "#1C6E91", soft: "#E4F5FB" },
  { key: "middle", color: "#FFBD59", deep: "#8A4E00", soft: "#FFF1DA" },
  { key: "senior", color: "#8278DF", deep: "#4B40B5", soft: "#ECEAFB" },
];
