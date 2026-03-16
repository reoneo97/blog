---
title: "Beginner guide to Variational Autoencoders (VAE) with PyTorch Lightning (Part 2)"
date: "2021-05-03"
description: "Learn how PyTorch Lightning simplifies VAE training with training steps, callbacks, dataset loading, and TensorBoard tracking to reduce boilerplate code."
tags: ["Deep Learning", "PyTorch", "VAE", "PyTorch Lightning"]
---

# Beginner guide to Variational Autoencoders (VAE) with PyTorch Lightning (Part 2)

This blog post is part of a mini-series that talks about the different aspects of building a PyTorch Deep Learning project using Variational Autoencoders.

> [Part 1](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-13dbc559ba4b): Mathematical Foundations and Implementation
> [Part 2](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-part-2-6b79ad697c79): Supercharge with PyTorch Lightning
> [Part 3](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-part-3-9d686d0d85d9#1921-b4c73b02c87): Convolutional VAE, Inheritance and Unit Testing
> [Part 4](https://towardsdatascience.com/building-a-vae-playground-with-streamlit-aa88a3394c04): Streamlit Web App and Deployment

In [Part 1](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-13dbc559ba4b), we looked at the variational autoencoder, a model based on the autoencoder but allows for data generation. We learned about the overall architecture and the implementation details that allow it to learn successfully. In this section, we will be discussing PyTorch Lightning (PL), why it is useful, and how we can use it to build our VAE.

### What is PyTorch Lightning and why use it?

Put simply, PyTorch lightning is an add-on to PyTorch which makes training models much simpler. PyTorch Lightning modules have default class methods that can reduce the amount of unnecessary boilerplate code that is required when training a model. When performing experiments, we usually want to make small changes which can be very difficult for large models. In addition to streamlining code, Pytorch Lightning also contains many useful features such as automatic learning rate finding. Let's look at how to translate Pytorch Code into Pytorch Lightning.

### Training and Validation Steps

In a standard PyTorch class there are only 2 methods that must be defined: the `__init__` method which defines the model architecture and the `forward` method which defines the forward pass. All other operations such as dataset loading, training, and validation are functions that run outside the class.

In PyTorch Lightning, we use `training_step` to define the operations that occur in a training step. This can include operations like logging, loss calculation, and backpropagation. When using PyTorch Lightning, however, the code required is greatly reduced and it's rather simple to re-use class methods that have already been defined.

The `training_step` method will be called by PL. Based on the loss that is calculated in `training_step`, PL will backpropagate the loss and calculate the gradient and optimize the model weights. In the code above, we see that there is a `configure_optimizers` method, this is a simple class method that returns the optimizer that will be used for model training. Unlike normal PyTorch which requires `optimizer.step()` and `loss.backward()`, these steps are abstracted away and automatically run as part of the `training_step` method.

Performing the validation step is almost the same code. The validation loss will be calculated and returned by the function backpropagation and parameter updates will not be done.

### PL Trainer

Another important addition to understanding how to use PyTorch Lightning is the Trainer class. This class is essential to fit any data to the model. Using `trainer.fit(model,dataloader)` we specify which data to train the model on. When instantiating the trainer object, there are also a bunch of different parameters that we can pass to define the training process.

- Training Parameters
- Number of Epochs
- Number of GPUs to train with
- auto_lr_find — Automatically determine what learning rate to use. Really useful to establish baselines and training your model quickly without requiring any additional experimentation.

### Dataset Loading

For instances where the data source for training, validation and testing is fixed, we can further augment the LightningModule by defining the DataLoaders **inside the class.** PyTorch Lightning will then automatically obtain the data from the respective Dataloaders and use it for model training.

Notice that we can simply use `trainer.fit(model)` without having to specify the DataLoader for training, or validation. In this case, since MNIST is a common dataset the code for `train_dataloader` is relatively short but for more complicated examples, this step may include several preprocessing operations before getting the Dataloader into a suitable format for training.

### Additional Methods and Callbacks

Now you might be thinking to yourself.

"The problem I am trying to solve isn't so straightforward, what if I need to:"

- Change the dataset every Epoch
- Reduce the Learning Rate
- Save some output

Luckily, the `pl.LightningModule` base class has many additional methods to help perform any operations which might be helpful when training your neural network. Here we will implement `validation_epoch_end`. This will save a sample of images after every epoch for us to verify if our VAE model is training properly.

`validation_epoch_end` takes in all the output from `validation_step`. In `validation_step`, the output from the forward call is returned together with the loss. We can simply take a sample from `x_out` and reshape it into the appropriate size and save the array as an image.

Besides using additional class methods, another way to customize the training process is to use callbacks. Callbacks contain very similar methods compared to class functions but are more configurable. Callbacks should be used if they are invoked at multiple different points throughout the training cycle to prevent repeating the same code chunks. There are also prebuilt callbacks that can perform common operations like saving model checkpoints or performing early stopping.

### Tensorboard Tracking

If you notice earlier, for the training and validation steps, we use `self.log()`. PyTorch Lightning makes it extremely easy to log different metrics during training and this data can be easily accessed using TensorBoard. All values which are logged during the training loop will be stored in `lightning_logs`.

By running `tensorboard --logdir lightning_logs/` in the terminal, all the metrics/losses that were logged can be visualized and monitored. This helps you keep track of the different experiments and tune some of the hyperparameters that are being used.

### Final Output

Comparing the images from the first and last epoch we can see that the model has learned successfully from the images. In the left image, most of the items are fuzzy while the digits in the right image are significantly clearer. One important thing to note is that the images are still quite blurry. One interesting thing about VAEs is that they can be used together with feature selection architecture that is better suited for the task. In this example, we use a flattened vector representation of the MNIST digit but that is definitely not the best approach. For Computer Vision tasks, using several convolution layers will allow for better feature extraction and help the model achieve significantly better results. In this case, we are still able to achieve decent performance simply because MNIST is an "easy" dataset. Using a convolutional VAE will achieve significantly better performance for the recreation loss simply because the features that are extracted from the bottleneck will be more useful.

To build a VAE for images, we can start with several layers of convolution steps, take the feature max to flatten the vector, and use this vector to obtain the μ and σ vectors (refer to [Part 1](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-13dbc559ba4b)) in the bottleneck. The neural network architecture that performs the regularization for the VAE only occurs at the bottleneck, and this component can be used in other neural network architectures.

Besides images, VAEs have successfully been applied to many different datasets and have achieved pretty remarkable results in Natural Language Processing (NLP) tasks as well. More recent research into VAEs have also led to new architectures like MMD-VAE and VQ-VAE which achieve even better performance. Check out the links below for more information on different VAE architectures.

Feel free to check out the full code on GitHub and any feedback is greatly appreciated!

Github: [https://github.com/reoneo97/pytorch-lightning-vae](https://github.com/reoneo97/pytorch-lightning-vae)
LinkedIn: [https://www.linkedin.com/in/reo-neo/](https://www.linkedin.com/in/reo-neo/)

### Useful Resources

**(1) PyTorch implementation of different VAE Architectures**

[AntixK/PyTorch-VAE](https://github.com/AntixK/PyTorch-VAE)

Useful compilation of the different VAE architectures, showing the respective PyTorch implementation and results.

**(2) Neural Discrete Representation Learning**

[Neural Discrete Representation Learning](https://arxiv.org/abs/1711.00937)

Paper on Vector-Quantized VAE (VQ-VAE). Interesting paper on how to further improve VAEs to discrete data. Highlights some of the existing problems with VAEs and how VQ-VAEs are able to address these issues

**(3) MMD-VAE**

[A Tutorial on Information Maximizing Variational Autoencoders (InfoVAE)](https://ermongroup.github.io/blog/a-tutorial-on-mmd-variational-autoencoders/)

Interesting blog post on a different approach to regularizing the latent probability distribution without relying on the KL-Divergence loss function.
