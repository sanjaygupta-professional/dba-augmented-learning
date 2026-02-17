---
lecture: lecture-01
topic: Generative vs Discriminative Models: Fundamental Distinctions
perspective: AI Researcher
generated: 2026-02-16
---

# Generative vs Discriminative Models: Fundamental Distinctions

**Perspective:** AI Researcher

---

# Generative vs Discriminative Models: Fundamental Distinctions

## 1. Mathematical Foundations and Problem Formulation

### 1.1 Core Probabilistic Framework

The fundamental distinction between generative and discriminative models lies in their probabilistic objectives and the portions of the joint distribution they model.

**Discriminative Models** directly model the conditional probability:

$$P(Y|X; \theta)$$

where $X \in \mathcal{X}$ represents the input features, $Y \in \mathcal{Y}$ represents the target labels, and $\theta$ parametrizes the model. The goal is to learn a decision boundary that separates classes in feature space without modeling the underlying data distribution.

**Generative Models** model the joint probability distribution:

$$P(X, Y; \theta) = P(Y; \theta) P(X|Y; \theta)$$

or in the unsupervised case, simply $P(X; \theta)$. This allows inference through Bayes' rule:

$$P(Y|X) = \frac{P(X|Y)P(Y)}{P(X)} = \frac{P(X|Y)P(Y)}{\sum_{y \in \mathcal{Y}} P(X|y)P(y)}$$

### 1.2 Theoretical Justification

Ng & Jordan (2002) provided seminal analysis comparing generative and discriminative classifiers, showing that:

1. **Asymptotic Efficiency**: Discriminative models achieve lower asymptotic error given infinite data, as they directly optimize the classification objective without wasting capacity modeling $P(X|Y)$
2. **Sample Complexity**: Generative models can achieve lower error with finite samples due to stronger modeling assumptions
3. **Convergence Rates**: For paired Gaussian generative/logistic discriminative models, generative approaches converge at rate $O(\log n / n)$ while discriminative converge at $O(1/n)$

The choice depends critically on whether the generative assumptions (e.g., conditional independence in Naive Bayes) hold approximately.

## 2. Discriminative Models: Architecture and Training

### 2.1 Classical Discriminative Approaches

#### 2.1.1 Logistic Regression

The prototypical discriminative model uses the logistic function to model class probabilities:

$$P(Y=1|X; w, b) = \sigma(w^T X + b) = \frac{1}{1 + e^{-(w^T X + b)}}$$

**Training Objective** (Maximum Conditional Likelihood):

$$\mathcal{L}(w, b) = -\sum_{i=1}^{n} \left[y_i \log \sigma(w^T x_i + b) + (1-y_i) \log(1 - \sigma(w^T x_i + b))\right]$$

This is convex, enabling efficient optimization via gradient descent or quasi-Newton methods (L-BFGS).

**Key Design Choice**: Why the logistic function? It emerges naturally from exponential family distributions (Berger, 1985) and ensures outputs in $(0,1)$ while maintaining differentiability. The log-odds are linear: $\log \frac{P(Y=1|X)}{P(Y=0|X)} = w^T X + b$.

#### 2.1.2 Support Vector Machines

SVMs (Cortes & Vapnik, 1995) learn the maximum-margin hyperplane:

$$\min_{w, b, \xi} \frac{1}{2}\|w\|^2 + C\sum_{i=1}^{n} \xi_i$$

subject to:
$$y_i(w^T x_i + b) \geq 1 - \xi_i, \quad \xi_i \geq 0$$

**Dual Formulation**:

$$\max_{\alpha} \sum_{i=1}^{n} \alpha_i - \frac{1}{2}\sum_{i,j} \alpha_i \alpha_j y_i y_j \langle x_i, x_j \rangle$$

subject to: $0 \leq \alpha_i \leq C$ and $\sum_i \alpha_i y_i = 0$

**Kernel Trick**: Replace $\langle x_i, x_j \rangle$ with $k(x_i, x_j)$ to implicitly map to high-dimensional spaces:
- RBF: $k(x, x') = e^{-\gamma \|x - x'\|^2}$
- Polynomial: $k(x, x') = (\langle x, x' \rangle + r)^d$

**Why SVMs succeeded historically**: 
1. Convex optimization problem (global optimum guaranteed)
2. Kernel methods enable non-linear boundaries without explicit feature engineering
3. Theoretical guarantees via VC-dimension and structural risk minimization
4. Sparse solutions (only support vectors matter)

However, SVMs fell out of favor for large-scale problems due to:
- $O(n^2)$ to $O(n^3)$ training complexity
- Difficulty with multi-class extension (one-vs-all, one-vs-one heuristics)
- No probabilistic outputs without Platt scaling
- Surpassed by deep learning on high-dimensional data (images, text)

