/*
 * data.js — all question data for the Revision Console.
 * Edit THIS file to add or change questions; the engine in app.js
 * picks these globals up automatically (data.js loads before app.js).
 *
 * Per-module quizzes : QUESTIONS, QUESTIONS2 ... QUESTIONS5
 * Question bank      : BANK_MCQ, BANK_MSQ, BANK_DESC, BANK_CODE
 *
 * Question shapes:
 *   single  : {type:'single',  q, opts:[...], a:<index>,   why}
 *   multi   : {type:'multi',   q, opts:[...], a:[indices], why}
 *   formula : {type:'formula', q, opts:[...], a:<index>,   why}
 *   descriptive : {type:'descriptive', q, answer}      // answer may contain HTML
 *   coding      : {type:'coding', mode:'fib'|'write', q, starter?, answer}
 *
 * RULE: keep the LONGEST option a wrong/distractor option, never the answer.
 */

/* letter labels for options */
const LETTERS=["A","B","C","D","E"];

/* ---------- Module 1 ---------- */
const QUESTIONS = [
{
  q:"What is the fundamental limitation of classical machine learning when handling complex data such as images?",
  opts:[
    "It cannot store images in memory because they are too large",
    "It relies on manually hand-designed features that cannot capture all real-world variations (rotation, scale, lighting), and assumes you already know which features matter",
    "It runs only on CPUs and never on GPUs",
    "It can only process text, never numeric data"
  ],
  a:1,
  why:"Classical ML depends on feature engineering — a human designs the features and implicitly assumes they already know which ones matter. Hand-crafted features simply can't cover every variation in image data."
},
{
  q:"The Universal Approximation Theorem essentially guarantees that:",
  opts:[
    "Deeper networks are always more accurate than shallow ones",
    "A neural network with a sufficient number of neurons can approximate any continuous function",
    "Any network will converge in under 100 epochs",
    "Neural networks never overfit"
  ],
  a:1,
  why:"The theorem says enough neurons let a network approximate any continuous function — which is why a network can learn the right input→output mapping (and thus the right features) on its own."
},
{
  q:"How does deep learning differ from classical ML in its treatment of features?",
  opts:[
    "It requires even more manual feature engineering than classical ML",
    "It ignores features entirely and only memorises data",
    "It automates feature learning — raw data is fed directly into the network, which discovers the important features itself",
    "It only works on pre-extracted hand-crafted features"
  ],
  a:2,
  why:"Deep learning's key advantage is automatic feature learning: data goes straight in and the network figures out what matters, removing the manual feature-engineering step."
},
{
  q:"In a deep neural network processing images, which statement about the layer hierarchy is correct?",
  opts:[
    "Early layers detect simple patterns like edges and corners, while later layers identify complex structures like faces and objects",
    "Every layer detects the exact same features",
    "Early layers detect whole faces, later layers detect single edges",
    "Only the final layer extracts any features at all"
  ],
  a:0,
  why:"Features are built hierarchically: edges/corners early → shapes/parts → whole objects/faces later. Depth is what turns pixels into meaning."
},
{
  q:"Match the architecture to its origin and signature trait. Which option is fully correct?",
  opts:[
    "VGG-16 (Google, residual connections)",
    "ResNet (Oxford, smaller receptive fields)",
    "Inception V3 (Microsoft, very deep skip connections)",
    "VGG-16 → Oxford (simplicity, small receptive fields); Inception V3 → Google (efficient, complex); ResNet → Microsoft (residual connections, very deep)"
  ],
  a:3,
  why:"VGG-16 = Oxford, simple with small receptive fields. Inception V3 = Google, complex but efficient. ResNet = Microsoft, residual/skip connections enabling very deep networks."
},
{
  q:"What makes ResNet able to train very deep networks successfully?",
  opts:[
    "It uses only two layers total",
    "It removes all activation functions",
    "Its residual (skip) connections let signals bypass layers, easing the training of very deep networks",
    "It never uses any convolution"
  ],
  a:2,
  why:"Residual/skip connections are ResNet's signature — they allow information to skip ahead, which makes optimisation of very deep stacks feasible."
},
{
  q:"Why is understanding the underlying mathematics (activation functions, dropout, batch normalization) emphasized?",
  opts:[
    "Because it is required only for passing exams, never in practice",
    "Because it is what enables you to actually design and improve models, and both interviews and real AI work demand a strong theoretical foundation",
    "Because code execution alone is sufficient for any AI role",
    "Because the math has no effect on model performance"
  ],
  a:1,
  why:"Theory lets you design and improve models rather than blindly running code — and it's heavily tested in interviews and needed in real work."
},
{
  q:"Which best describes transfer learning?",
  opts:[
    "Training a brand-new model from scratch for every single task",
    "Copying data between two hard drives",
    "Reusing knowledge from a model trained in one domain and fine-tuning it for a specific task (e.g. medical imaging) without starting from scratch",
    "Deleting a model after one use"
  ],
  a:2,
  why:"Transfer learning reuses a pre-trained model's knowledge and fine-tunes it for a new, specific task — avoiding the cost of training from scratch."
},
{
  q:"Which statements about CNNs are correct?",
  opts:[
    "They are designed for spatial data and focus on nearby-pixel relationships",
    "Their convolutional layers reduce dimensionality while preserving spatial hierarchies",
    "They are well suited to image data",
    "All of the above"
  ],
  a:3,
  why:"All three hold: CNNs target spatial data, exploit local (nearby-pixel) relationships, and their conv layers cut dimensionality while keeping spatial structure — making them ideal for images."
},
{
  q:"For sequence-based tasks like language translation or audio/time-series, which models are most appropriate?",
  opts:[
    "Plain CNNs only",
    "RNNs and LSTMs, which are tailored for sequence data where order matters",
    "VGG-16 and ResNet",
    "Only linear regression"
  ],
  a:1,
  why:"RNNs and LSTMs are built for sequences (language, audio, time-series) where the order of elements carries meaning."
},
{
  q:"What is the core mechanism that makes Transformers so effective at understanding context?",
  opts:[
    "Residual connections borrowed from ResNet",
    "Pooling layers from CNNs",
    "Self-attention, which lets the model focus on the essential parts of an input sequence",
    "Manual feature engineering"
  ],
  a:2,
  why:"Self-attention is the breakthrough: it lets a Transformer weigh and focus on the most relevant parts of a sequence, dramatically improving contextual understanding."
},
{
  q:"In real-world practice, why do practitioners usually NOT train neural networks from scratch?",
  opts:[
    "Because pre-trained models are illegal to use",
    "Because full training is complex and expensive, so they take pre-trained models and fine-tune them instead",
    "Because networks can't be trained more than once",
    "Because from-scratch training always gives worse math"
  ],
  a:1,
  why:"Full training is costly and complex, so practitioners fine-tune existing pre-trained models for their specific task."
}
];

