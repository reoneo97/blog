---
title: "Showcasing Gatsby's ML Blog Features: LaTeX, Notebooks, Code & Images"
date: "2026-03-16"
description: "A feature tour of this Gatsby portfolio site — demonstrating LaTeX math rendering, interactive Jupyter notebook embeds, syntax-highlighted code, and optimized images."
tags: ["Gatsby", "LaTeX", "Jupyter", "Portfolio"]
---

This post is a live demo of the features baked into this site. Every section below is rendered directly from Markdown — no custom page components needed.

---

## 1. LaTeX Math Rendering (KaTeX)

Inline math is wrapped in single dollar signs: the softmax function is $\sigma(z)_i = \frac{e^{z_i}}{\sum_{j=1}^{K} e^{z_j}}$.

Display math uses double dollar signs and renders on its own line:

$$
\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

The scaling factor $\frac{1}{\sqrt{d_k}}$ counteracts the large dot-product magnitudes that push softmax into regions with vanishingly small gradients.

The cross-entropy loss used during fine-tuning:

$$
\mathcal{L} = -\frac{1}{N} \sum_{i=1}^{N} \sum_{c=1}^{C} y_{ic} \log(\hat{y}_{ic})
$$

LoRA's reparameterisation of a weight matrix $W \in \mathbb{R}^{d \times k}$:

$$
W' = W_0 + \Delta W = W_0 + BA, \quad B \in \mathbb{R}^{d \times r},\; A \in \mathbb{R}^{r \times k},\; r \ll \min(d, k)
$$

---

## 2. Syntax-Highlighted Code (PrismJS)

Python and shell blocks are highlighted automatically via `gatsby-remark-prismjs`.

```python
import torch
import torch.nn.functional as F

def scaled_dot_product_attention(Q, K, V, mask=None):
    """
    Q, K, V: (batch, heads, seq_len, d_k)
    """
    d_k = Q.size(-1)
    scores = torch.matmul(Q, K.transpose(-2, -1)) / d_k ** 0.5  # (B, H, T, T)

    if mask is not None:
        scores = scores.masked_fill(mask == 0, float("-inf"))

    weights = F.softmax(scores, dim=-1)
    return torch.matmul(weights, V), weights
```

Training a LoRA-adapted model in a few lines:

```python
from peft import LoraConfig, get_peft_model
from transformers import AutoModelForSequenceClassification, Trainer, TrainingArguments

base = AutoModelForSequenceClassification.from_pretrained("bert-base-uncased", num_labels=5)
config = LoraConfig(r=8, lora_alpha=16, target_modules=["query", "value"], lora_dropout=0.1)
model = get_peft_model(base, config)

args = TrainingArguments(output_dir="./out", num_train_epochs=3, per_device_train_batch_size=16)
Trainer(model=model, args=args, train_dataset=train_ds, eval_dataset=eval_ds).train()
```

Shell output from a training run:

```bash
$ python train.py --model bert-base-uncased --lora-r 8
Epoch 1/3 | loss: 0.4821 | val_f1: 0.8312
Epoch 2/3 | loss: 0.3104 | val_f1: 0.8891
Epoch 3/3 | loss: 0.2570 | val_f1: 0.9134
Saved best checkpoint → ./out/checkpoint-epoch3
```

---

## 3. Interactive Jupyter Notebook Embed (Binder)

The iframe below loads a live Jupyter environment via [Binder](https://mybinder.org) — you can **run and edit cells directly in your browser** without installing anything. It spins up a real kernel on demand (may take ~30–60 s on first load).

<div style="position: relative; padding-bottom: 75%; height: 0; overflow: hidden; border: 1px solid #e0e0e0; border-radius: 6px; margin: 1.5rem 0;">
  <iframe
    src="https://nbviewer.org/github/fastai/fastbook/blob/master/04_mnist_basics.ipynb"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"
    title="MNIST Basics — fastai"
    loading="lazy"
    allowfullscreen
  ></iframe>
</div>

> **Note:** The embed above uses [nbviewer](https://nbviewer.org) for a read-only rendered view. To get a fully interactive session where you can run cells, open the notebook on Binder:
>
> [![Launch on Binder](https://mybinder.org/badge_logo.svg)](https://mybinder.org/v2/gh/fastai/fastbook/HEAD?filepath=04_mnist_basics.ipynb)

For your own notebooks, replace the GitHub path in the nbviewer URL and Binder badge with your repository.

---

## 4. Responsive Images (gatsby-plugin-image)

Images co-located in the post folder are automatically optimised — resized, converted to WebP, lazy-loaded, and displayed with a blur-up placeholder. Just drop a file in this folder and reference it:

```markdown
![Attention heatmap](./attention-heatmap.png)
```

`gatsby-remark-images` handles the rest at build time: no manual resizing, no `srcset` boilerplate.

---

## 5. Frontmatter Metadata

Every post declares structured metadata at the top:

```yaml
title: "..."
date: "2026-03-16"
description: "..."
tags: ["Gatsby", "LaTeX", "Jupyter", "Portfolio"]
```

The GraphQL data layer makes this queryable across all posts — useful for tag pages, related-post sidebars, or an RSS feed.

---

## Summary

| Feature | Plugin / Mechanism |
|---|---|
| LaTeX (inline + display) | `gatsby-remark-katex` + `katex` CSS |
| Syntax highlighting | `gatsby-remark-prismjs` |
| Optimised images | `gatsby-remark-images` + `gatsby-plugin-image` |
| Interactive notebooks | Binder iframe (raw HTML in Markdown) |
| Static notebook view | nbviewer iframe |
| Structured metadata | Frontmatter + GraphQL |

All of this is driven by plain Markdown files — no CMS, no database.
