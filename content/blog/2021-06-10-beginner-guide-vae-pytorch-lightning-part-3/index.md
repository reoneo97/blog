---
title: "Beginner Guide to Variational Autoencoders (VAE) with PyTorch Lightning (Part 3)"
date: "2021-06-10"
description: "Build a convolutional VAE using Python class inheritance, code refactoring, and pytest unit testing to extend the base VAE with minimal additional code."
tags: ["Deep Learning", "PyTorch", "VAE", "Convolutional Neural Networks"]
---

# Beginner Guide to Variational Autoencoders (VAE) with PyTorch Lightning (Part 3)

**Building a new model with minimal additional code**

This blog post is part of a mini-series that talks about the different aspects of building a PyTorch Deep Learning project using Variational Autoencoders.

> [Part 1](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-13dbc559ba4b): Mathematical Foundations and Implementation
> [Part 2](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-part-2-6b79ad697c79): Supercharge with PyTorch Lightning
> [Part 3](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-part-3-9d686d0d85d9#1921-b4c73b02c87): Convolutional VAE, Inheritance and Unit Testing
> [Part 4](https://towardsdatascience.com/building-a-vae-playground-with-streamlit-aa88a3394c04): Streamlit Web App and Deployment

In this section, we will look at how we can use the code we wrote in the previous section and use it to build a convolutional VAE. This VAE would be better at identifying important features in the images and thus generate even better images.

The best part is that this new model can be built with minimal additional code thanks to PyTorch modules and class inheritance.

### **What is a Convolutional VAE?**

Convolution is an operation commonly used in image processing to extract features of a particular image. Images are usually full of unnecessary information and zooming into any pixel, the surrounding pixels likely have a very similar colour. In Convolutional Neural Networks (CNNs), many convolution filters are automatically learnt to obtain features that are useful at classifying and identifying images. We simple borrow these principles to use Convolutional Layers to build the VAE.

By building the convolutional VAE, we aim to get a better feature extraction process. Even though we are not performing any classification/regression task, we want the latent representation to be as information-rich as possible. With more powerful feature extraction, the decoder can then generate more convincing data points.

Even though this new model uses a new architecture we want to write code efficiently. Good and efficient code uses the **DRY** (Don't Repeat Yourself) principle. To avoid repeating code unnecessarily we will use Inheritance a powerful concept to build our model.

### **What is Inheritance?**

Inheritance is a very powerful concept that is present in Object-Oriented Programming (OOP) languages. It allows users to define objects and then build new objects while retaining some of the functionality of the original object. Inheritance is a pretty extensive topic and there are things like multiple inheritance which I will not go into detail about. check out this for more information about OOP programming in Python and inheritance.

[Inheritance and Composition: A Python OOP Guide - Real Python](https://realpython.com/inheritance-composition-python/)

Actually, inheritance is so common that we have already used inheritance in [Part 1](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-13dbc559ba4b). Even without knowing it, inheritance is used extensively in PyTorch where every neural network inherits from the base class `nn.Module`.

Because of this we only have to define the `__init__` and `forward` methods and the base class will do the rest. The model that we are about to build will take this step further and build upon the VAE that was built in the previous section.

Inheritance allows us to build complicated models in different stages. The previous VAE model we built acts as a skeleton. It performs the reparameterization and implements the KL-Divergence loss.

We can then inherit this class and create a better model that uses an architecture that is more suited to the task.

This model can then be adapted by changing the encoder and decoder. The encoder simply does representation learning and the decoder does generation. These subnetworks can be simple linear layers or complicated networks.

In our convolutional VAE, we want to change these components while keeping everything else identical. This can be easily done using inheritance.

This allows us to avoid repeating a lot of the code. Class methods such as `forward`, `training_step`, `train_loader` will be kept exactly the same and inheritance allows us to copy that over automatically.

### **Code Refactoring**

If you notice carefully, in the previous model. The forward step included the flattening of the vector before feeding it into the encoder. For a Convolution VAE, we don't want to do this flattening as it prevents us from 2D Convolutions.

It seems like to make inheritance work we need to do some code refactoring!

Essentially, code refactoring is making some changes to the code while maintaining the same outward functionality. This means that the code will still have the same behaviour in terms of the inputs and outputs. Refactoring can be done to make the code faster or in our case streamline the code so that we can re-use it somewhere else.

Instead of rewriting the whole forward step, we can refactor our code such that the flattening of the input tensor and the reshaping of it back to 28 x 28 occurs inside `self.encoder` and `self.decoder` instead of being inside the forward function.

This allows the model to be more versatile as it can accommodate for different encoders such as convolution where we do not want to flatten the input vector.

### **Unit tests**

But hold on! Let's not do the refactoring just yet. The worst thing you want to happen is for your model to break when you make code changes. We want to ensure that the VAE model still does the exact same thing after refactoring.

One good way to ensure that your project is still functional after the changes are to write unit tests.

Unit tests are simple scripts that you can run to ensure that your code is working correctly. In the context of our model, it's to ensure that the model we built is still able to train and the gradients are still able to backpropagate well.

For this, we will use pytest which is a powerful library for writing unit tests that also contains useful debugging tools to find out why tests fail.

First, we create a folder in our directory called `tests`. Inside this folder, we create a file named `test_model.py`. This will store all the unit tests required.

Another cool feature of pytest is that it will automatically search for test functions in the package. As long as the function name starts with `test`, pytest will run the test accordingly.

By running `pytest` in the command line, we can confirm that the test passes.

### **Pytorch Modularity**

Now with proper testing systems in place, we can start to make our code changes.

One important thing to understand about PyTorch modules is that they are basically functions. When an input is passed into any PyTorch module, it simply runs some operations and backpropagates the gradients back.

This means that even simple reshape operations can be initialized as a PyTorch object.

We simply take the first line of the old forward function and add that as a module. This way, placing `Flatten()` as a module in the encoder accomplishes the same thing.

Now let's write the code for the Stack Module. For the MNIST dataset, this module reshapes the tensor back into its original shape which is (1,28,28).

In our case, because the images are black and white there is only one channel but let's build a stack module that can work with coloured images too.

To do this, we have to store information about the dataset into the model itself. This is done by passing the original shape of data as parameters into the module. These parameters are the channels, height and width. The forward operation will then be a `view` operation similar to the Flatten Module.

To store these parameters, we need to use the **__init__** function. This allows us to store these parameters as class variables. To do this, we first initialize it as a PyTorch module and this is done by calling `super(self,Stack).__init__()` in the `__init__` function.

Now that we have abstracted these reshaping functions into their own objects, we can use `nn.Sequential` to define these operations as part of the encoder and decoder modules.

And just like that reshaping operations are part of `self.encoder` and `self.decoder`.

Let's run our unit tests to check that the code works.

Nice! The test passes and the code runs as expected.

[pytest documentation](https://docs.pytest.org/en/6.2.x/)

**Building the Convolutional Encoder**

With these changes, we can start to build the Conv_VAE. Let's start with the encoder.

The first part of the encoder is sequential steps of `Conv2d` layers together with `ReLU` activations and `BatchNorm2d` to help speed up training. This step performs the feature extraction while reducing the dimension.

The next part is the flatten step to convert the vector back to a single dimension. The latent representation in the VAE is a single vector we need to get the input to the same shape. This can be done using the `Flatten()` module that we defined earlier. Just import it from the VAE file and we can use it in the encoder.

Moving on to the decoder — the architecture for the decoder is really similar. It's basically the same thing but in the opposite direction.

1. Feed Forward Layer `(nn.Linear)`
2. `Stack` module to convert the linear layer into 2d shapes with channels
3. `ConvTranspose2d` layers that upsample the images and generate images that have larger heights and widths. (Opposite of Conv2d)
4. `Conv2d` layer to clean up the final output

The final layer should output something which has the same dimension as the original shape and the MSE loss can be applied easily.

And believe it or not, we are done here! Python classes will inherit all methods by default so all other functions outside of `__init__` do not have to be defined again. This means everything from training, validation and even `save_images` will be automatically present for use in the new Conv VAE.

### Results!

The images produced by the Convolutional VAE seem to be more defined and there is more variability in the images. Despite using the same latent space dimension, the new model is able to capture and recreate images that show more variation. This shows the power of the improved encoder-decoder network and this difference will be even more prominent when applied to coloured images.

In the next (and final) section, I will be looking at the steps needed to fully deploy the model onto Heroku and create a playground to interact with them!