/* ---------- Module 2 ---------- */
const QUESTIONS2 = [
{
  type:'single',
  q:"In the classical ML pipeline (Raw Data → Features → Model → Prediction), which stage does the lecture call the bottleneck?",
  opts:[
    "The stage where raw data is first gathered and stored before anything else happens",
    "Hand-crafted feature design",
    "The trained model's final prediction step",
    "The decision of which specific machine-learning algorithm to deploy in production"
  ],
  a:1,
  why:"The hand-crafted feature stage is the bottleneck: model quality is bounded by feature quality, design needs domain expertise + months of iteration, and every new task restarts the pipeline."
},
{
  type:'single',
  q:"Cybenko's (1989) UAT says a single-hidden-layer network can approximate any continuous function on a compact subset of ℝⁿ. What is the practical 'catch'?",
  opts:[
    "It may need a very large number of neurons",
    "It only holds for strictly linear target functions",
    "It also hands you the exact training procedure required to reach that approximation in practice",
    "It guarantees the trained network will generalize flawlessly to data outside the training set"
  ],
  a:0,
  why:"The theorem guarantees existence of a good approximation but says nothing about how many neurons you'll need (possibly astronomically many), how to train, how to generalize, or how to pick the architecture."
},
{
  type:'multi',
  q:"Which of the following are limitations of hand-crafted features stated in the lecture? (select all that apply)",
  opts:[
    "They often break when an object is shifted or rotated",
    "Each new domain (medical, satellite, audio) needs entirely new features",
    "They transfer perfectly and unchanged across every new task and domain, so one feature set always works everywhere with no extra effort",
    "Features designed for one task don't transfer to another"
  ],
  a:[0,1,3],
  why:"Brittleness to shift/rotation, needing new features per domain, and non-transfer across tasks are all listed. Option C is the opposite of what the slides say — features do NOT transfer."
},
{
  type:'multi',
  q:"Which three ingredients does the lecture credit for the 2012 AlexNet breakthrough? (select all that apply)",
  opts:[
    "Large labelled data (ImageNet)",
    "GPU compute",
    "Training ideas like ReLU and Dropout",
    "A newly proved theorem guaranteeing that deep networks are mathematically certain to converge"
  ],
  a:[0,1,2],
  why:"Data (ImageNet, 1.2M images), Compute (GPUs, 10–50× faster), and Ideas (ReLU, Dropout, augmentation) were the three enablers. There is no convergence-guarantee theorem — option D is invented."
},
{
  type:'multi',
  q:"According to the rule-of-thumb and 'when classical ML still wins' slides, which statements are correct? (select all that apply)",
  opts:[
    "Deep learning tends to win with large amounts of unstructured data",
    "On small structured/tabular data, classical ML (e.g. XGBoost) usually wins",
    "When interpretability is legally required, classical ML is often preferred",
    "Deep learning is always the single best choice for every problem regardless of the data size, the data type, or how little compute you happen to have available"
  ],
  a:[0,1,2],
  why:"DL wins on large unstructured data; classical ML wins on small tabular data, when interpretability is required, or when compute is limited. 'Always best' (D) directly contradicts the bottom line: choose the right tool."
},
{
  type:'formula',
  q:"In ILSVRC the year AlexNet won, top-5 error fell from 26.2% to 16.4%. What is the approximate absolute drop?",
  opts:[
    "≈ 10 percentage points",
    "≈ 26 percentage points",
    "≈ 42 percentage points",
    "About a 16-point increase relative to the previous year's best entry"
  ],
  a:0,
  why:"26.2 − 16.4 = 9.8 ≈ 10 percentage points — the famous ~10-point leap in a single year."
},
{
  type:'formula',
  q:"From the learned-features table, how many percentage points are gained by switching from raw pixels + logistic regression (31%) to VGG features + logistic regression (84%), with the model unchanged?",
  opts:[
    "53 percentage points",
    "11 percentage points",
    "42 percentage points",
    "About 115 points once you also stack the random-forest result on top of it"
  ],
  a:0,
  why:"84 − 31 = 53 percentage points, from better features alone (same model, same data). That's the core demonstration of representation learning."
}
];

