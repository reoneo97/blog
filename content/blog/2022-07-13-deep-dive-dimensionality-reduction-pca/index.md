---
title: "A Deep Dive into Dimensionality Reduction with PCA"
date: "2022-07-13"
description: "A mathematical deep dive into PCA: how maximizing variance leads to eigenvectors, its connection to Singular Value Decomposition, and three code implementations using NumPy."
tags: ["PCA", "Linear Algebra", "Dimensionality Reduction", "Machine Learning"]
---

# A Deep Dive into Dimensionality Reduction with PCA

**A mathematical deep dive into a simple yet powerful dimensionality reduction algorithm**

If you are unfamiliar with PCA, essentially it is an algorithm that converts a high dimensional dataset to a lower one. Principal Component Analysis (PCA) is a really powerful tool, especially when dealing with large, high-dimensional datasets. In this blog post, I attempt to explain how the PCA algorithm works and illustrate its link to Singular Value Decomposition (SVD), an important matrix factorization in Linear Algebra.

---

Before going into the mathematical intuition, let's start by looking at how simple the algorithm is!

**PCA Algorithm**

1. Center the data matrix X such that all columns have mean 0
2. Compute XᵀX
3. Obtain the eigenvalues of XᵀX and sort them in decreasing order
4. Find the eigenvectors of XᵀX. The eigenvectors represent the weights/loadings of the transformed vector
5. Transform the original data X to the PCA form Z

The first time I learned this (without any proof), it seemed too magical. By taking the eigenvalues and eigenvectors of a seemingly arbitrary matrix XᵀX, we could find an efficient lower-dimensional representation of the data. Let's look at why this simple algorithm works.

### **Maximizing Variance**

When performing a dimensionality reduction, we want to retain and keep as much information as possible. This objective can be optimized by maximizing the variance of the transformed dataset.

> One confusing point can be why we want to maximize the variance. High variance might associate you to the idea of high variance models, which are usually bad and a sign of overfitting. In this case, PCA is not making a prediction or estimation of any kind. When we say a model (regression or classification) has high variance, it means that it is overly sensitive to the training data which is bad. In this case where we are performing dimensionality reduction, the "variance" in question is the variance of the features in this dataset.

The variance here represents useful information that is present in the dataset. If a particular feature has a variance of 0 (all values of the feature are the same), it will not be useful to our analysis.

Since PCA is represented by a linear transformation, what we want to do is find a matrix of weights W that can transform our original dataset.

For a dataset _X_ that consists of _n_ rows and _k_ features, we want to transform it to the transformed dataset _Z_ with a reduced set of _r_ features.

Using this, the weight matrix W will naturally will have a dimension of _k × r_. Now that we have formulated our problem, let's look at the optimization criteria.

As mentioned earlier, we want to maximize the variance of the transformed dataset Z.

Using the definition of variance above we can derive the optimization criteria. Since our original dataset is centered, the mean of the features μ will be 0. This results in the optimization objective of WᵀXᵀXW.

To simplify the optimization, we can divide the weight matrix W into individual weight vectors.

_z_i_ refers to the i-th feature which is a row vector of size _n_. The i-th weight vector _w_i_ will have a size of _k_ for the _k_ features in the original dataset. To optimize the overall matrix _W_ we can repeat the optimization procedure for each vector _w_i_ from 1 to r.

One way of 'cheating' the optimization would be to make _w_i_ extremely large. Using this approach will lead to the variance of the transformed dataset being larger than the original dataset. Since this is not what we want, we restrict the values of w_i such that the norm of the vector ||_w_i_|| is 1. This caps the upper bound of the transformed dataset to not be larger than the original dataset.

