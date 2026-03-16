---
title: "Understanding Regularisation"
date: "2021-09-18"
description: "A deep look at regularisation beyond L1/L2 penalties, exploring it through the lens of making models more regular, with applications in time series, image denoising, and generative models."
tags: ["Machine Learning", "Regularisation", "Deep Learning", "Statistics"]
---

# Understanding Regularisation

**Regularisation is a powerful tool that can help tune models**

At the start of this year, I had a very limited understanding of regularisation. To me, it was simply a tool to use when overfitting. If the model was having higher validation loss than train loss, adding L1 or L2 regularisation might be able to solve this issue. The truth is, there are many different ways to look at regularization and it is a powerful tool that can help tune models that are behaving differently.

### **Overfitting — What is it and why does it happen?**

Before understanding the solution (regularisation) we must first understand the problem which is overfitting.

Let us start from the overfitting diagnosis that all of us are familiar with: when the validation/test loss is higher than the training loss. This suggests that the model is fitting to certain patterns in the training set which may not be present in the test set.

This variance refers to the variance of predictions and not the variance of the underlying data. If I segment the dataset into 5 equal sizes and feed it through a high variance model like decision trees, it is likely to give a vastly different output compared to a lower variance model like Support Vector Machines. High variance models are more prone to overfitting than lower variance ones.

Another way of observing overfitting is by looking at the predictions of the model itself. I am very sure that many of you have seen this picture before which shows how overfitted predictions look like for a regression problem.

Of course, this can be easy to see for simpler problems where we can easily visualize the solution. But when dealing with unstructured data like images or text this may not be apparent which is why validation loss is used.

More than just diagnosis, we need to understand why this problem exists in the first place.

1. **Real world data is noisy**
   There are always anomalies and different interactions and behaviors in the data. The issue with this is that all this random noise will be captured by the model as information. The model mistakes noise in the data for patterns that it can use and this results in overfitting.
2. **High dimensionality**
   High dimensionality worsens the problems that noise and variance cause. As the number of dimensions increases, the probability of random features being correlated with the target increases simply by chance. The more noise there is, the more the model learns from the noise.
3. **Small datasets**
   Similar to high dimensionality, a small dataset will result in noise having a bigger worsening effect on model performance. Variance is reduced by having more data points and small datasets will experience extremely high variance.

Besides reducing overfitting, regularization can also be applied to unsupervised instances. In such cases, regularization is used to nudge the model to behave a certain way instead of minimizing the validation loss.

### What is Regularization?

#### Mathematical Definition

> Regularization is the process of adding penalties to a loss.

The mathematical definition is something that we are all familiar with. By adding additional penalties in the loss function, we introduce additional objectives that the model has to optimize. The final convergence of the model will then balance some of these objectives to arrive at a solution that performs the best.

Now let's take a different perspective towards regularization.

Another way of looking at regularization is a little more intuitive. We can view regularization from the name itself: to make things more regular. While this definition can be rather vague, looking at many methods through this "regularization lens" can be very useful. Let's see how L1 regularization ([Lasso Regression](https://en.wikipedia.org/wiki/Lasso_%28statistics%29)) looks like under this lens.

What happens here is that we penalize the model based on the absolute value of the weights. After fitting the model we see that we weights of many of the predictors will be set to 0. We do this because it is unlikely that every single feature is correlated to the target.

Essentially, what we are saying is "**low weight values are** **irregular**". Assuming that predictors are first scaled, features that have low weight values likely have no relationship with the target and is simply the model overfitting to random noise. These low weights are deemed to be "irregular" and removed using this additional loss function. The threshold which we set weights to 0 will then depend on the value of λ.

Why I prefer this definition is that it is easier to see how other machine learning techniques can fall under regularisation. Besides prominent methods of regularisation like L1 and L2, other commonly used machine learning methods can be seen from this regularisation lens.