/* ---------- Module 3 ---------- */
const QUESTIONS3 = [
{
  type:'single',
  q:"What is the precise relationship between a single neuron with sigmoid activation and logistic regression?",
  opts:[
    "They are the same model",
    "The neuron uses ReLU whereas logistic regression uses a sigmoid",
    "Logistic regression has no weights, unlike the neuron",
    "A single neuron is strictly more powerful and can model curved boundaries logistic regression cannot"
  ],
  a:0,
  why:"Both compute ŷ = σ(wᵀx + b). A single neuron with sigmoid activation IS logistic regression — neural networks just generalize this by stacking many such units."
},
{
  type:'single',
  q:"Why can't a single neuron solve the XOR problem?",
  opts:[
    "XOR data is not linearly separable",
    "XOR needs more than two input features to be defined at all",
    "The sigmoid activation cannot output any value between 0 and 1",
    "A single neuron has neither weights nor a bias, so it cannot make any decision whatsoever"
  ],
  a:0,
  why:"A single neuron draws one straight line (hyperplane). The XOR classes are interleaved diagonally, so no single line separates them — it is not linearly separable."
},
{
  type:'multi',
  q:"From the activation-function comparison, which statements are TRUE? (select all that apply)",
  opts:[
    "Sigmoid outputs lie in (0, 1)",
    "Tanh is zero-centered",
    "ReLU can suffer from the 'dead neuron' problem",
    "LeakyReLU outputs are bounded strictly between 0 and 1"
  ],
  a:[0,1,2],
  why:"Sigmoid → (0,1); tanh is zero-centered → (−1,1); ReLU has the dead-neuron issue. LeakyReLU's range is (−∞, ∞), so D is false."
},
{
  type:'multi',
  q:"Which are valid reasons the lecture gives for preferring ReLU over sigmoid in hidden layers? (select all that apply)",
  opts:[
    "Its gradient is 1 for z > 0, avoiding the vanishing-gradient problem",
    "It is computationally cheap — just a comparison",
    "It converges faster in deep networks",
    "Its outputs are always negative, which the lecture says speeds up training"
  ],
  a:[0,1,2],
  why:"ReLU avoids vanishing gradients (gradient 1 for z>0), is cheap, and converges faster. ReLU outputs are zero or positive — never 'always negative' — so D is false."
},
{
  type:'multi',
  q:"Which statements about MLP architecture design match the lecture? (select all that apply)",
  opts:[
    "Start with 1–2 hidden layers and add more only if underfitting",
    "Neuron counts are often powers of 2 (32, 64, 128, 256) for GPU efficiency",
    "Softmax is recommended for multi-class output",
    "There is a proven magic formula that always yields the optimal architecture"
  ],
  a:[0,1,2],
  why:"1–2 layers to start, powers-of-2 widths, and softmax for multi-class are all recommended. The slides explicitly say there is NO magic formula — design is empirical, so D is false."
},
{
  type:'formula',
  q:"Forward pass: input [1, 2], hidden weights w = [0.5, 0.3], bias 0. What is the pre-activation z₁ = 0.5(1) + 0.3(2) + 0?",
  opts:[
    "1.1",
    "0.8",
    "1.6",
    "2.0"
  ],
  a:0,
  why:"z₁ = 0.5×1 + 0.3×2 + 0 = 0.5 + 0.6 = 1.1, then ReLU(1.1) = 1.1."
},
{
  type:'formula',
  q:"Two linear layers h = W₁x + b₁ then y = W₂h + b₂ collapse to one layer y = W′x + b′. What is W′?",
  opts:[
    "W₂W₁",
    "W₁ + W₂",
    "W₁W₂ + b₁",
    "The product W₂W₁ with the combined bias term W₂b₁ + b₂ folded into the weight matrix"
  ],
  a:0,
  why:"Substituting gives y = (W₂W₁)x + (W₂b₁ + b₂). The combined weight is W′ = W₂W₁; the bias W₂b₁ + b₂ is separate, so D wrongly mixes weight and bias."
}
];

