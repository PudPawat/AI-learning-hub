export interface LogisticFit {
  w: number;
  b: number;
  loss: number;
}

const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

/** Real batch gradient descent on binary cross-entropy loss. */
export function fitLogisticRegression(
  points: [number, number][],
  learningRate: number,
  iterations: number,
): LogisticFit {
  let w = 0;
  let b = 0;
  const n = points.length;

  for (let iter = 0; iter < iterations; iter++) {
    let dw = 0;
    let db = 0;
    for (const [x, y] of points) {
      const error = sigmoid(w * x + b) - y;
      dw += error * x;
      db += error;
    }
    w -= learningRate * (dw / n);
    b -= learningRate * (db / n);
  }

  const eps = 1e-9;
  let loss = 0;
  for (const [x, y] of points) {
    const pred = sigmoid(w * x + b);
    loss += -(y * Math.log(pred + eps) + (1 - y) * Math.log(1 - pred + eps));
  }
  loss /= n;

  return { w, b, loss };
}

export { sigmoid };
