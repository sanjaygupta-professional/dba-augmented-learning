---
lecture: lecture-01
topic: Enterprise AI Architecture: Three-Tier Consumption Model
perspective: AI Researcher
generated: 2026-02-16
---

# Enterprise AI Architecture: Three-Tier Consumption Model

**Perspective:** AI Researcher

---

# Enterprise AI Architecture: Three-Tier Consumption Model
## A Technical Analysis of Deployment Paradigms for Large Language Models

---

## 1. Introduction

The deployment of large language models (LLMs) in enterprise environments presents a complex optimization problem spanning security, cost, latency, and operational complexity dimensions. The three-tier consumption model represents a taxonomy of deployment architectures that emerged organically from the tension between model accessibility and data governance requirements (Bommasani et al., 2021).

This analysis examines each tier through the lens of:
- **Information-theoretic security bounds**
- **Economic cost functions and scaling laws**
- **Distributed systems architecture**
- **Regulatory compliance frameworks**

The fundamental tradeoff can be expressed as:

$$
\mathcal{U}(t) = \alpha \cdot \text{Accessibility}(t) - \beta \cdot \text{Risk}(t) - \gamma \cdot \text{Cost}(t) - \delta \cdot \text{Latency}(t)
$$

where $t \in \{1, 2, 3\}$ represents the tier, and $\alpha, \beta, \gamma, \delta$ are organization-specific weighting parameters that reflect risk tolerance, budget constraints, and performance requirements.

---

## 2. Tier 1: Shadow IT and Unmanaged Consumption

### 2.1 Architectural Characteristics

Tier 1 represents **uncontrolled access** to public LLM endpoints through web interfaces. From a systems perspective, this is a **zero-infrastructure deployment** where the enterprise has no visibility into:

- Data exfiltration patterns
- Token consumption rates  
- Model version drift
- Prompt injection attacks

The data flow can be modeled as:

$$
D_{\text{enterprise}} \xrightarrow{\text{user}} D_{\text{prompt}} \xrightarrow{\text{HTTPS}} M_{\text{provider}} \rightarrow R_{\text{response}}
$$

where $D_{\text{enterprise}}$ includes proprietary information with probability $p > 0$ that is now accessible to the model provider's infrastructure.

### 2.2 Information Leakage Analysis

The fundamental security vulnerability is **unintentional information disclosure**. We can quantify this using differential privacy concepts (Dwork & Roth, 2014). Let $\mathcal{D}$ be a proprietary dataset and $q(\cdot)$ be a user query function. The privacy loss is:

$$
\mathcal{L}_{\text{privacy}} = \mathbb{E}_{q \sim Q} \left[ \text{MI}(D_{\text{enterprise}}; M(q)) \right]
$$

where $\text{MI}(\cdot; \cdot)$ denotes mutual information between the enterprise data and the model's learned representations.

**Empirical Evidence**: Studies by Cisco (2023) indicate that 80% of enterprise employees use generative AI tools at work, with 69% not disclosing this to IT departments. The expected information leakage scales with:

$$
\mathbb{E}[\text{Leakage}] \propto n_{\text{users}} \cdot f_{\text{usage}} \cdot s_{\text{sensitive}}
$$

where $n_{\text{users}}$ is workforce size, $f_{\text{usage}}$ is frequency, and $s_{\text{sensitive}}$ is the proportion of sensitive data.

### 2.3 Model Memorization and Training Data Extraction

A critical concern is that LLMs exhibit **training data memorization** (Carlini et al., 2021; 2023). The extractability of uploaded documents depends on:

1. **Document uniqueness**: Rare or unique text sequences are more memorable
2. **Repetition frequency**: Documents seen multiple times during continued training
3. **Model capacity**: Larger models memorize more (Scaling hypothesis)

The probability of extracting input $x$ via targeted attacks is bounded by:

$$
P(\text{extract}(x) | M) \leq \exp\left(-\frac{(\text{Perplexity}(x))^2}{2\sigma^2}\right)
$$

where lower perplexity indicates higher memorization likelihood.

**Modern Mitigations**: Providers like OpenAI and Anthropic now implement:
- **Ephemeral processing**: Default non-retention policies for API calls
- **Data residency controls**: Geographic restrictions on data processing
- **Audit logging**: Comprehensive access logs (though still provider-controlled)

However, these are **trust-based guarantees** rather than cryptographic assurances.

---

## 3. Tier 2: API Integration and Managed Access

### 3.1 Architectural Design

Tier 2 introduces an **abstraction layer** between users and model providers:

```
┌─────────────────────────────────────────┐
│         Enterprise Application          │
│  (Custom UI, Auth, Content Filters)     │
└──────────────────┬──────────────────────┘
                   │
         ┌─────────▼─────────┐
         │  API Gateway       │
         │  - Rate Limiting   │
         │  - Token Counting  │
         │  - PII Detection   │
         └─────────┬──────────┘
                   │
         ┌─────────▼─────────┐
         │  Provider API      │
         │  (OpenAI, Anthropic)│
         └────────────────────┘
```