/* ---------- Module 4 (Regularization) ---------- */
const QUESTIONS4 = [
{
  type:'single',
  q:"Why is overfitting described as the 'default behavior' of deep networks?",
  opts:[
    "They have far more parameters than training samples, giving enough capacity to memorize every example",
    "GPUs introduce rounding errors that force the model to memorize",
    "They always use the wrong loss function unless told otherwise",
    "Because the optimizer is mathematically guaranteed to find a global minimum that stores the entire training set inside the network's bias terms"
  ],
  a:0,
  why:"With parameters ≫ data (e.g. ResNet-18 has ~220 params per CIFAR-10 sample), the network has enough free capacity to fit each example individually — so memorization happens unless regularization holds it back."
},
{
  type:'single',
  q:"What did Zhang et al. (2017) demonstrate by randomly shuffling ALL the labels in CIFAR-10?",
  opts:[
    "A standard deep network still reached zero training loss — it can memorize pure noise",
    "The network refused to train and crashed",
    "Accuracy improved because the randomness acted as regularization",
    "Training became impossible because shuffling labels makes the cross-entropy loss mathematically undefined for every mini-batch"
  ],
  a:0,
  why:"With no pattern left to learn, the net still hit zero training loss — proving it memorizes. If it can memorize noise, it can memorize the real data plus its noise, which is why regularization is needed."
},
{
  type:'multi',
  q:"Which statements about dropout are correct? (select all that apply)",
  opts:[
    "At test time all neurons are active — dropout is training-only",
    "It prevents co-adaptation by forcing each feature to be independently useful",
    "It behaves like an ensemble of exponentially many sub-networks",
    "Survivors are scaled by p so that dropped neurons contribute extra weight to the running mean used during every evaluation forward pass"
  ],
  a:[0,1,2],
  why:"Dropout is active only in training; it stops neurons relying on specific others (co-adaptation) and averages 2ⁿ sub-networks. Survivors are scaled by 1/(1−p) during training, not by p at evaluation — so D is false."
},
{
  type:'multi',
  q:"Which statements about L2 / weight decay are correct? (select all that apply)",
  opts:[
    "In SGD, weight decay and the L2 penalty are mathematically equivalent",
    "In Adam they are NOT equivalent, so AdamW (decoupled decay) is preferred",
    "A larger λ pushes weights more aggressively toward zero and can cause underfitting",
    "The L2 penalty actually rewards a few very large weights, because concentrating all capacity in one feature minimizes the squared-norm term better than spreading it out"
  ],
  a:[0,1,2],
  why:"SGD makes decay ≡ L2; Adam's adaptive scaling breaks that, hence AdamW; large λ → underfitting. D is backwards — the squared penalty punishes large weights and rewards spreading capacity out."
},
{
  type:'multi',
  q:"Which pieces of the recommended regularization workflow match the lecture? (select all that apply)",
  opts:[
    "Data augmentation should be the first thing you try when overfitting",
    "Augmentations must be label-preserving",
    "Early stopping needs essentially no extra hyperparameters beyond 'patience'",
    "You should always reach for dropout before augmentation or weight decay because dropout is the single simplest change you can possibly make to any training pipeline"
  ],
  a:[0,1,2],
  why:"Augment first (free, almost always helps), keep it label-preserving, and early stopping is nearly free. The rule of thumb is the opposite of D — try steps 1–3 BEFORE dropout, which adds training complexity."
},
{
  type:'formula',
  q:"With dropout probability p = 0.5, by what factor are the surviving neurons scaled during training (inverted dropout)?",
  opts:[
    "2",
    "0.5",
    "1.5",
    "It depends on the batch size and is recomputed each epoch from the running statistics"
  ],
  a:0,
  why:"Scale = 1/(1−p) = 1/(1−0.5) = 1/0.5 = 2. Doubling the survivors restores the expected output magnitude, so inference needs no scaling."
},
{
  type:'formula',
  q:"Weight decay in SGD multiplies each weight by (1 − ηλ) before the gradient step. With η = 0.01 and λ = 0.1, what is that factor?",
  opts:[
    "0.999",
    "0.99",
    "0.1",
    "1.001, because the decay term is added to the original weight rather than subtracted from it"
  ],
  a:0,
  why:"(1 − ηλ) = 1 − (0.01)(0.1) = 1 − 0.001 = 0.999 — a number slightly less than 1, so weights shrink toward zero each step."
}
];

/* ---------- Module 5 (Init / Norm / Debug) ---------- */
const QUESTIONS5 = [
{
  type:'single',
  q:"Why does He (Kaiming) initialization use Var(w) = 2/n_in instead of 1/n_in?",
  opts:[
    "To compensate for ReLU zeroing about half the activations, which would otherwise halve the variance each layer",
    "Because tanh saturates and needs double the spread",
    "To make the weights larger so that training is always faster",
    "Because the backward pass requires exactly twice the forward-pass variance for every symmetric activation function regardless of how wide each layer is"
  ],
  a:0,
  why:"ReLU sets negatives to zero, killing ~half the activations and halving variance per layer. Doubling Var(w) to 2/n_in cancels that 'halving effect', keeping activations stable across many ReLU layers."
},
{
  type:'single',
  q:"Between vanishing and exploding gradients, which does the lecture call the more dangerous one, and why?",
  opts:[
    "Vanishing — the loss merely plateaus without crashing, so you might not notice it",
    "Exploding, because it prints a clear NaN immediately",
    "Both are equally easy to detect in practice",
    "Neither, because modern frameworks automatically warn you whenever any gradient magnitude crosses a fixed threshold during the backward pass"
  ],
  a:0,
  why:"Exploding gradients are dramatic (loss → NaN, easy to spot). Vanishing gradients are sneaky: no crash, the loss just plateaus and only the last layers learn — so they're worse because you can miss them."
},
{
  type:'multi',
  q:"Which are genuine advantages of LayerNorm over BatchNorm? (select all that apply)",
  opts:[
    "Works with a batch size of 1",
    "Works with variable-length sequences",
    "Has the same behavior at train and test time",
    "It normalizes each feature across the entire batch, which is precisely why it couples samples and needs large batches to give stable statistics"
  ],
  a:[0,1,2],
  why:"LN normalizes each sample across its features, so it's self-contained: batch size 1, variable-length sequences, identical train/test behavior. D actually describes BatchNorm, not LayerNorm."
},
{
  type:'multi',
  q:"Which statements about BatchNorm are correct? (select all that apply)",
  opts:[
    "It normalizes per feature, column-wise across the batch",
    "At inference it uses running averages and requires model.eval()",
    "Its learnable γ and β let it undo the normalization if that's optimal",
    "Smaller batches give more accurate statistics and therefore always make training more stable and faster to converge in every situation"
  ],
  a:[0,1,2],
  why:"BN works per feature across the batch, uses running averages at test time (needs eval mode), and γ/β can recover the identity. Smaller batches give NOISIER stats (more regularization, less stability) — so D is false."
},
{
  type:'multi',
  q:"Which steps match the lecture's debugging checklist? (select all that apply)",
  opts:[
    "Step 1 is to overfit a single small batch (e.g. 8 samples) to zero loss",
    "For a k-class classifier, the initial loss should be ≈ ln(k)",
    "Gradient checking is too slow for the training loop and used only for debugging",
    "You should add the full dataset and all regularization first, and only bother checking tensor shapes or overfitting one batch if that final scaled-up run happens to fail"
  ],
  a:[0,1,2],
  why:"Overfit one batch first, expect L₀ ≈ ln(k), and keep gradient checking out of training (2 passes per parameter). D reverses the order — scaling up is Step 6, done only after steps 1–5 pass."
},
{
  type:'formula',
  q:"BatchNorm on the values [2, 4, 6, 8] (mean = 5). What is the batch variance σ²_B?",
  opts:[
    "5",
    "4",
    "20",
    "It cannot be computed until the learnable scale γ and shift β have first been applied to each value"
  ],
  a:0,
  why:"Squared deviations from the mean of 5: (−3)²+(−1)²+(1)²+(3)² = 9+1+1+9 = 20; divide by 4 → σ²_B = 5."
},
{
  type:'formula',
  q:"A 5-class classifier with random initialization should start at a cross-entropy loss of roughly which value? (use L₀ ≈ ln(k))",
  opts:[
    "≈ 1.61",
    "≈ 5.0",
    "≈ 0.2",
    "Approximately 0, because a properly initialized network already separates all five classes before any training begins"
  ],
  a:0,
  why:"At init the model guesses ≈ 1/k per class, and cross-entropy of a uniform guess is −ln(1/k) = ln(k). ln(5) ≈ 1.61. A much higher value means something is broken before training."
}
];

