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
import { meta as naiveBayesMeta } from "./naive-bayes/meta";
import { Visual as NaiveBayesVisual } from "./naive-bayes/Visual";
import { mechanism as naiveBayesMechanism } from "./naive-bayes/mechanism";
import { meta as svmMeta } from "./svm/meta";
import { Visual as SvmVisual } from "./svm/Visual";
import { mechanism as svmMechanism } from "./svm/mechanism";
import { meta as pcaMeta } from "./pca/meta";
import { Visual as PcaVisual } from "./pca/Visual";
import { mechanism as pcaMechanism } from "./pca/mechanism";
import { meta as kMeansMeta } from "./k-means/meta";
import { Visual as KMeansVisual } from "./k-means/Visual";
import { mechanism as kMeansMechanism } from "./k-means/mechanism";
import { meta as matrixFactorizationMeta } from "./matrix-factorization/meta";
import { Visual as MatrixFactorizationVisual } from "./matrix-factorization/Visual";
import { Playground as MatrixFactorizationPlayground } from "./matrix-factorization/Playground";
import { mechanism as matrixFactorizationMechanism } from "./matrix-factorization/mechanism";
import { meta as perceptronMlpMeta } from "./perceptron-mlp/meta";
import { Visual as PerceptronMlpVisual } from "./perceptron-mlp/Visual";
import { mechanism as perceptronMlpMechanism } from "./perceptron-mlp/mechanism";
import { meta as cnnMeta } from "./cnn/meta";
import { Visual as CnnVisual } from "./cnn/Visual";
import { mechanism as cnnMechanism } from "./cnn/mechanism";
import { meta as rnnMeta } from "./rnn/meta";
import { Visual as RnnVisual } from "./rnn/Visual";
import { mechanism as rnnMechanism } from "./rnn/mechanism";
import { meta as lstmMeta } from "./lstm/meta";
import { Visual as LstmVisual } from "./lstm/Visual";
import { mechanism as lstmMechanism } from "./lstm/mechanism";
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
import { meta as reinforcementLearningMeta } from "./reinforcement-learning/meta";
import { Visual as ReinforcementLearningVisual } from "./reinforcement-learning/Visual";
import { Playground as ReinforcementLearningPlayground } from "./reinforcement-learning/Playground";
import { mechanism as reinforcementLearningMechanism } from "./reinforcement-learning/mechanism";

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
  { meta: naiveBayesMeta, Visual: NaiveBayesVisual, mechanism: naiveBayesMechanism },
  { meta: svmMeta, Visual: SvmVisual, mechanism: svmMechanism },
  { meta: pcaMeta, Visual: PcaVisual, mechanism: pcaMechanism },
  { meta: kMeansMeta, Visual: KMeansVisual, mechanism: kMeansMechanism },
  {
    meta: matrixFactorizationMeta,
    Visual: MatrixFactorizationVisual,
    Playground: MatrixFactorizationPlayground,
    mechanism: matrixFactorizationMechanism,
  },
  { meta: perceptronMlpMeta, Visual: PerceptronMlpVisual, mechanism: perceptronMlpMechanism },
  { meta: cnnMeta, Visual: CnnVisual, mechanism: cnnMechanism },
  { meta: rnnMeta, Visual: RnnVisual, mechanism: rnnMechanism },
  { meta: lstmMeta, Visual: LstmVisual, mechanism: lstmMechanism },
  { meta: attentionMeta, Visual: AttentionVisual, mechanism: attentionMechanism },
  { meta: transformersMeta, Visual: TransformersVisual, mechanism: transformersMechanism },
  {
    meta: wordEmbeddingsMeta,
    Visual: WordEmbeddingsVisual,
    Playground: WordEmbeddingsPlayground,
    mechanism: wordEmbeddingsMechanism,
  },
  {
    meta: reinforcementLearningMeta,
    Visual: ReinforcementLearningVisual,
    Playground: ReinforcementLearningPlayground,
    mechanism: reinforcementLearningMechanism,
  },
].sort((a, b) => a.meta.order - b.meta.order);

export function getTopic(slug: string): TopicModule | undefined {
  return topics.find((t) => t.meta.slug === slug);
}
