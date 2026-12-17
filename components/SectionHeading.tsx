export function SectionHeading({
  label,
  title,
  id,
  align = "left",
  as: Tag = "h2",
}: {
  label?: string;
  title: string;
  id?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      {label && <p className="eyebrow mb-4">{label}</p>}
      <Tag id={id} className="text-[1.875rem] md:text-[2.75rem]">
        {title}
      </Tag>
    </div>
  );
}