/* ======================= QUESTION BANK ======================= */
/* Longest option is never the correct one. MSQs mix right + wrong. */

/* Part A — MCQ (single correct) */
const BANK_MCQ = [
{type:'single',q:"A model reaches almost 0% training error while its validation loss keeps climbing. This is:",
 opts:["Overfitting","Underfitting","Vanishing gradients","A sign the model has reached the global optimum, after which extra training only improves generalization"],a:0,
 why:"Train error → 0 with rising validation loss is the textbook overfitting signature: the model is memorizing the training set instead of learning generalizable patterns."},
{type:'single',q:"ResNet-18 has ~11M parameters and CIFAR-10 has 50K images. The ~220 parameters-per-sample ratio implies:",
 opts:["The network has enough capacity to memorize every example","There are far too few parameters to learn anything","The capacity is perfectly matched to the data","Parameter count is irrelevant, since a network's tendency to memorize never depends on how many weights it has"],a:0,
 why:"11M / 50K ≈ 220 params per sample — far more capacity than needed to fit each example individually, which is why overfitting is the default behavior."},
{type:'single',q:"In Zhang et al. (2017), every CIFAR-10 label was randomly shuffled. The standard deep network then:",
 opts:["Still reached zero training loss — it memorized noise","Diverged to NaN immediately","Stayed at chance accuracy on the training set","Refused to update its weights because shuffled labels make the cross-entropy objective mathematically undefined"],a:0,
 why:"With no learnable pattern left, the net still hit zero training loss — proving deep nets can memorize pure noise, so they can certainly memorize real data plus its noise."},
{type:'single',q:"The penalty term added to the loss in L2 regularization is:",
 opts:["λ · Σ wᵢ²","λ · Σ |wᵢ|","λ · Σ wᵢ","the negative log-likelihood of the weights under a uniform prior taken across all layers of the network"],a:0,
 why:"L2 adds λ·Σwᵢ² (the squared-norm of the weights). Σ|wᵢ| would be L1; a plain Σwᵢ isn't a penalty at all since it can be made arbitrarily negative."},
{type:'single',q:"In plain SGD, weight decay multiplies each weight by which factor before subtracting the gradient step?",
 opts:["(1 − ηλ)","(1 + ηλ)","ηλ","a value adapted per-parameter from the running average of squared gradients on each step"],a:0,
 why:"The update is w ← (1 − ηλ)·w − η∇L. Since (1 − ηλ) is slightly below 1, weights shrink toward zero every step — hence 'decay'."},
{type:'single',q:"Why prefer AdamW over Adam combined with an L2 penalty?",
 opts:["In Adam the two are not equivalent; AdamW decouples the weight decay","AdamW trains faster on GPUs","AdamW removes the need to set a learning rate","AdamW automatically discovers the best regularization strength so the weight-decay value never has to be tuned"],a:0,
 why:"Adam's adaptive per-parameter scaling breaks the SGD equivalence between L2 and weight decay. AdamW applies decay directly to the weights (decoupled), restoring correct behavior."},
{type:'single',q:"With dropout probability p = 0.5, surviving neurons are scaled during training by:",
 opts:["2","0.5","1","a factor recomputed each epoch from the batch-normalization running statistics"],a:0,
 why:"Scale = 1/(1−p) = 1/0.5 = 2. Doubling the survivors keeps the expected activation magnitude the same as test time, so inference needs no rescaling."},
{type:'single',q:"At test (inference) time, standard dropout:",
 opts:["Is switched off — all neurons are active","Drops twice as many neurons","Uses p = 1.0","Keeps sampling random sub-networks so the final prediction is an average taken over many different masks"],a:0,
 why:"Standard (inverted) dropout is training-only; at test time every neuron is used and the output is deterministic. Forgetting model.eval() leaves it on and makes predictions noisy."},
{type:'single',q:"He initialization uses Var(w) = 2/n_in rather than 1/n_in mainly to:",
 opts:["Offset ReLU zeroing about half of the activations","Speed up the matrix multiplications","Match the bias of the output layer","Guarantee that the backward-pass gradients come out exactly double the forward-pass activations in every layer"],a:0,
 why:"ReLU sets negatives to zero, halving the variance per layer. Doubling Var(w) to 2/n_in compensates for that halving, keeping activations stable across many ReLU layers."},
{type:'single',q:"Which initialization scheme is designed for sigmoid / tanh activations?",
 opts:["Xavier (Glorot)","He (Kaiming)","All-zeros initialization","Orthogonal initialization rescaled by the spectral radius of the recurrent weight matrix"],a:0,
 why:"Xavier uses Var(w)=2/(n_in+n_out), balancing forward and backward variance for symmetric activations like sigmoid/tanh. He is the ReLU variant."},
{type:'single',q:"For a k-class classifier with random init, the loss at step 0 should be roughly:",
 opts:["ln(k)","k","1 / k","zero, because a correctly initialized network already separates the classes before any training"],a:0,
 why:"At init the model predicts ≈ 1/k per class; cross-entropy of a uniform guess is −ln(1/k) = ln(k). A much higher starting loss means something is broken before training."},
{type:'single',q:"Which normalization is standard inside Transformers such as BERT and GPT?",
 opts:["LayerNorm","BatchNorm","No normalization at all","BatchNorm with statistics computed over the entire dataset instead of a single mini-batch"],a:0,
 why:"Transformers use LayerNorm: it normalizes each sample across its features, so it has no batch dependency and handles variable-length sequences and batch-size-1 inference."},
{type:'single',q:"The first step of the recommended debugging checklist is to:",
 opts:["Overfit one small batch to ~zero loss","Immediately collect more data","Tune the learning rate","Scale straight up to the full dataset with all regularization and a hyperparameter search switched on"],a:0,
 why:"Step 1 is to overfit a tiny batch (e.g. 8 samples). If the model can't even memorize 8 examples, the pipeline is broken and nothing else matters yet."},
{type:'single',q:"Between vanishing and exploding gradients, which does the lecture call more dangerous, and why?",
 opts:["Vanishing — it silently stalls learning with no crash","Exploding — because it prints a clear NaN","Both are equally easy to detect","Neither, since modern optimizers automatically detect and correct any abnormal gradient magnitude during the backward pass"],a:0,
 why:"Exploding gradients announce themselves with NaN. Vanishing gradients are sneaky: no crash, the loss just plateaus and only the last layers learn — so you may not even notice."}
];

