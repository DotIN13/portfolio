# Zeitgeist Machine: Tracking Policy Polarization

This analytical pipeline comprehensively parses policy preferences and partisan polarization utilizing explicit survey responses gathered across the foundational American National Election Studies (ANES) 2020 Time Series Study.

By deploying rigorous statistical analysis calculating both standard dimensional variance (baseline mathematical disagreement rates) alongside targeted polarization vectors (structural partisan disagreement ranges), this project fundamentally identifies and visualizes exactly which public issues divide modern Americans most aggressively.

## Data Processing & Policy Mapping

The pipeline strictly parses closed-ended survey data matching bounded response matrixes, prioritizing non-demographic, substantive political questions. 

Variables exhibiting explicit liberal-conservative directionalities were mapped smoothly to robust signed scales (e.g., `-1` for conservative, `+1` for liberal). Multi-dimensional questions tracking both ideological direction *and* absolute emotional strength were mathematically compounded into comprehensive signed magnitude matrices calculating intensity vectors (-3 to +3 natively).

### Evaluated Domains
The analysis swept across extreme polarizing societal fault lines including:
- **Social Frameworks:** Abortion legality matrices, LGBTQ rights thresholds.
- **Economic Safety Nets:** Federal minimum wage mapping, structural urban unrest evaluation, and specific demographic aid guarantees.
- **Immigration / Defense:** Border wall support variances, military force deployment indexing.

## Polarization Findings

Polarization was mechanically derived by calculating the absolute aggregate divergence between Democrat scalar means vs. Republican scalar means: `|μ_Republican - μ_Democrat|`.

**Top Empirical Polarizing Domains:**
1. Border wall instantiation
2. Abortion infrastructure
3. Civilian gun regulations
4. Climate/environmental structural spending

![Polarization vs Variance Graph](/projects/anes-polarization/output.png)
*Figure 1: The resulting matrix tracking aggregate Variance against systemic Polarization.*

The scatter plot inherently tracks these two critical values against one another. Domains clustered with high variance but zero polarization identify broad social issues where Americans aggressively disagree functionally *despite* their partisan alignments remaining generally uninformative to their stated outcomes.