The optimal _w_i_ for this is the eigenvector of XᵀX [(Rather complicated proof here)](https://en.wikipedia.org/wiki/Rayleigh_quotient). Interestingly, the value w_iᵀXᵀXw_i is dependent on the eigenvalue that is associated with the eigenvector. If we take the eigenvector associated with the largest eigenvalue as the first feature _w_1_, it will give us the best possible result.

This is repeated for the subsequent weight vectors by taking the eigenvalues in decreasing order.

This works because _XᵀX_ is a symmetric matrix. Symmetric matrices are special as the eigenvectors form an orthonormal basis. This results in our new features being orthogonal to each other which has the benefit of the new features z_i being uncorrelated and independent.

For every rank n matrix, we can decompose it into n separate orthonormal vectors, but that will give us the exact same dimensionality as the original problem. Here what PCA does is that it discards features that have lower variance (low eigenvalues). These composite features do not change much across the dataset and because of that they are determined to be less important and can be discarded with minimal impact on the rest of the data.

**Singular Value Decomposition**

Another approach to understanding PCA is with linear algebra. With linear algebra, we can view PCA from a 'matrix factorization lens'. In this case, the matrix factorization that is being done is Singular Value Decomposition (SVD).

**What is SVD?**

SVD is a general matrix factorization algorithm that factorizes a matrix into 3 separate matrices. The beauty of SVD is that it can be used for both square and rectangular matrices.

**X = U Σ Vᵀ**

The 3 matrices are:

- **U**: Eigenvectors of AAᵀ
- **Σ**: Singular Value Matrix. These are the square root of the eigenvalues for AᵀA and AAᵀ
- **Vᵀ**: Eigenvectors of AᵀA after a transpose.

The way SVD works is that it exploits certain properties of symmetric matrices AᵀA and AAᵀ to obtain eigenvectors for the factorization. With this factorization, we can express the matrix X as a sum of multiple outer products/rank 1 matrices. Here, the importances of the rank 1 matrices are represented by the singular values σ_i.

Let's look at this method in action! We can use SVD to factorize a sample from the MNIST dataset. Since the data is from an 8x8 matrix, there will be a total of 8 components making up the image.

We observe that most of the important details in the image can be observed after 3 components. These components have the largest singular values and are the most important. Thus, we can safely discard matrices with low singular values to reduce the information in X. One such application of this is image compression. Instead of storing a huge n × n image, we can opt to store the first _r_ matrices. Since each matrix is formed by 2 n-sized vectors, the space will be size _2nr_ instead of _n²_.

This is very similar to PCA where we take the first _r_ most important features. The key difference is that in this application of SVD, the result from the matrix multiplication **is of the same dimension but it is compressed into vectors that are easier to store.**

### **Bringing it all together**

Now that we have some intuition about what SVD does, let's take a closer look at the SVD formula and do some rearrangement.

Since V is the eigenvector matrix of a symmetric matrix AᵀA it will be an orthogonal basis and VᵀV = _I_. Post-multiplying by V will give us the second line. Here we see that the left-hand side is very familiar.

From our SVD factorization, V is represented by the eigenvectors of XᵀX which happens to be the weight vectors derived earlier in PCA. The matrix multiplication XV is the exact same result as XW from PCA.

This allows us to reduce the dimension of V. If we reduce the number of columns in the matrix V we reduce the number of features in XV which is the transformed dataset.

This shows that PCA can be interpreted as an intermediate step in matrix factorization!

---

**Code Implementation**

Let's compare the different methods of PCA using the same MNIST dataset!

We start with the preprocessing step to center the dataset and ensure that all features are mean 0.

For the 2nd implementation, we will use the original algorithm at the start of the blog post. First, we calculate the covariance matrix by the matrix multiplication. Then the `np.linalg.eigh` function is used to obtain the eigenvectors and eigenvalues.

For the 3rd implementation, we use the `np.linalg.svd` function to directly compute the eigenvector matrix V. This saves us a few lines of code for sorting and matrix multiplication compared to the previous implementation.

And there you have it! The mathematical intuition and code implementations of performing PCA in 3 different ways. Check out the code and run it to convince yourself that it works!

[medium-notebooks/pca-svd.ipynb](https://github.com/reoneo97/medium-notebooks/blob/master/pca-svd.ipynb)

---

Connect on LinkedIn: [https://www.linkedin.com/in/reo-neo/](https://www.linkedin.com/in/reo-neo/)

**References**

[1] G. Strang, _Introduction to Linear Algebra_, Fourth. Wellesley, MA: Wellesley-Cambridge Press, 2009.
