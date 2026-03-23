## Predicting Conflict with Internet Salience

The field of conflict forecasting has historically relied on static structural variables—such as GDP, regime type, and demographic fractionalization—to predict the onset of civil unrest. However, these variables update slowly and often lack the temporal resolution required for near-real-time early warning systems. 

This repository houses the replication and algorithmic extension of research investigating whether **"salience variables"**—real-time internet search data derived from Google Trends and Wikipedia page views—can serve as leading proxies for political instability and improve the prediction of continuous violence metrics, specifically Security-Related Incidents (SRI).

## The Replication: Capturing the "Wisdom of the Crowd"

Using a rolling-window Random Forest regressor, I replicated the core findings on a robust sub-Saharan Africa country-month panel dataset. The baseline hypothesis is that sudden spikes in digital information-seeking behavior surrounding specific geographic locations reflect a building domestic or international "tension" that structural variables inherently miss.

![Replicated Security-Related Incidents](/projects/jcr-rep/quant_sec_final/sri_output.png)
*Figure 1: Replicated forecasting metrics for Security-Related Incidents (SRI) over four held-out yearly test windows. The Covariate model (`cov`) struggles in isolation, while combining Benchmark historical conflict data with Google/Wikipedia data (`bm_gtw`) regularly yields the highest Accuracy Coefficients (AC).*

The replication confirms that integrating Google and Wikipedia digital exhaust explicitly corrects the "false conservatism" of lag-based benchmark models. Real-time internet searches possess a unique capacity to anticipate sudden escalations in irregular warfare, such protests and communal clashes, acting as a viable global "nowcasting" environment.

## The Extension: Multi-Window Temporal Dynamics

While the base replication proved the viability of salience data, it relied on a rigid temporal assumption: that internet searches correlate linearly and immediately with violence within a single one-month lag context. However, modern digital trace data is highly non-linear. 

To address this limitation, I engineered a **multi-window feature set** derived strictly from localized Wikipedia data across 12 major languages. I broke the forecasting timeline into five localized windows ranging from a full-month lag ($x-1$) to a full-month lead ($x+1$), fundamentally challenging the assumption that search behaviors are universally *anticipatory*.

![Temporal Variance MAE Lead vs Lag](/projects/jcr-rep/quant_sec_final/lead_lag.png)
*Figure 2: Mean Absolute Error (MAE) evaluated across discrete temporal windows for Non-State Violence (left) and Security-Related Incidents (right). Notice the predictive shift across years for NSV.*

### Findings and Policy Implications

1. **The Post-Pandemic Speedup**: For Non-State Violence (NSV), the analysis uncovered a drastic temporal shift. During the peak COVID-19 years (2020–2021), the strongest digital signal appeared a full month *after* the violence occurred, indicating a delayed global reaction. However, by 2023, the optimal predictive window synced entirely with the current occurrence month, highlighting a rapid normalization and acceleration of global information flows.
2. **Heterogeneous Threat Signatures**: For broader Security-Related Incidents (SRI), the highest model importance scores were distributed symmetrically across both past anticipatory ($x-1$) and future reactionary ($x+1$) search windows.

![Combined Importance Metrics](/projects/jcr-rep/quant_sec_final/combined.png)
*Figure 3: Total feature importance distribution revealing SRI (green) relies heavily on both anticipatory and post-hoc reaction windows.*

Ultimately, this computational extension demonstrates that conflict events generate fundamentally different digital footprints based on their taxonomy. A robust global early warning system cannot rely on a single chronological lag; it must ingest a multi-temporal algorithmic structure capable of isolating both the anticipatory "buildup" searches and the post-hoc "verification" traffic organically.
