import type { TopicModule } from "./types";

import { meta as linearRegressionMeta } from "./linear-regression/meta";
import { Visual as LinearRegressionVisual } from "./linear-regression/Visual";
import { Playground as LinearRegressionPlayground } from "./linear-regression/Playground";
import { mechanism as linearRegressionMechanism } from "./linear-regression/mechanism";
import { meta as logisticRegressionMeta } from "./logistic-regression/meta";
import { Visual as LogisticRegressionVisual } from "./logistic-regression/Visual";
import { Playground as LogisticRegressionPlayground } from "./logistic-regression/Playground";
import { mechanism as logisticRegressionMechanism } from "./logistic-regression/mechanism";
import { meta as knnMeta } from "./knn/meta";
import { Visual as KnnVisual } from "./knn/Visual";
import { Playground as KnnPlayground } from "./knn/Playground";
import { mechanism as knnMechanism } from "./knn/mechanism";
import { meta as decisionTreesMeta } from "./decision-trees/meta";
import { Visual as DecisionTreesVisual } from "./decision-trees/Visual";
import { Playground as DecisionTreesPlayground } from "./decision-trees/Playground";
import { mechanism as decisionTreesMechanism } from "./decision-trees/mechanism";
import { meta as randomForestMeta } from "./random-forest/meta";
import { Visual as RandomForestVisual } from "./random-forest/Visual";
import { Playground as RandomForestPlayground } from "./random-forest/Playground";
import { mechanism as randomForestMechanism } from "./random-forest/mechanism";
import { meta as gradientBoostingMeta } from "./gradient-boosting/meta";
import { Visual as GradientBoostingVisual } from "./gradient-boosting/Visual";
import { Playground as GradientBoostingPlayground } from "./gradient-boosting/Playground";
import { mechanism as gradientBoostingMechanism } from "./gradient-boosting/mechanism";
import { meta as attentionMeta } from "./attention/meta";
import { Visual as AttentionVisual } from "./attention/Visual";
import { mechanism as attentionMechanism } from "./attention/mechanism";
import { meta as transformersMeta } from "./transformers/meta";
import { Visual as TransformersVisual } from "./transformers/Visual";
import { mechanism as transformersMechanism } from "./transformers/mechanism";
import { meta as wordEmbeddingsMeta } from "./word-embeddings/meta";
import { Visual as WordEmbeddingsVisual } from "./word-embeddings/Visual";
import { Playground as WordEmbeddingsPlayground } from "./word-embeddings/Playground";
import { mechanism as wordEmbeddingsMechanism } from "./word-embeddings/mechanism";

/**
 * The single place to register a topic. To add a new topic in the future:
 * 1. Create src/topics/<slug>/{meta.ts,Visual.tsx,mechanism.ts} (and optionally Playground.tsx / quiz.ts)
 * 2. Import them here and add one entry to this array.
 * No routing, home page, or shell code needs to change.
 */
export const topics: TopicModule[] = [
  {
    meta: linearRegressionMeta,
    Visual: LinearRegressionVisual,
    Playground: LinearRegressionPlayground,
    mechanism: linearRegressionMechanism,
  },
  {
    meta: logisticRegressionMeta,
    Visual: LogisticRegressionVisual,
    Playground: LogisticRegressionPlayground,
    mechanism: logisticRegressionMechanism,
  },
  { meta: knnMeta, Visual: KnnVisual, Playground: KnnPlayground, mechanism: knnMechanism },
  {
    meta: decisionTreesMeta,
    Visual: DecisionTreesVisual,
    Playground: DecisionTreesPlayground,
    mechanism: decisionTreesMechanism,
  },
  {
    meta: randomForestMeta,
    Visual: RandomForestVisual,
    Playground: RandomForestPlayground,
    mechanism: randomForestMechanism,
  },
  {
    meta: gradientBoostingMeta,
    Visual: GradientBoostingVisual,
    Playground: GradientBoostingPlayground,
    mechanism: gradientBoostingMechanism,
  },
  { meta: attentionMeta, Visual: AttentionVisual, mechanism: attentionMechanism },
  { meta: transformersMeta, Visual: TransformersVisual, mechanism: transformersMechanism },
  {
    meta: wordEmbeddingsMeta,
    Visual: WordEmbeddingsVisual,
    Playground: WordEmbeddingsPlayground,
    mechanism: wordEmbeddingsMechanism,
  },
].sort((a, b) => a.meta.order - b.meta.order);

export function getTopic(slug: string): TopicModule | undefined {
  return topics.find((t) => t.meta.slug === slug);
}
