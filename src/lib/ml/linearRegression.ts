export interface LinearFit {
  slope: number;
  intercept: number;
  loss: number;
}

/** Real batch gradient descent on mean squared error — not scripted keyframes. */
export function fitLinearRegression(
  points: [number, number][],
  learningRate: number,
  iterations: number,
): LinearFit {
  let slope = 0;
  let intercept = 0;
  const n = points.length;

  for (let iter = 0; iter < iterations; iter++) {
    let dSlope = 0;
    let dIntercept = 0;
    for (const [x, y] of points) {
      const error = (slope * x + intercept) - y;
      dSlope += error * x;
      dIntercept += error;
    }
    slope -= learningRate * (dSlope / n);
    intercept -= learningRate * (dIntercept / n);
  }

  let loss = 0;
  for (const [x, y] of points) {
    const error = (slope * x + intercept) - y;
    loss += error * error;
  }
  loss /= n;

  return { slope, intercept, loss };
}
