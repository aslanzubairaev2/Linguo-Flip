// A simple sigmoid function to map any value to a range between 0 and 1.
const sigmoid = (x: number): number => {
    return 1 / (1 + Math.exp(-x));
};
  
export class Perceptron {
    // Weights for our features: [bias, timesSeen, timesCorrect]
    weights: number[];
    learningRate: number;
  
    constructor(numFeatures: number, learningRate = 0.01) {
      // Initialize weights randomly between -1 and 1
      this.weights = new Array(numFeatures + 1).fill(0).map(() => Math.random() * 2 - 1); // +1 for bias
      this.learningRate = learningRate;
    }
  
    // Predicts the outcome based on input features
    predict(features: number[]): number {
      // Add bias input (always 1)
      const inputs = [1, ...features];
      
      // Calculate the weighted sum
      const sum = this.weights.reduce((acc, weight, i) => acc + weight * inputs[i], 0);
      
      // Apply activation function (sigmoid) to get a probability-like score
      return sigmoid(sum);
    }
  
    // Updates the weights based on the prediction error
    train(features: number[], target: number): void {
      const prediction = this.predict(features);
      const error = target - prediction;
  
      const inputs = [1, ...features];
      
      // Update each weight
      for (let i = 0; i < this.weights.length; i++) {
        this.weights[i] += this.learningRate * error * inputs[i];
      }
    }
}
