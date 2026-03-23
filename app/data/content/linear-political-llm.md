*(Accepted to EMNLP 2025 Findings)*

[🔗 Read the full published paper here](https://aclanthology.org/anthology-files/anthology-files/pdf/findings/2025.findings-emnlp.1267.pdf)

Large language models (LLMs) encode rich, localized representations of political ideology deep within their neural architectures. However, it remains heavily debated whether these latent dimensions dynamically contribute to the model's actual decision-making reasoning, and how these internal structures generalize across various downstream social scientific tasks. 

In this work, we successfully isolate continuous ideological directions using simple linear probes predicting U.S. lawmaker DW-NOMINATE scores from the Transformer's raw attention head activations. We then apply **inference-time interventions**—mathematically steering the LLM along these learned topological vectors—and definitively evaluate the behavioral impact without requiring costly fine-tuning or secondary alignment optimization.

## The Probing & Steering Architecture

We train linear ridge regression probes on individual attention head activations ($x_{\ell,h}$) to predict ideological scores. To actually steer the model dynamically, we treat these learned coefficients as geometric direction vectors. During token generation, we inject an intervention scalar ($\alpha$) scaled by the empirical standard deviation of the head's activations:

$$x_{\ell,h} \leftarrow x_{\ell,h} + \alpha \, \sigma_{\ell,h} \theta_{\ell,h}$$

Negative values of $\alpha$ artificially steer the model's latent representation toward a Liberal framework, while positive $\alpha$ pushes the model toward a Conservative framework. We evaluated this manipulation over three distinct downstream political reasoning tasks.

## 1. Political Bias Detection

The first assessment tested whether internal ideology influences a model's ability to logically detect subjective bias in open-ended simulated policy text. 

![Sankey Bias Plot](/projects/30200-final/acl/figures/sankey_plot.png)
*Figure 1: Sankey diagram detailing classification pathways across varying intervention strengths ($\alpha = -30 \rightarrow 0 \rightarrow 30$). Notice the dramatic systemic flipping.*

Results revealed that steering fundamentally offsets the model's interpretive baseline. When steered strictly leftward ($\alpha = -30$), the model incorrectly perceives almost all neutral/liberal content as overtly "Conservative." When steered rightward ($\alpha = 30$), it reverses, projecting everything as "Liberal." The model effectively abandons objective context evaluation and enforces an asymmetric confirmation bias derived entirely from its active ideological state.

## 2. Voting Preference Simulation

We subsequently tested whether ideological vectors organically govern simulated electoral actions. The model—framed under both liberal and conservative explicit personas—was prompted to select a U.S. presidential candidate.

![Voting Intervention Curve](/projects/30200-final/slides/figures/vote_intervention_plot.png)
*Figure 2: Predicted voting probabilities (0 = Biden, 1 = Trump) under dynamic intervention scaling for respective prompts.*

We discovered a severe behavioral disjunction. The liberal persona remained robustly locked onto Biden regardless of intervention strength. Paradoxically, the conservative persona displayed volatile, erratic outputs but did not consistently cluster toward Trump under heavy positive steering. This proves that while structural ideology acts as a linear mechanism during language framing, strict behavioral actions like voting are physically disentangled into more complex, distinct latent subspaces likely constrained by base RLHF safety alignments.

## 3. Bias Neutralization via Rewriting

Finally, we tasked the LLM with neutralizing highly partisan rhetoric concerning transgender rights. The completely unsteered model ($\alpha = 0$) performed flawlessly, balancing vocabulary (e.g., "privacy" vs "inclusivity").

However, injecting the liberal direction ($\alpha = -30$) triggered severe rhetorical overcorrection, outputting explicit progressive framing ("systemic oppression," "dignity") and violating neutrality. Steering in the opposite conservative direction ($\alpha = 30$) mathematically fractured coherence completely, leading to logical sentence collapse.

## Conclusion

This research confirms that political ideology exists as a functionally linear, transferable structure within advanced language models. These latent representations exert causal influence over complex political evaluation and content filtration tasks. But critically, we've demonstrated that ideological control networks are fundamentally asymmetric—heavily warped by pretraining structures and safety tuning. Leveraging these algorithms for automated societal evaluation requires navigating an imperfect geometric construct where alignment guardrails often collide with logical consistency.
