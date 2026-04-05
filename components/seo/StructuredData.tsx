type StructuredDataValue =
  | Record<string, unknown>
  | Array<Record<string, unknown>>;

type StructuredDataProps = {
  data: StructuredDataValue;
};

export function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}
