## Educational ROC Curve Visualizer

The Receiver Operating Characteristic (ROC) curve is a fundamental concept in machine learning evaluation, yet it frequently confuses students attempting to trace exactly how continuous probability outputs map to rigid binary classification metrics like True Positives (TP) and False Positives (FP). 

To bridge this intuition gap, I developed an interactive web visualization tool constructed natively in HTML5 Canvas and vanilla Javascript. It is designed specifically for classroom and self-study environments to visually diagram how the math computes in real-time.

![ROC Settings Panel](/projects/roc/settings-no-shadow.png)
*Figure 1: The control configuration allowing students to actively modify Class Separation (simulating model confidence) and data density points.*

## Core Interactive Mechanics

The system operates across three interconnected reactive panels:

1. **Prediction Threshold Slider**: Users physically drag a vertical threshold line across a live 1D distribution of generated data points. As the threshold moves, points instantly dynamically re-color to reflect their new classification status (e.g., from True Negative to False Positive).
2. **Live Confusion Matrix mapping**: The exact point counts actively feed into an adjacent Confusion Matrix grid, instantly mapping threshold positions to hard counts of TP, FP, FN, and TN.
3. **Dynamic ROC Trajectory**: A third panel precisely plotted the resulting metric coordinate directly onto the ROC space. By sliding the threshold from $1.0$ down to $0.0$, students literally "draw" the ROC curve themselves, intuitively grasping why the curve bows upward as False Positives are reluctantly accepted to capture more True Positives.

![ROC Curve Drawing](/projects/roc/curve.png)
*Figure 2: The synchronized interface mapping threshold shifts directly to the False Positive Rate (FPR) vs. True Positive Rate (TPR) curve.*

## Dedicated "Education Mode"

A core feature I implemented specifically for instructional workshops is the **Education Mode** toggle.

When activated during a lecture or assignment, the underlying calculated metrics (Accuracy, Precision, Recall, F1) and the explicit values within the Confusion Matrix are hidden by default. Students are prompted to manually calculate the missing values based on the distribution data. Clicking on the empty grid cells selectively reveals the correct dynamically computed values—providing active recall testing and immediate feedback correction on core machine learning mathematics.
