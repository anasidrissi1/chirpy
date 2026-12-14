interface CharCountProps {
    text: string;
  }
  
  export function CharCount({ text }: CharCountProps) {
    const n = text.length;
    return <span>{n} caractère{n > 1 ? "s" : ""}</span>;
  }