### 2.2 Deep Discriminative Models

#### 2.2.1 Convolutional Neural Networks

CNNs (LeCun et al., 1989, refined by Krizhevsky et al., 2012) leverage spatial structure:

**Forward Pass** for a convolutional layer:

$$Z^{[l]} = W^{[l]} * A^{[l-1]} + b^{[l]}$$
$$A^{[l]} = g(Z^{[l]})$$

where $*$ denotes convolution, $g$ is activation (ReLU: $\max(0, z)$ dominates).

**Key Architectural Innovations**:

1. **Weight Sharing**: Convolution kernel parameters are shared across spatial locations, providing translation equivariance and reducing parameters from $O(n^2)$ to $O(k^2)$ where $k \ll n$

2. **Pooling**: Max or average pooling introduces local translation invariance:
   $$A^{pool}_{i,j} = \max_{(p,q) \in R_{i,j}} A_{p,q}$$

3. **Hierarchical Features**: Early layers learn edge detectors, middle layers learn textures, deep layers learn object parts (Zeiler & Fergus, 2014)

**Training via Backpropagation**:

For cross-entropy loss $\mathcal{L} = -\sum_c y_c \log \hat{y}_c$:

$$\frac{\partial \mathcal{L}}{\partial W^{[l]}} = \frac{\partial \mathcal{L}}{\partial Z^{[l]}} * (A^{[l-1]})^T$$

Modern optimizers (Adam, Kingma & Ba, 2015) adaptively adjust learning rates:

$$m_t = \beta_1 m_{t-1} + (1-\beta_1) g_t$$
$$v_t = \beta_2 v_{t-1} + (1-\beta_2) g_t^2$$
$$\theta_{t+1} = \theta_t - \frac{\eta}{\sqrt{\hat{v}_t} + \epsilon} \hat{m}_t$$

**Architecture Evolution**:
- **AlexNet** (2012): 8 layers, ReLU, dropout, data augmentation
- **VGG** (2014): Deeper (19 layers), smaller filters (3×3)
- **ResNet** (He et al., 2016): Skip connections enabling 152+ layers:
  $$A^{[l+1]} = g(W^{[l]} A^{[l]} + A^{[l]})$$
- **EfficientNet** (Tan & Le, 2019): Compound scaling of depth, width, resolution

#### 2.2.2 Recurrent Architectures

For sequential data, RNNs maintain hidden state:

$$h_t = \tanh(W_{hh} h_{t-1} + W_{xh} x_t + b_h)$$
$$y_t = W_{hy} h_t + b_y$$

**Vanishing Gradient Problem**: Gradients decay exponentially through time:

$$\frac{\partial \mathcal{L}}{\partial h_0} = \frac{\partial \mathcal{L}}{\partial h_T} \prod_{t=1}^{T} \frac{\partial h_t}{\partial h_{t-1}}$$

If $\|\frac{\partial h_t}{\partial h_{t-1}}\| < 1$, gradients vanish; if $> 1$, they explode.

**LSTM Solution** (Hochreiter & Schmidhuber, 1997):

$$f_t = \sigma(W_f [h_{t-1}, x_t] + b_f)$$ (forget gate)
$$i_t = \sigma(W_i [h_{t-1}, x_t] + b_i)$$ (input gate)
$$\tilde{C}_t = \tanh(W_C [h_{t-1}, x_t] + b_C)$$ (candidate)
$$C_t = f_t \odot C_{t-1} + i_t \odot \tilde{C}_t$$ (cell state)
$$o_t = \sigma(W_o [h_{t-1}, x_t] + b_o)$$ (output gate)
$$h_t = o_t \odot \tanh(C_t)$$

The cell state $C_t$ provides a "highway" for gradients, mitigating vanishing gradients.

**Attention Mechanism** (Bahdanau et al., 2015) further improved sequence modeling:

$$\alpha_{t,s} = \frac{\exp(e_{t,s})}{\sum_{s'=1}^{S} \exp(e_{t,s'})}$$
$$e_{t,s} = a(h_t, h_s^{enc})$$ (attention scores)
$$c_t = \sum_{s=1}^{S} \alpha_{t,s} h_s^{enc}$$ (context vector)

This enabled the model to focus on relevant input positions, crucial for long sequences.

**Transformer Revolution** (Vaswani et al., 2017) replaced recurrence entirely with self-attention, but the original Transformer encoder for classification remains discriminative—it maps input sequence $X$ to class probabilities $P(Y|X)$ without modeling $P(X)$.

### 2.3 Discriminative Training Dynamics

#### 2.3.1 Loss Functions and Their Geometric Interpretation

**Cross-Entropy vs. Hinge Loss**:

