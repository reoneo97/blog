---
title: "5 Essential Concepts for new Data Scientists"
date: "2021-12-14"
description: "Five foundational concepts every new data scientist should understand: bias-variance trade-off, regularisation, gradient descent, curse of dimensionality, and representation learning."
tags: ["Data Science", "Machine Learning", "Education", "Deep Learning"]
---

# 5 Essential Concepts for New Data Scientists

Data science can be extremely intimidating especially when just starting out. While it can be easy to use plug-and-play code snippets implementing popular machine learning algorithms, it cannot substitute for mathematical intuition. Here are some important concepts which I found to be rather essential to my data science journey.

### 1. Bias Variance Trade-off

The bias-variance trade-off is a really important concept when tuning models. Essentially what it states is that when tuning any ML model, we have to balance high bias (underfitting) with high variance (overfitting). To show this let's look at first principles and observe how this trade-off is present in all machine learning models.

One way that we can do so is by looking at the mean squared error. For this we will look at the statistical interpretation where the Mean Squared Error (MSE) is defined to be as such:

> The main difference between this MSE loss and the MSE loss that we are used to is the expectation operator instead of averaging across the sample. However, this difference does not affect the analysis.

What we see here is that the loss can be divided into 2 components; **bias** and **variance**. Bias refers to the **difference between the prediction and the real result** while variance refers to **how much the predictions will vary**.

Mathematically, **bias** squared is represented by the term in blue, which is the expected difference between the prediction **f^** and the actual value of **f**. For **variance** this is the orange term which represents the expected squared distance between **f^** and **expectation of f^.**

Intuitively, this can be observed after segmenting the dataset. Lets say we have a classification dataset with 1000 data points, we divide the dataset into 5 sets of 200 points and train a logistic regression on each slice of 200. If our model has high variance, the **parameters for each model will have large differences in their parameters.**

In general, models which have **more parameters** (Neural Networks) will have **more variance** and **less bias** than models with fewer parameters (SVM). More parameters means more memory to learn complicated in the data but this also comes with the downside that it might fit to the noise instead of the signal.

While minimising the loss there are 2 main approaches.

1. **Gather more data.** As the data size increases, the variance of prediction will decrease. This is the basis for most state-of-the-art models where huge billion-parameter neural networks are trained on extremely large datasets. This allows for very low bias and variance but is extremely costly to train.
2. **Increase the bias of the model**. There are a couple of ways to do this. Some models like decision trees allow for simplifying the model by adjusting hyperparameters to reduce variance (max depth for trees etc.). Alternatively, you can also use regularisation.

### **2. Regularisation**

Regularisation is a very powerful technique to prevent models from overfitting to the training set. Intuitively, regularisation is there to **penalise complexity**. Concretely, this is done by adding additional loss penalties to guide the model in fitting better to the data.

In most cases regularising loss functions reduce the number of parameters in the model, or reduce the magnitude of the parameter values. These techniques aim to reduce overfitting where the model "learns" from patterns in the data that are not relevant but slightly correlated to the target variable. This prevents fitting to features which are not very useful and can improve the overall quality of the model.

Let's look at the most common form of regularisation, L2 Regularisation. L2 Regularisation is very simple in concept and can be applied to a variety of different models. Essentially L2 Regularisation adds in a penalty proportional to the **square of the parameter weights**. Larger parameter weights imply a higher complexity of the model and what regularisation tries to achieve is simplify the model produced.