For example, dropout and [early stopping](https://en.wikipedia.org/wiki/Regularization_%28mathematics%29#Early_stopping) are both methods used to prevent neural networks from overfitting which can be seen as regularisation.

This way of looking at regularisation also has a nice Bayesian perspective. Under this paradigm, what we view as "regular" represents our prior beliefs about the data. Regularisation simply nudges the model towards our prior beliefs. If the prior beliefs mimic real-world processes, regularisation will help the model generalize better and generate more value in the final application.

Now let's look at some examples! Some of these examples are borrowed from an optimization module I took in school and show regularisation in unique situations.

### Essential Regularisation

L1 shows us how regularisation can make a model generalize better but in certain cases, models without regularisation are completely useless!

What we have here is a time series plot where the data points were generated from a Poisson distribution. The curve in blue is the function that determines λ. This can represent any rare occurrence like the number of product defects detected or the number of insurance claims filed in a certain day. What we want to recover is **an estimate** for the **rate parameter λ** and see how it changes over time.

One way we can uncover this is using **Maximum Likelihood Estimation (MLE)**. For each data point, we predict the rate parameter that maximizes the likelihood of that data point. But in our case, this can pose a serious problem!

From the calculations above we see the rate parameter that gives the maximum likelihood is the value of the current data point itself! This gives us the graph above which is way off from the underlying distribution and does not really give any useful insights. While the likelihood score from this set of predictions is the global optimum, we know this profile to be highly unlikely.

From our prior beliefs, we know that a process like this **should not have the lambda parameter moving around so much**. The function is likely to be smoother and we can adjust this irregular behavior by performing regularisation. What we can do here is push the model to generate predictions that follow a smoother shape. This can be done using a loss function that **penalizes the difference in predictions** from the previous timestep.

We solve for the gradient of the new loss function and use gradient descent to optimize it. Since was can calculate the gradient of the loss function we can perform a simple gradient descent algorithm to optimize for this loss function.

After optimizing for this new loss function, we see that the predictions produced are a much better fit for the underlying function.

The function is now less sensitive to sudden increases and can give better insight into the underlying process. In practice, this underlying function will never be known but by using test data we can see that our function will be more useful in the real world!

### Regularization for Images

Regularization can also be applicable to image problems. This example shows how regularization can be applied to an image denoising problem. This problem is more of an optimization problem than a machine learning one, there will only be one data point and we will try to optimize based only on this example.

For this example, we will be using adding random noise to the image above. We randomly set some of the pixels to be white and try to design a procedure to recover the original image.

Let's start with our loss function. In this case, we will use the L2 Loss function so that the output will be similar to the input image. Regularization is then used to prevent and exact replication of the input by penalizing the "noisy" points heavily.

If you notice, the regularizing loss is similar to that from the 1st example. This is known as Total Variation Regularization (TVR) and can be generalized depending on the number of dimensions. Instead of variation in one dimension, total variation regularization penalizes the variation in both the x-plane and they-plane. This works on the underlying assumption that in images, pixel values do not change by much most of the time and this regularizing loss ensures that behavior.

Now for the optimization! We will use PyTorch which helps us perform the backpropagation steps and calculate the gradient. All we have to do is supply the loss function and use `loss.backward()` and `img_pred.grad` to get the gradients for our gradient descent.

Ideally, this should smooth out the image greatly, removing most of the random noise while keeping most of the image content!

Not bad! The spots are definitely still quite obvious but much better compared to the noisy image. Besides the denoising application that we looked at, TVR is used in many image-based generative models like Style Transfer, and Deep Dream to smooth out the final images produced by the models.

### Regularization in Generative Modelling

Now let's move on to something more interesting, autoencoders and generative modeling!

Autoencoders are essentially a dimensionality reduction tool that compresses a high-dimensional data point into a lower-dimensional representation. The idea is simple, we train a model to compress the data into a smaller dimension and then create the original point from the compressed representation. The model is then trained based on. With enough training, the compressed representation contains all the information of the data point but in a compressed package.

On its own, autoencoders are very useful algorithms but by adding regularisation to the mix you get something very special! The autoencoder now becomes a Variational Autoencoder (VAE) a generative model that can create new synthetic data points.

Previously, there were no constraints on the latent representation but now we impose an additional regularizing loss function. This loss function penalises the model from straying from a standard multivariate normal distributions. For this we use the KL-Divergence loss function which calculates the difference between probability distributions.

Upon training with this new loss function, hidden variables become a lot more normally distributed. Sampling points in this latent space, and are likely to produce completely new data points that look like the training set. With regularization, the previous dimensionality reduction technique can be used for generative modeling and create entirely unique data points not found within the training set. The interesting part of this regularizing approach is that we can generate useful results even if we don't have much prior information. We don't really know what hidden variables govern how the data is created but using this regularization method does generate interesting and useful results.

If you wanna know more about VAEs, I wrote 4-part series that you can find [here](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-13dbc559ba4b).

---

Regularization is a really powerful technique that is embedded in many different commonly used algorithms. Besides just L1 and L2 regularization, there are many other regularization methods that we can use to optimize our models. It gives us data scientists extra knobs to tweak our models and achieve better results.

Check out the code: [https://github.com/reoneo97/understanding-regularisation](https://github.com/reoneo97/understanding-regularisation)
Connect on LinkedIn: [https://www.linkedin.com/in/reo-neo/](https://www.linkedin.com/in/reo-neo/)
