---
title: "An Introduction to Bayesian Inference"
date: "2022-05-30"
description: "A math and code introduction to approximate Bayesian inference methods: Variational Inference using KL-Divergence and ELBO, and Markov Chain Monte Carlo via the Metropolis-Hastings algorithm."
tags: ["Bayesian Statistics", "MCMC", "Variational Inference", "Probability"]
---

# An Introduction to Bayesian Inference

**A math + code introduction to Bayesian Inference methods — Markov Chain Monte Carlo and Variational Inference.**

In the previous [blog post](https://towardsdatascience.com/an-introductory-primer-to-bayesian-statistics-3415ffa28488), I gave an introduction to the world of Bayesian Statistics. It examined how Bayesian statistics presents a way to incorporate evidence into our model to obtain a better model. This process is known as inference, which is fancy mathematical speak for obtaining/approximating the posterior.

However, one big issue with Bayesian statistics is that finding analytical or exact solutions are usually impossible except for the simplest of models. As such, approximate inference methods focus on finding estimates for the posterior are used more commonly. In this blog post, I will be introducing two methods: **Variational Inference** and **Markov Chain Monte-Carlo**.

### **The Problem**

Let's first revisit the issue with Bayesian Inference.

Bayes Formula tells us how to incorporate the likelihood P(X|θ) with the prior P(θ) to obtain the posterior. P(X) the probability of observing X is known as the **evidence** and can be computed by taking an expectation of all possible values of θ. This would result in having to compute integrals or sums over multiple variables which is very difficult.

Instead of computing P(X) the two methods Variational Inference and MCMC uses information from the numerator to directly estimate the posterior, bypassing this integral entirely.

Let's see how these two methods work in the context of a toy example: Modeling a 2-mixture gaussian distribution.

### Variational Inference

Variational inference (VI) is a technique to approximate a particular probability distribution. VI accomplishes this by finding a probability distribution _q_ from a family of distributions _Q_ that is as close to the target distribution _p_ as possible.

This is done using the Kullback-Leibler Divergence (KL-Divergence) as our loss function. The KL Divergence is a function which quantifies the difference between 2 distributions. Since the function is differentiable, we can use gradient-based methods to optimize the function. Performing this optimization will then return a local optima for the posterior distribution.

> Even though KL Divergence measures the difference between 2 distributions, it is not a distance metric. KL(q||p) ≠ KL(p||q) unless p=q where and KL Divergence = 0

However, we still face a big issue, obtaining the function for the posterior p(x) in the first place! Suppose we could find a function _p^_ which is very similar to _p_ with the same minima. If so, we could then optimize for KL(_q_||_p^_) use gradient descent and our approximate _q_ should be the best possible estimate for _p_.

This function _p^_ is simply P(X|θ) × P(θ) from the original Bayes Formula. This is essentially the posterior without the hard-to-compute normalizing constant/evidence. The two functions p(x) and p^(x) are related via a simple scaling equation.

Let's see what happens when we take the KL-Divergence (q||p).

The difference between KL(_q_||_p_) and KL(_q_||_p^_) is a constant **_log_ Z(θ)** and both functions will have the same minima.

This allows for an optimization routine using gradient descent by adjusting the parameters of _q_ to minimize the KL-Loss.

Since we know that KL-Divergence KL(_q_||_p_) is always ≥0, we can derive additional properties of **_log_ Z(θ)** or evidence P(X).

As seen above, KL(_q_||_p^_) will always be greater than **_log_ Z(θ)** which is also **_log_ P(X)**. Concretely, this loss can be interpreted as a lower bound for the evidence P(X). Because of this, the function earlier that we described as KL(_q_||_p^_) is also known as the Evidence Lower Bound (ELBO). Our function represents the lower bound of the log-likelihood **_log_ P(X)**. Maximizing this would mean **increasing the likelihood of seeing the data** over all possible values of θ.

#### **Code Implementation**

Pyro and Tensorflow Probability are two packages which can perform Variational Inference relatively quickly but for this tutorial we will perform a implementation using JAX. JAX is essentially numpy with automatic differentiation and it will help us to better understand what is happening under-the-hood when performing VI on our simple toy example.

Essentially JAX allows for numerical computation of the gradient given a function. To use this we only need to define the functions that will return us the KL-Divergence Loss. Our function takes 3 arguments, the data (X) and the mean and standard deviation parameters for the gaussian distribution that we are trying to fit.

Once the functions are written, we can use `jax.grad` to obtain the gradient automatically. The `argnums` argument tells Jax which parameter we want the gradient of. From this, We create 2 functions `mu_grad_kl` and `sigma_grad_kl` which will give us the respective gradient updates.

After that we can use a simple gradient descent algorithm to obtain the parameters for our fitted distribution. Note that the parameters obtained are only guaranteed to be a local optima and not a global one since the KL divergence function is not convex.

As expected the estimation is not perfect simply because our variational model (single gaussian distribution) is not a good model for the target (mixture distribution). Using a mixture distribution model as a fit, we will be able to better estimate the target. In more complicated scenarios, finding a good variational model to use can be extremely difficult.

### **MCMC**

Instead of using variational inference to approximate the distribution, an alternative is to sample from it. If we can easily draw unbiased samples from the posterior distribution, we can obtain the mean and variance and use this information to perform estimates.

#### **Why doesn't direct sampling work?**

Unfortunately, sampling a complicated and unknown distribution is not always that easy. Because we have a unnormalised probability distribution, the sampling algorithms for common distributions (exponential, gaussian) do not work. Thus we resort to using other methods.

Markov Chain Monte Carlo (MCMC) describes a particular set of sampling methods to approximate a distribution **without having the exact probability density function**. Before delving into the specifics, let's first understand the 2 components of an MCMC algorithm.

The **Monte Carlo** part of the algorithm simply refers to random sampling. Monte-Carlo methods are a class of methods based on repeated random sampling. Let's say we have a coin and want to estimate the probability of it turning heads. The Monte-Carlo approach is to flip the coin many many times and use the observations to predict the parameters.

A **Markov Chain** is a mathematical model which governs the behavior between a sequence of events. Each node in the chain represents a state and are joined together by links which is the transition probability between states. The unique thing about a Markov chain is that the next state in the chain only depends on the previous one.

In our case, each node in the Markov Chain is a sample. Each sample only depends on the sample before it and the **transition probability** tells us how to derive samples from the chain and this is done repeatedly (Monte-Carlo) to approximate the target distribution.

Given the correct transition probability, it can be proven that as the number of samples approaches infinity, the distribution of the samples will be the target distribution we are sampling from.

> Shortcut Explanation: All MCMC algorithms set up a Markov Chain where the stationary distribution is the posterior. Given enough time, the Markov Chain will converge to this stationary distribution and yield unbiased samples.

Because it only reaches the correct estimate after some time, we have to perform additional steps when using MCMC. Usually, we look at the trace of the samples to observe how they change with time. Ideally, the samples should stop fluctuating and start to converge towards a certain value/range.

Subsequently, we discard a portion of the samples at the beginning. This first set of samples is the "burn-in" period where the algorithm has yet to converge towards the stationary distribution.

#### **Metropolis Hastings Algorithm**

Now that we have some brief intuition about how MCMC works, let's look at how we can get the "correct transition probability". A common MCMC algorithm the Metropolis Hastings Algorithm is used as an example.

For this we will two things. The unnormalised probability density (P) and the transition function (Q). P returns a value describing how probable the state is while Q describes the probability of reaching a new state x' given that we were at the previous state x.

This transition function can be something simple and symmetric like a normal distribution. **Q(x'|x) ~ N(x,3)**. Essentially at every instance, we sample from a Normal(0,3) and the value we get is added to _x_ to obtain the next point.

Since the normal distribution is symmetric the transition function terms **Q(x|x')** and **Q(x'|x)** will cancel out in our acceptance probability.

With that we can construct the pseudo-code for the MH algorithm:

```
1. Start from random sample point
2. Sample from Transition function to get next point
3. Evaluate the function at the new point
4. Use the criteria to accept/reject the sample
   a. If accept: Add new sample
   b. Else: Add previous sample
5. Reject earlier samples for the burn-in period.
```

The acceptance probability helps the algorithm to adjust the samples obtained. Samples from lower probability densities will still be obtained but at a lower rate compared to high probability samples.

Once all the samples are collected, half of them can be discarded as the burn-in period to get the final samples.

### **Comparing both Methods**

From the 2 examples shown, MCMC may appear to be the better method for inference:

- Does not require any prior assumptions about the posterior
- Can converge at a global optima
- Algorithm is simple

However the big drawback behind MCMC is that it performs more poorly than VI for large number of dimensions. While it is guaranteed to converge towards the optimum distribution it can take extremely long to do so. This can be a huge problem when using MCMC to train large Bayesian networks where the number of variables can be a few hundred/thousand.

Variational Inference on the other hand is trained using gradient descent and can take advantage of modern deep learning frameworks to parallelize the computation using GPUs. Furthermore finding the global optimum can be considered unnecessary as most state-of-the-art neural networks perform extremely well without reaching the global optimum.

---

Connect on LinkedIn: [https://www.linkedin.com/in/reo-neo/](https://www.linkedin.com/in/reo-neo/)
