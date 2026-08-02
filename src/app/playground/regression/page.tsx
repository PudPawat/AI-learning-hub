import { RegressionLab } from "@/components/playground/RegressionLab";

export const metadata = {
  title: "Regression Lab · AI Learning Hub",
  description:
    "Compare linear, polynomial, k-NN, trees, forests, boosting, and MLP on land price and California housing.",
};

export default async function RegressionPlaygroundPage({
  searchParams,
}: {
  searchParams: Promise<{ dataset?: string; model?: string }>;
}) {
  const params = await searchParams;
  return (
    <RegressionLab
      initialDataset={params.dataset ?? null}
      initialModel={params.model ?? null}
    />
  );
}