/* Part B — MSQ (select all that apply) */
const BANK_MSQ = [
{type:'multi',q:"Which statements about dropout are TRUE? (select all that apply)",
 opts:["It prevents co-adaptation between neurons","It approximates an ensemble of many sub-networks","It is active during both training and inference","During training it rescales survivors so the expected activation matches test-time magnitude","It works by permanently deleting the least-useful neurons after every epoch to gradually shrink the network"],a:[0,1,3],
 why:"A, B, D are core dropout facts. C is false — dropout is training-only. E is false — neurons are temporarily zeroed at random, never permanently pruned."},
{type:'multi',q:"Which actions would typically REDUCE overfitting? (select all that apply)",
 opts:["Data augmentation","Increasing weight decay λ","Early stopping","Lowering the dropout probability p toward 0","Training many more epochs past the validation-loss minimum so the model can average out its mistakes"],a:[0,1,2],
 why:"A, B, C all add regularization. D removes regularization (less dropping). E makes overfitting worse — training past the val-loss minimum is exactly what you want to avoid."},
{type:'multi',q:"Which statements about L2 / weight decay are TRUE? (select all that apply)",
 opts:["In SGD, the L2 penalty and weight decay are mathematically equivalent","In Adam they are equivalent as well","A large enough λ can cause underfitting","It is conceptually the same idea as Ridge regression","It rewards having a few very large weights, since concentrating capacity minimizes the squared-norm term better than spreading it out"],a:[0,2,3],
 why:"A, C, D are correct. B is the classic trap — Adam's adaptive scaling breaks the equivalence (use AdamW). E is backwards: the squared penalty punishes large weights and favors spreading capacity."},
{type:'multi',q:"Which statements about BatchNorm are TRUE? (select all that apply)",
 opts:["It normalizes each feature across the batch (column-wise)","At inference it uses running averages and requires model.eval()","Its learnable γ and β can recover the identity (undo the normalization)","Using a batch size of one is ideal, because a single clean sample gives the most accurate possible estimate of each feature's mean and variance","It adds a mild regularizing effect via noisy mini-batch statistics","Its output for one sample is completely independent of the other samples in its batch"],a:[0,1,2,4],
 why:"A, B, C, E are correct. D is false — batch size 1 can't produce a meaningful variance. F is false — BN couples samples, since each sample's normalization depends on its batch neighbors."},
{type:'multi',q:"Which are genuine ADVANTAGES of LayerNorm over BatchNorm? (select all that apply)",
 opts:["Works with a batch size of 1","Works with variable-length sequences","Identical behavior at train and test time","No coupling between samples in a batch","It normalizes every feature across the whole batch, which is what removes its dependence on any single sample"],a:[0,1,2,3],
 why:"A–D are LN advantages (it normalizes within a sample, so no batch dependency). E actually describes BatchNorm, not LayerNorm."},
{type:'multi',q:"Which statements about weight initialization are TRUE? (select all that apply)",
 opts:["He init is the modern default for ReLU networks","Xavier accounts for both the forward and backward passes","Setting every weight in a deep net to the same constant makes the gradients vanish","PyTorch's nn.Linear defaults to Kaiming (He) uniform","Good initialization mathematically guarantees convergence to a global minimum regardless of the learning rate chosen"],a:[0,1,2,3],
 why:"A–D are all stated in the deck. E is false — good init gives a reasonable starting point but never guarantees convergence; bad init guarantees failure."},
{type:'multi',q:"Which symptoms point to VANISHING (not exploding) gradients? (select all that apply)",
 opts:["Early layers show near-zero gradients","Loss plateaus without ever producing a NaN","Only the last few layers learn","Loss suddenly jumps to NaN within the first few epochs","Weights across every layer oscillate with rapidly growing magnitude until the run becomes numerically unstable"],a:[0,1,2],
 why:"A, B, C are the sneaky vanishing symptoms. D and E describe exploding gradients (NaN, wild oscillation)."},
{type:'multi',q:"Which statements about data augmentation are TRUE? (select all that apply)",
 opts:["It is usually the first thing to try when overfitting","Augmentations must be label-preserving","Vertically flipping a '6' so it reads as a '9' is a recommended way to cheaply double the size of any digit dataset","Back-translation is a text-augmentation technique","Pitch shift and time stretch are common audio augmentations"],a:[0,1,3,4],
 why:"A, B, D, E are correct. C violates the label-preserving rule — a flipped '6' becomes a '9', corrupting the label."}
];

