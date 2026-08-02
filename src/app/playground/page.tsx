import { ClassificationLab } from "@/components/playground/ClassificationLab";

export const metadata = {
  title: "Playground · AI Learning Hub",
  description:
    "Interactive labs for classification (Iris & toy data) and regression (land price, California housing).",
};

export default async function PlaygroundPage({
  searchParams,
}: {
  searchParams: Promise<{ model?: string; dataset?: string }>;
}) {
  const params = await searchParams;
  return (
    <ClassificationLab
      initialModel={params.model ?? null}
      initialDataset={params.dataset ?? null}
    />
  );
}
