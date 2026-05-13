interface PlaceholderProps {
  kind?: string;
  label?: string;
  ratio?: string;
  caption?: string;
}

export function Placeholder({
  kind = "ink",
  label = "PLACEHOLDER",
  ratio = "3:4",
  caption,
}: PlaceholderProps) {
  return (
    <div className={`placeholder ${kind}`}>
      <div className="top">
        <span>PLACEHOLDER</span>
        <span></span>
      </div>
      <div
        className="big"
        style={{ position: "absolute", bottom: 14, left: 14 }}
      >
        {caption || label}
      </div>
      <div
        className="bot"
        style={{ position: "absolute", bottom: 14, right: 14, width: "auto" }}
      >
        <span>{ratio}</span>
      </div>
    </div>
  );
}