/* Part C — Descriptive */
const BANK_DESC = [
{type:'descriptive',q:"Explain why deep networks tend to overfit by default, referencing the relationship between parameter count and dataset size (use ResNet-18 / CIFAR-10).",
 answer:"Deep nets have <b>far more parameters than training samples</b>. ResNet-18 has ~11M params for CIFAR-10's 50K images — about <b>220 parameters per sample</b>, so there is enough capacity to fit each example individually. Zhang et al. (2017) drove this home: a standard net reached zero training loss even on <b>randomly shuffled labels</b> (pure memorization). With this much capacity, memorizing the training set is the path of least resistance, so overfitting is the default — regularization is what constrains the model toward learning generalizable patterns."},
{type:'descriptive',q:"Why does inverted dropout rescale surviving activations by 1/(1−p) during training, and what bug occurs if you forget model.eval() at test time?",
 answer:"Dropping a fraction p of activations shrinks a layer's <b>expected output to (1−p)</b> of its full value. Dividing the survivors by (1−p) restores the expected magnitude, so the next layer sees the <b>same scale in training as at test time</b> (when all neurons are active). Because the correction is applied during training, inference needs no adjustment — that's the 'inverted' part. If you forget <b>model.eval()</b>, dropout stays active at test time: random neurons get zeroed on every forward pass, producing noisy, inconsistent predictions."},
{type:'descriptive',q:"Compare BatchNorm and LayerNorm: which axis does each normalize over, and why is LayerNorm preferred in Transformers?",
 answer:"<b>BatchNorm</b> normalizes each feature <b>across the batch</b> (column-wise) — it needs several samples and couples them, since one sample's normalization depends on its batch neighbors. <b>LayerNorm</b> normalizes each sample <b>across its own features</b> (row-wise) — fully self-contained. Transformers process <b>variable-length sequences with varying or tiny batch sizes</b> and need identical train/inference behavior plus batch-size-1 inference. LN has no batch dependency, so it fits perfectly, whereas BN's batch statistics would be unreliable."},
{type:'descriptive',q:"Explain the vanishing/exploding gradient problem using the fact that backprop multiplies many factors, and give one fix for each.",
 answer:"By the chain rule, ∂L/∂w₁ is a <b>product of many per-layer derivatives</b>. If each factor is &lt; 1 the product shrinks exponentially → <b>vanishing</b> (e.g. 0.9⁵⁰ ≈ 0.005); if each is &gt; 1 it blows up → <b>exploding</b> (e.g. 1.1⁵⁰ ≈ 117). Fixes — vanishing: ReLU activations, He initialization, residual/skip connections, BatchNorm. Exploding: lower the learning rate, gradient clipping, and better initialization."},
{type:'descriptive',q:"Derive the variance-preserving condition Var(w) = 1/n_in for a linear layer y = Wx, and state how Xavier and He modify it.",
 answer:"For y = Wx with independent, zero-mean weights and inputs, the variance propagates as <b>Var(y) = n_in · Var(w) · Var(x)</b>. To keep Var(y) = Var(x) (signals neither grow nor shrink), set <b>Var(w) = 1/n_in</b>. <b>Xavier (Glorot)</b> averages fan-in and fan-out to balance the forward and backward passes: Var(w) = 2/(n_in + n_out), for sigmoid/tanh. <b>He (Kaiming)</b> doubles the basic rule to offset ReLU killing half the activations: Var(w) = 2/n_in, for ReLU."},
{type:'descriptive',q:"Walk through BatchNorm on the batch [2, 4, 6, 8] with γ = 2 and β = 1. Show the mean, variance, normalized values, and final output.",
 answer:"<b>Mean</b> μ = (2+4+6+8)/4 = 5. <b>Variance</b> σ² = [(−3)²+(−1)²+(1)²+(3)²]/4 = (9+1+1+9)/4 = 5. <b>Normalize</b> x̂ = (x−5)/√5 = [−1.34, −0.45, 0.45, 1.34]. <b>Scale &amp; shift</b> y = 2·x̂ + 1 = [−1.68, 0.10, 1.90, 3.68]. This is computed independently per feature (column-wise across the batch)."},
{type:'descriptive',q:"Why do BatchNorm's learnable parameters γ and β exist, and under what setting does BN become an identity (no-op)?",
 answer:"Forcing every activation to N(0,1) can <b>discard useful information</b> — a layer might need a non-zero mean or a wider spread. <b>γ (learned scale)</b> and <b>β (learned shift)</b> let the network choose the best output distribution. If it learns <b>γ = σ_B and β = μ_B</b>, BN exactly reverses its own normalization and becomes the identity. That's why 'BN can never hurt — at worst it learns to undo itself.'"},
{type:'descriptive',q:"List the systematic debugging checklist in order, and explain the ln(k) sanity check.",
 answer:"<b>1.</b> Overfit one small batch (~8 samples) to near-zero loss — if it fails, stop. <b>2.</b> Check tensor shapes at every layer. <b>3.</b> Verify loss at init ≈ ln(k) for k classes. <b>4.</b> Gradient-check (numerical vs analytical). <b>5.</b> Overfit ~100 samples to confirm the pipeline. <b>6.</b> Scale up with full data and regularization. <b>ln(k) check:</b> at init the model outputs ≈ uniform 1/k per class, and cross-entropy of a uniform distribution is −ln(1/k) = ln(k); a starting loss far above ln(k) signals a broken data pipeline, loss function, or initialization."}
];