This architecture enables:
- **Centralized governance**: Policy enforcement at the gateway
- **Usage attribution**: Per-user/department cost allocation
- **Content filtering**: Pre-processing to remove PII before external transmission

### 3.2 Economic Model: Token-Based Pricing

The pricing function for Tier 2 is typically:

$$
C(n) = c_{\text{input}} \cdot n_{\text{in}} + c_{\text{output}} \cdot n_{\text{out}} + c_{\text{fixed}}
$$

where:
- $c_{\text{input}}$: Cost per input token (e.g., \$0.50/1M tokens for GPT-4)
- $c_{\text{output}}$: Cost per output token (typically 2-3× input cost)
- $n_{\text{in}}, n_{\text{out}}$: Token counts
- $c_{\text{fixed}}$: Subscription or minimum commitment fees

**Cost Comparison with Tier 1**: For an organization with $N$ users:

$$
\frac{C_{\text{Tier 2}}}{C_{\text{Tier 1}}} = \frac{c_{\text{token}} \cdot \bar{n}_{\text{total}}}{20 \cdot N}
$$

where \$20/month is the per-user ChatGPT Plus subscription. Tier 2 becomes economical when actual usage is sparse or concentrated among power users, as:

$$
C_{\text{Tier 2}} < C_{\text{Tier 1}} \iff \bar{n}_{\text{daily}} < \frac{20N}{30 \cdot c_{\text{token}}}
$$

For GPT-4 at \$0.01/1K output tokens, this breakeven occurs around 67K tokens/day per user—well above typical usage.

### 3.3 Scaling Laws and Cost Optimization

The computational cost of serving LLMs follows predictable scaling laws (Kaplan et al., 2020; Hoffmann et al., 2022). For a model with $P$ parameters:

$$
\text{FLOPs}_{\text{inference}} \approx 2P \cdot n_{\text{tokens}}
$$

Provider pricing incorporates:
1. **Amortized training costs**: $C_{\text{train}} / N_{\text{expected queries}}$
2. **Inference compute**: GPU hours × cloud compute rates
3. **Infrastructure overhead**: Load balancing, model serving frameworks
4. **Margin**: Typically 50-200% markup for hosted services

**Optimization Strategies**:
- **Prompt compression** (Jiang et al., 2023): Reduce input tokens via learned compression
- **Caching**: Store responses for repeated queries
- **Batching**: Group requests to amortize fixed costs

### 3.4 Security Architecture: Data-in-Transit Protections

While Tier 2 provides governance, data still traverses to external infrastructure. Security relies on:

**Transport Layer Security (TLS 1.3)**: Provides confidentiality via:

$$
E_{k_{\text{session}}}(D_{\text{prompt}}) \xrightarrow{\text{internet}} D_{\text{provider}}
$$

where $k_{\text{session}}$ is ephemeral, but $D_{\text{provider}}$ has plaintext access.

**Modern Enhancements**:
1. **Confidential Computing**: Azure's confidential VMs use TEEs (Trusted Execution Environments) with SGX/SEV (Costan & Devadas, 2016)
2. **Homomorphic Encryption**: Theoretical but impractical for LLM inference (overhead >1000×)
3. **Secure Multi-Party Computation**: Active research for privacy-preserving inference (Mishra et al., 2020)

**Contractual Guarantees**: Service agreements specify:
- Data retention policies (immediate deletion, 30-day, etc.)
- Processing locations (GDPR compliance, data residency)
- Audit rights and breach notification procedures

However, these remain **legal rather than cryptographic** guarantees.

---

## 4. Tier 3: Private Deployment and On-Premises Hosting

### 4.1 Architectural Requirements

Tier 3 represents **full control** over the model serving stack:

```
┌──────────────────────────────────────────┐
│       Enterprise Data Center / VPC        │
│                                           │
│  ┌─────────────────────────────────┐    │
│  │   Model Serving Infrastructure   │    │
│  │   - vLLM / TensorRT-LLM          │    │
│  │   - Ray Serve / Triton           │    │
│  │   - KV Cache Management          │    │
│  └──────────────┬──────────────────┘    │
│                 │                         │
│  ┌──────────────▼──────────────────┐    │
│  │   GPU Cluster (A100/H100)       │    │
│  │   - Model Weights (fp16/int8)   │    │
│  │   - Tensor Parallelism          │    │
│  └─────────────────────────────────┘    │
│                                           │
│  ┌─────────────────────────────────┐    │
│  │   Monitoring & Observability     │    │
│  │   - Prometheus / Grafana         │    │
│  │   - Token usage tracking         │    │
│  └─────────────────────────────────┘    │
└──────────────────────────────────────────┘
```

