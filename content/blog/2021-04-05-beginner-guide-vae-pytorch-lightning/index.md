---
title: "Beginner guide to Variational Autoencoders (VAE) with PyTorch Lightning"
date: "2021-04-05"
description: "A practical introduction to Variational Autoencoders covering the mathematical foundations, KL-Divergence regularization, and implementation in PyTorch."
tags: ["Deep Learning", "PyTorch", "VAE", "Generative Models"]
---

# Beginner guide to Variational Autoencoders (VAE) with PyTorch Lightning

This blog post is part of a mini-series that talks about the different aspects of building a PyTorch Deep Learning project using Variational Autoencoders.

> [Part 1](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-13dbc559ba4b): Mathematical Foundations and Implementation
> [Part 2](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-part-2-6b79ad697c79): Supercharge with PyTorch Lightning
> [Part 3](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-part-3-9d686d0d85d9#1921-b4c73b02c87): Convolutional VAE, Inheritance and Unit Testing
> [Part 4](https://towardsdatascience.com/building-a-vae-playground-with-streamlit-aa88a3394c04): Streamlit Web App and Deployment

The autoencoder is an unsupervised neural network architecture that aims to find lower-dimensional representations of data. In this blog post, I will be going through a simple implementation of the Variational Autoencoder, one interesting variant of the Autoencoder which allows for data generation.

> What I cannot create, I do not understand — Richard Feynmann

When I started this project I had two main goals:

**1. Practice translating mathematical concepts into code**
Using prebuilt models and commonly used Neural Network Layers can only get you so far. Translating mathematical equations into executable code is an important skill and is a really good practice when learning how to use Deep Learning Libraries. Implementing simple architectures like the VAE can go a long way in understanding the latest models fresh out of research labs!

**2. Learning PyTorch Lightning**
PyTorch Lightning has always been something that I wanted to learn for a long time. It is a really useful extension of PyTorch which greatly simplifies a lot of the processes and boilerplate code needed to train a model. Using this project as a platform to learn PyTorch Lightning helped give me the confidence to apply it to other projects in my internship.

**Variational Autoencoders and Representation Learning**

Before going through the code, we first need to understand what an autoencoder does and why it is extremely useful. Autoencoders work by learning lower-dimensional representations of data and try to use that lower-dimensional data to recreate the original data.

For this project, we will be using the MNIST dataset. Each image is 28x28 pixels wide and can be represented as a 784 dimension vector. As expected with most images, many of the pixels share the same information and are correlated with each other. This also means that the information in these pixels is largely redundant and the same amount of information can be compressed. This compressed form of the data is a representation of the same data in a smaller vector space which is also known as the latent space. Given a particular dataset, autoencoders attempt to find a latent space of the data which best reflects the underlying data.

1. **Encoder**
2. **Decoder**
3. **Latent Space/Bottleneck**
4. **Reconstruction Loss**

Let's see how the autoencoder functions for a single data point. First, the encoder part attempts to force the information from the image into the bottleneck. Mathematically, this can be seen as a very complicated function from R⁷⁸⁴ to R¹⁴ (the bottleneck dimension). The bottleneck which is of a significantly lower dimension ensures that the information will be compressed. Next, the decoder attempts to use this compressed information to recreate the original data. From the compressed latent representation, the decoder attempts to recreate the original data point. As expected, the recreation will not be identical and the model will be penalized based on the difference between the original and reconstructed data. For vanilla autoencoders, the loss function will be the L2-Norm Loss. Ultimately, after training, the encoder should be able to compress information into a representation that is still useful and retains most of the structure in the original data point.

### Variational Autoencoders

Now that we have learned about what autoencoders do, let's look at their less deterministic cousin the Variational Autoencoder(VAE). VAEs are usually used for the purpose of data generation instead of data compression. Because of this key difference, the architecture and functions vary slightly from that of vanilla autoencoders. The problem with vanilla autoencoders is that the data may be mapped to a vector space that is not regular. A non-regular latent space decreases the model's ability to generalize well to unseen examples. One way to do this is to perform regularisation which prevents overfitting and penalizes the model when it has an abnormal structure. This balances the ability of the model to compress information with the ability to generate new data.

Instead of encoding the information into a vector, VAEs encode the information into a probability space. What that means is that we assume the data is generated from a prior probability distribution and then try to learn how to derive the data from that probability distribution. This probability distribution will be a multivariate normal distribution (N~(μ, Σ)) with no covariance. This allows the latent probability distribution to be represented by 2 n-sized vectors, one for the mean and the other for the variance.

Let's first go through the forward pass. The data point goes through the encoder but will now be encoded into 2 vectors instead of just one. These 2 vectors define a probability distribution and we can sample from this probability distribution. Sampling from this distribution gives us a latent representation of the data point. This representation then goes through the decoder to obtain the recreated data point.

### VAE Regularisation

As mentioned earlier, another important aspect of the VAE is to ensure regularity in the latent space. Before we go into that let's define some terms:

- **Prior — P(Z)**
  The prior represents the underlying distribution of all the data. The prior is usually the standard normal distribution N(0, I) because it is simple and highly regular.
- **Posterior — P(X|Z)**
  The posterior represents the conditional distribution **given a particular data point,** essentially, this is the distribution that the data point has been encoded as. The posterior is a normal distribution of N(μ, Σ) where Σ is a diagonal covariance matrix.

To regularise the posterior distribution, we assign a cost function that penalizes the model from straying away from the prior distribution. This cost function is the Kullback-Leibler Divergence (KL-Divergence) which measures the difference between two probability distributions.

For many distributions, the integral can be difficult to solve but for the special case where one distribution (the prior) is **standard normal** and the other (the posterior) has a **diagonal covariance matrix**, there is a closed-form solution for the KL-Divergence Loss.

When training the VAE, the loss function consists of both the **reconstruction loss** and the **KL-Divergence Loss.** Regularisation with the KL-Divergence ensures that the posterior distribution is always regular and sampling from the posterior distribution allows for the generation of meaningful and useful data points.

### Code Segments

Now let's get into the code and see how everything comes together in PyTorch!

#### Initialization

The initialization is fairly straightforward, the encoder and decoder are essentially the same architecture as a normal autoencoder. The main difference is that there are two additional layers to convert the bottleneck into the μ and σ vectors. In this case, there is no compression in this layer but that is a design choice that can be adjusted.

#### Reparametrization Trick

Another fundamental step in the implementation of the VAE model is the reparametrization trick. If you look closely at the architecture, generating the latent representation from the μ and σ vector involves a sampling operation. The problem with the sampling operation is that it is a stochastic process and gradients cannot backpropagate back to the μ and σ vector.

⊙ — Element-wise multiplication operator

For this, we utilize the reparametrization trick which allows us to **separate the stochastic and deterministic parts of the operation**. How this works is that we sample from a standard normal distribution N(0,I) and use the μ and σ vector to transform it.

Overall, this allows for gradient updates to the μ and σ vector which will allow the encoder layers of the VAE to learn from the training process.

#### Putting it all together!

The forward pass is now simply the encoding and decoding step with the reparametrization/sampling operation between them.

One important thing to take note of is that the data is encoded as `log_var` instead of `variance`. The `log_var` vector is generated from many Linear layers, and as a result, the value of the vector will be from [-∞,∞]. Since variance cannot be negative, we take the exponent so that variance will have an appropriate range [0,∞].

In the next part, we will look at how PyTorch Lightning makes the entire process simpler and explore the model and its outputs (interpolation) in greater detail!

Feel free to check out the full code on GitHub and any feedback is greatly appreciated!

**Beginner's Guide to VAEs** [**Part 2**](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-part-2-6b79ad697c79)

Github: [https://github.com/reoneo97/vae-playground](https://github.com/reoneo97/vae-playground)
LinkedIn: [https://www.linkedin.com/in/reo-neo/](https://www.linkedin.com/in/reo-neo/)

### **Useful Links:**

(1) Understanding Variational Autoencoders (VAEs)

Really useful resource especially if you want to dive deep into the mathematical aspects of VAEs.

[Understanding Variational Autoencoders (VAEs)](https://towardsdatascience.com/understanding-variational-autoencoders-vaes-f70510919f73)

(2) Variational Autoencoders — Arxiv Insights

Well-crafted video introducing the basics and mechanisms of VAE while going through many of the State-of-the-Art research around VAEs towards the end.

[https://www.youtube.com/watch?v=9zKuYvjFFS8](https://www.youtube.com/watch?v=9zKuYvjFFS8)