/* Part D — Python coding (fill-in-blank + write-from-scratch) */
const BANK_CODE = [
{type:'coding',mode:'fib',q:"Create an SGD optimizer with learning rate 0.01 and L2 weight decay of 0.01.",
 starter:"optimizer = optim.____(model.parameters(), lr=____, ____=0.01)",
 answer:"optimizer = optim.SGD(model.parameters(), lr=0.01, weight_decay=0.01)"},
{type:'coding',mode:'fib',q:"Complete the recommended Linear → BatchNorm → ReLU block. The linear layer should carry no bias (BN's β replaces it).",
 starter:"block = nn.Sequential(\n    nn.Linear(256, 128, ____=False),\n    nn.____(128),\n    nn.ReLU()\n)",
 answer:"block = nn.Sequential(\n    nn.Linear(256, 128, bias=False),\n    nn.BatchNorm1d(128),\n    nn.ReLU()\n)"},
{type:'coding',mode:'fib',q:"Apply He (Kaiming) initialization to a layer's weights and zero its bias.",
 starter:"nn.init.____(layer.weight, mode='fan_in')\nnn.init.____(layer.bias)",
 answer:"nn.init.kaiming_normal_(layer.weight, mode='fan_in')\nnn.init.zeros_(layer.bias)"},
{type:'coding',mode:'fib',q:"A model containing dropout and BatchNorm is about to be evaluated. Fill the blank so inference is correct.",
 starter:"model.____()              # disable dropout, use BN running stats\nwith torch.no_grad():\n    preds = model(x_test)",
 answer:"model.eval()              # disable dropout, use BN running stats\nwith torch.no_grad():\n    preds = model(x_test)"},
{type:'coding',mode:'write',q:"Write a PyTorch nn.Module for a 3-layer MLP (784 → 256 → 128 → 10) using ReLU, a BatchNorm after each hidden Linear layer (with bias=False on those layers), and Dropout p=0.5 on the hidden layers.",
 answer:"import torch.nn as nn\n\nclass MLP(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.net = nn.Sequential(\n            nn.Linear(784, 256, bias=False),\n            nn.BatchNorm1d(256),\n            nn.ReLU(),\n            nn.Dropout(0.5),\n\n            nn.Linear(256, 128, bias=False),\n            nn.BatchNorm1d(128),\n            nn.ReLU(),\n            nn.Dropout(0.5),\n\n            nn.Linear(128, 10)      # output logits (no BN/ReLU/dropout)\n        )\n\n    def forward(self, x):\n        return self.net(x)"},
{type:'coding',mode:'write',q:"Implement inverted dropout for a single TRAINING forward pass in NumPy. Given an activation array `a` and drop probability `p`, return the masked, rescaled activations.",
 answer:"import numpy as np\n\ndef inverted_dropout(a, p):\n    keep = 1.0 - p                              # keep probability\n    mask = (np.random.rand(*a.shape) < keep)    # True with prob keep\n    mask = mask.astype(a.dtype)\n    return a * mask / keep                      # zero drops, rescale survivors by 1/keep"},
{type:'coding',mode:'write',q:"Write an early-stopping training loop skeleton: train up to max_epochs, track the best validation loss, stop if it hasn't improved for `patience` epochs, and restore the best weights.",
 answer:"import copy\n\ndef train_with_early_stopping(model, optimizer, train_fn, val_fn,\n                              max_epochs=200, patience=10):\n    best_val = float('inf')\n    best_state = None\n    no_improve = 0\n\n    for epoch in range(max_epochs):\n        train_fn(model, optimizer)         # one epoch of training\n        val_loss = val_fn(model)           # validation loss this epoch\n\n        if val_loss < best_val:\n            best_val = val_loss\n            best_state = copy.deepcopy(model.state_dict())\n            no_improve = 0\n        else:\n            no_improve += 1\n            if no_improve >= patience:\n                break                      # stop early\n\n    if best_state is not None:\n        model.load_state_dict(best_state)  # restore best checkpoint\n    return model"},
{type:'coding',mode:'write',q:"Implement BatchNorm for a 2D input of shape (batch, features) in NumPy (training mode): per-feature mean and variance, normalize, then apply γ and β. Use eps = 1e-5.",
 answer:"import numpy as np\n\ndef batchnorm_forward(x, gamma, beta, eps=1e-5):\n    # x: (N, D) -> statistics taken per feature (axis=0)\n    mu  = x.mean(axis=0)\n    var = x.var(axis=0)\n    x_hat = (x - mu) / np.sqrt(var + eps)\n    return gamma * x_hat + beta"},
{type:'coding',mode:'write',q:"Write a numerical gradient checker using the central-difference formula. Given a scalar function `f` and a parameter array `x`, return the gradient. Use eps = 1e-5.",
 answer:"import numpy as np\n\ndef numerical_gradient(f, x, eps=1e-5):\n    grad = np.zeros_like(x, dtype=float)\n    for i in range(x.size):\n        orig = x.flat[i]\n        x.flat[i] = orig + eps\n        f_plus  = f(x)\n        x.flat[i] = orig - eps\n        f_minus = f(x)\n        x.flat[i] = orig                 # restore original value\n        grad.flat[i] = (f_plus - f_minus) / (2 * eps)\n    return grad"}
];