### 4.2 Infrastructure Sizing and Capacity Planning

The computational requirements for hosting an LLM scale with model size and concurrency:

**Memory Requirements**: For a model with $P$ parameters at precision $b$ bits:

$$
M_{\text{model}} = \frac{P \cdot b}{8} \text{ bytes}
$$

**Example**: LLaMA-70B at fp16:
$$
M = \frac{70 \times 10^9 \times 16}{8} = 140 \text{ GB}
$$

This requires multiple GPUs with tensor parallelism (Shoeybi et al., 2019).

**KV Cache Memory** (often the bottleneck): For transformer models, the key-value cache size per request is:

$$
M_{\text{KV}} = 2 \cdot n_{\text{layers}} \cdot d_{\text{model}} \cdot n_{\text{ctx}} \cdot b_{\text{precision}}
$$

For GPT-3 scale models ($n_{\text{layers}}=96$, $d_{\text{model}}=12288$, $n_{\text{ctx}}=2048$):

$$
M_{\text{KV}} \approx 2 \cdot 96 \cdot 12288 \cdot 2048 \cdot 2 \text{ bytes} = 9.4 \text{ GB per request}
$$

**Throughput-Oriented Serving** (Yu et al., 2022; Kwon et al., 2023): Systems like vLLM use **PagedAttention** to:
- Share KV cache across requests (prefix sharing)
- Dynamically allocate memory in pages (reduce fragmentation)
- Achieve near-optimal batching

The serving throughput $T$ is:

$$
T = \frac{M_{\text{GPU}} - M_{\text{model}}}{M_{\text{KV}}} \cdot \frac{1}{t_{\text{decode}}}
$$

where $t_{\text{decode}}$ is per-token generation time.

### 4.3 Quantization and Model Compression

To reduce infrastructure costs, Tier 3 deployments typically use quantization:

**Post-Training Quantization** (Dettmers et al., 2022; 2023):
- **INT8**: $W_{fp16} \rightarrow W_{int8}$ via absmax scaling
- **GPTQ**: Weight-only quantization with Hessian-based importance
- **AWQ**: Activation-aware weight quantization (Lin et al., 2023)

The quantization function for weights $W$ is:

$$
\hat{W} = \text{round}\left(\frac{W}{s}\right) \cdot s, \quad s = \frac{\max(|W|)}{2^{b-1}-1}
$$

**Quality Degradation**: Empirically, INT8 quantization shows:
- <1% perplexity increase for most benchmarks
- 2× memory reduction
- 1.5-2× latency improvement

**Extreme Quantization (INT4/2-bit)**: Recent work (Frantar et al., 2023) demonstrates:

$$
\mathbb{E}[\|W - \hat{W}\|_F^2] \propto 2^{-b} \cdot \text{trace}(H^{-1})
$$

where $H$ is the Hessian of the loss with respect to weights. Importance-weighted quantization allocates more bits to high-curvature dimensions.

### 4.4 Security Properties and Threat Models

Tier 3 provides **cryptographic guarantees** against external threats:

**Threat Model**:
- ✅ **Protected against**: Provider data breaches, subpoenas, foreign intelligence
- ❌ **Vulnerable to**: Insider threats, compromised infrastructure, model extraction

**Defense-in-Depth Architecture**:
1. **Network isolation**: Air-gapped or strict firewall rules
2. **Encryption at rest**: Model weights and data encrypted (AES-256)
3. **Access controls**: RBAC with audit logging
4. **Input sanitization**: Prompt injection detection (Wallace et al., 2019)

**Model Extraction Defenses** (Tramèr et al., 2016; Krishna et al., 2020):
- Rate limiting to prevent knowledge distillation attacks
- Output perturbation: Add noise $\eta \sim \mathcal{N}(0, \sigma^2)$ to logits
- Watermarking: Embed detectable signatures (Kirchenbauer et al., 2023)

### 4.5 Compliance and Regulatory Considerations

Tier 3 is often **mandated** by regulatory frameworks:

**GDPR (EU)**: Article 5 requires data minimization and purpose limitation
- Tier 2/1 may constitute "data transfer to third countries"
- Requires Standard Contractual Clauses (SCCs) or adequacy decisions

**HIPAA (Healthcare)**: Protected Health Information (PHI) requires:
- Business Associate Agreements (BAAs) 
- Technical safeguards (Tier 3 or specialized Tier 2 with BAAs)

**Financial Services**: 
- SOC 2 Type II compliance
- Data residency requirements (e.g., Swiss banking)

**National Security**: 
- ITAR (International Traffic in Arms Regulations) in US
- Classified data requires on-premises deployment

### 4.6 Total Cost of Ownership (TCO) Analysis

The TCO for Tier 3 includes:

$$
\text{TCO}_3 = C