If you are keen on learning more on this topic do check out this article where I explore other instances and applications of regularisation: [Understanding Regularisation](https://towardsdatascience.com/understanding-regularisation-7576f36942f5)

### 3. Gradient Descent

Gradient descent is the magic key that allows us to effectively optimize most of the machine learning models. When fitting our models to the data we are always optimizing to minimize a particular loss function **given the data**. For Linear Regression we minimize the residual sum of squares. For classification, we minimize the negative log-likelihood. Gradient descent is simply a general technique that allows us to do all this semi-efficiently.

The idea behind gradient descent is simple. At every iteration, we take the gradient of the loss function. This gradient tells us the direction in which the function is increasing. We take a step in the negative of the gradient which should be the direction that the function is decreasing! If we take a sufficiently small step, the loss function will be smaller and this is done iteratively until the loss function does not change much and the model is said to have converged.

This simple idea powers and performs the optimization and training of many of the machine learning models which are used in data science.

Interestingly, for some machine learning models (eg. Logistic Regression) second-order optimization algorithms like [L-BFGS](https://en.wikipedia.org/wiki/Limited-memory_BFGS) can be more efficient.

Once you move on to neural networks, gradient descent becomes even more important because most optimization methods are still using some flavor of gradient descent. For neural networks, this process is called backpropagation and helps us to train huge billion-parameter models. Essentially, Backpropagation can be seen as gradient descent in a systematic step-wise manner. Thanks to backpropagation, we are able to train gigantic models in a relatively efficient manner. In deep learning libraries, most of the gradient descent implementation is abstracted away but it's definitely still important to know.

If you want a deeper mathematical understanding of this topic, check out this video by 3 Blue 1 Brown complete with amazing video explanations about the topic: [Gradient Descent — 3Blue1Brown](https://www.youtube.com/embed/IHZwWFHWa-w)

### 4. Curse of dimensionality

The curse of dimensionality is a term to describe how datasets which contain a lot of features/variables can be problematic to work with. More information is usually useful but there are hidden costs with using datasets with many variables.

The most apparent problem is computational time. Machine learning algorithms require both time and memory to process data and the larger the dataset, the more memory and computational resources required. In some cases it can even be impossible to put the entire dataset in memory due to the vast number of features that the dataset contains.

Even if we are able to train a model despite computation limitations, the model trained might not even be useful. In a sense, **machine learning is finding a needle in a haystack**. We want to identify patterns in the data that can help us make better predictions. When the number of dimensions increases, there are **exponentially more interactions to consider** and this space slowly becomes impossible to search efficiently. At the same time that this is happening, distance starts to lose its meaning in a high-dimensional space. All points become equally far away and algorithms that use distance such as KNN and K-Means start to lose their effectiveness drastically.

As the dimensionality of the dataset increases, the space that the actual data points shrinks rapidly. The haystack increases in size exponentially compared to the needle and it becomes harder and harder to extract patterns or useful insights from the data.

Because of this problem, we use techniques like **feature selection** and **dimensionality reduction** to make our lives easier. Feature selection involves dropping features (variables) from a dataset to improve the performance of the model. This can be done based on domain knowledge, metrics like correlation or simply using the losses on the validation dataset.

**Dimensionality reduction** on the other hand uses linear methods such as **Principal Component Analysis** (PCA) or neural networks such as **Autoencoders** to **transform the variables** into completely new ones. The new set of variables will be fewer than the original set but ideally contains enough information for the model to generate useful results. Dimensionality reduction can improve model performance but comes at the **cost of model interpretability**. The new set of variables generated from dimensionality reduction will be very different from the original set of variables and can it can be difficult to identify the original variables which determine the model's behavior.

### 5. Representation Learning

This last concept is a bit more advanced but is crucial before delving into unstructured data like image or text.

> To put it simply, a representation is a set of numbers that we can attach to a particular data point.

The beauty of representation learning is that this data point can be anything — structured or unstructured. This data can be text, images or even a network graph but after running the representation learning algorithm, we can decompose all these complex relationships into a seemingly random array of numbers.

For text, we represent different words with different representations. The word "apple" and "fruit" will have a similar set of numbers associated with it and will likely be quite different from the word "code". For images, each we transform each image into a particular representation. The model learns representations such that images with the same information (a cat in the background) should have similar representations even if the background or if the lighting is different.

Essentially these representation learning models are a form of **pattern recognition**. The models are fed millions and billions of data points and learn the similarities between the data points and assign them similar representations.

For text, this is commonly known as language modeling. In the most basic scenario, the model aims to **predict the next word** in a sequence **given the words that came before it**. This helps the model learns patterns within the data and these patterns will shape the representations of the different words.

Advancements in representation learning have paved the way for transfer learning which allows us to train state-of-the-art models at only a fraction of the cost. The big idea in transfer learning is that we can learn a **"universal" representation model** by training with readily accessible data and then fine-tune it to improve the performance even further.

Here are some representation learning algorithms if you want to learn more. Understanding some of the ideas about how older models perform representation learning definitely helped me to understand and appreciate the representation learning methods used by state-of-the-art models today.

NLP — [word2vec](https://jalammar.github.io/illustrated-word2vec/), [BERT](https://towardsdatascience.com/bert-explained-state-of-the-art-language-model-for-nlp-f8b21a9b6270)

Computer Vision — [ResNet](https://arxiv.org/abs/1512.03385)

---

Check out the code: [https://github.com/reoneo97/medium-data-science/blob/master/ds-essential-concepts.ipynb](https://github.com/reoneo97/medium-data-science/blob/master/ds-essential-concepts.ipynb)
Connect on LinkedIn: [https://www.linkedin.com/in/reo-neo/](https://www.linkedin.com/in/reo-neo/)
