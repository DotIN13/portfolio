## Overview

High-Performance Computing (HPC) environments rely heavily on the Slurm Workload Manager to securely schedule and allocate shared computational resources. However, the default command-line utilities can lack the immediate visual clarity necessary for rapid, cluster-wide condition monitoring. 

**Better Slurm Web** is a custom monitoring dashboard built entirely in Next.js. It interfaces directly with the cluster by securely executing underlying `scontrol` and `sinfo` terminal commands, parsing their raw text output into structured JSON, and rendering interactive telemetry metrics on the frontend. 

Crucially, this transparent visual layer allows the system administrators to easily understand the current hardware load and identify active bottlenecks. Simultaneously, it empowers researchers and end-users to make informed decisions about which specific partitions to target when submitting batch jobs, especially for AI computing workloads that depend on scarce GPU allocations.

## Architectural Philosophy: Protecting the Slurmctld

A primary engineering challenge with querying HPC clusters continuously through reactive web interfaces is **"overheating" the primary Slurm daemon (`slurmctld`)**. If dozens of researchers simultaneously load a dashboard that executes real-time `scontrol` commands, the Slurm controller can quickly become overwhelmed by the sheer influx of overlapping status inquiries, which severely delays its core job scheduling operations.

To systematically prevent this, the application leans heavily on **Server-Side Request Caching**. When a user requests cluster telemetry, the Next.js backend executes the `scontrol` bash scripts server-side, formats the data, and explicitly caches the resulting response in memory. For a designated polling window, all subsequent user requests are served instantaneously from the Next.js cache *without ever touching the Slurm controller*. This architecture completely shields the HPC infrastructure from API spam while providing low-latency, near real-time monitoring to end-users.

## System Views

The visual telemetry is logically segmented into three primary structural views:

### 1. Cluster Overview
A high-level dashboard displaying aggregate cluster utilization, active generic resources (GPUs, Memory), and high-level job queuing statistics.

![Cluster Overview View](/projects/better-slurm-web/overview.png)
*Figure 1: The Overview dashboard summarizing cluster health and aggregate resource allocation.*

### 2. Partition Analytics
A detailed breakdown of specific partition utilization limits, node states, and priority weights. This allows administrators or researchers to quickly diagnose why certain batch jobs remain pending depending on QoS or partition constraints.

![Partitions View](/projects/better-slurm-web/partitions.png)
*Figure 2: The Partitions view rendering specific hardware restrictions and current queue depths.*

### 3. Node-Level Telemetry
A low-level, granular view into individual compute nodes, exposing exact CPU utilization scaling, real-time memory pressure, and explicit GPU allocation matrices derived directly from `scontrol show node`.

![Nodes View](/projects/better-slurm-web/nodes.png)
*Figure 3: The Nodes view mapping exact internal resource reservations and hardware states per physical server.*