Cross-entropy: $\mathcal{L}_{CE} = -\log P(y|x)$ encourages confident correct predictions (unbounded)

Hinge: $\mathcal{L}_{hinge} = \max(0, 1 - y \cdot f(x))$ only cares about margin (bounded)

**Focal Loss** (Lin et al., 2017) addresses class imbalance:

$$\mathcal{L}_{focal} = -(1-p_t)^\gamma \log p_t$$

where $p_t = P(y_t|x)$. The $(1-p_t)^\gamma$ term down-weights easy examples, focusing on hard negatives.

#### 2.3.2 Regularization Strategies

**Weight Decay** ($L_2$ regularization):
$$\mathcal{L}_{total} = \mathcal{L}_{task} + \frac{\lambda}{2}\|\theta\|^2$$

Equivalent to MAP estimation with Gaussian prior: $P(\theta) \propto e^{-\frac{\lambda}{2}\|\theta\|^2}$

**Dropout** (Srivastava et al., 2014):
During training, randomly zero neurons with probability $p$:

$$\tilde{h} = m \odot h, \quad m \sim \text{Bernoulli}(1-p)$$

At test time, scale: $h_{test} = (1-p) h$

Interpretation: Approximate ensemble of $2^n$ networks, Bayesian approximation (Gal & Ghahramani, 2016)

**Batch Normalization** (Ioffe & Szegedy, 2015):

$$\hat{x} = \frac{x - \mu_B}{\sqrt{\sigma_B^2 + \epsilon}}$$
$$y = \gamma \hat{x} + \beta$$

Benefits: Reduces internal covariate shift, enables higher learning rates, acts as regularizer

#### 2.3.3 Optimization Landscape

**Loss Surface Geometry**: Modern deep discriminative models exhibit complex non-convex landscapes. Key findings:

1. **Mode Connectivity** (Garipov et al., 2018): Different local minima often connect via low-loss paths
2. **Lottery Ticket Hypothesis** (Frankle & Carbin, 2019): Sparse subnetworks exist that train to comparable accuracy
3. **Neural Tangent Kernels** (Jacot et al., 2018): Infinite-width networks behave like kernel methods, training dynamics become linear

**Scaling Laws** (Kaplan et al., 2020): For discriminative models, test loss follows power laws:

$$L(N, D) = \left(\frac{N_c}{N}\right)^{\alpha_N} + \left(\frac{D_c}{D}\right)^{\alpha_D}$$

where $N$ is parameters, $D$ is dataset size, typically $\alpha_N \approx 0.076$, $\alpha_D \approx 0.095$ for language models.

## 3. Generative Models: Architecture and Training

### 3.1 Classical Generative Approaches

#### 3.1.1 Naive Bayes

The quintessential simple generative classifier assumes conditional independence:

$$P(X|Y) = \prod_{j=1}^{d} P(X_j|Y)$$

For classification:

$$\hat{y} = \arg\max_{y} P(Y=y) \prod_{j=1}^{d} P(X_j|Y=y)$$

**Why "Naive"?** The independence assumption is almost always violated (e.g., words in documents are correlated), yet the model often works due to:

1. **Robust to Violations**: Even with dependencies, the ranking of class probabilities may be preserved (Domingos & Pazzani, 1997)
2. **Low Variance**: Fewer parameters mean more reliable estimates with limited data
3. **Bias-Variance Tradeoff**: Increased bias from wrong assumptions offset by reduced variance

**Variants**:
- **Gaussian NB**: $P(X_j|Y) = \mathcal{N}(\mu_{jy}, \sigma_{jy}^2)$
- **Multinomial NB**: $P(X|Y) = \text{Mult}(\vec{p}_y, n)$ for count data
- **Bernoulli NB**: Binary features

**Parameter Estimation** (MLE with Laplace smoothing):

$$\hat{P}(X_j=v|Y=c) = \frac{\text{count}(X_j=v, Y=c) + \alpha}{\text{count}(Y=c) + \alpha |V|}$$

#### 3.1.2 Hidden Markov Models

HMMs model sequential data with latent states:

$$P(X, Z) = P(Z_1) \prod_{t=2}^{T} P(Z_t|Z_{t-1}) \prod_{t=1}^{T} P(X_t|Z_t)$$

where $Z$ are hidden states, $X$ are observations.

**Three Fundamental Problems**:

1. **Evaluation**: Compute $P(X|\lambda)$ via Forward algorithm:
   $$\alpha_t(i) = P(X_1, \ldots, X_t, Z_t=i|\lambda)$$
   $$\alpha_t(j) = \left[\sum_{i=1}^{N} \alpha_{t-1}(i) a_{ij}\right] b_j(X_t)$$
   Complexity
