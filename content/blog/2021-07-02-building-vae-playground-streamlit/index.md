---
title: "Building a VAE Playground with Streamlit"
date: "2021-07-02"
description: "Deploy a Variational Autoencoder as an interactive web app using Streamlit and Docker, enabling real-time image reconstruction and latent space interpolation."
tags: ["Streamlit", "VAE", "Docker", "Deployment"]
---

# Building a VAE Playground with Streamlit

**With Streamlit creating a deploying a web app can be really easy!**

This blog post is part of a mini-series that talks about the different aspects of building a PyTorch Deep Learning project using Variational Autoencoders.

> [Part 1](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-13dbc559ba4b): Mathematical Foundations and Implementation
> [Part 2](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-part-2-6b79ad697c79): Supercharge with PyTorch Lightning
> [Part 3](https://towardsdatascience.com/beginner-guide-to-variational-autoencoders-vae-with-pytorch-lightning-part-3-9d686d0d85d9#1921-b4c73b02c87): Convolutional VAE, Inheritance and Unit Testing
> [Part 4](https://towardsdatascience.com/building-a-vae-playground-with-streamlit-aa88a3394c04): Deployment

In previous sections we learnt how to train two different types of Variational Autoencoders using PyTorch Lightning. The first is an ordinary VAE using linear layers while the second one is a Convolutional VAE that uses convolutional layers for feature extraction and data generation.

In this section we will look at how to use Docker and Streamlit to create [this web application](https://vae-playground.herokuapp.com/) where we can interact with the models directly. By interacting with the models and getting immediate predictions hopefully we can better understand how to tune VAEs.

#### **Streamlit**

[Streamlit — The fastest way to build and share data apps](https://streamlit.io/)

Streamlit is a great tool for any data science application. With it, you can create beautiful web-apps using pure Python without any HTML, CSS or JavaScript. The best part about Streamlit is that the code is very intuitive and pythonic. Streamlit can help create impressive-looking demos and can be a great tool to help your project come to life!

#### **Designing the App**

This app will be really simple and have 2 features **reconstruction** and **interpolation**.

For reconstruction, we simply pass an image through the VAE and look at the output. From this, we can look at the quality of image reconstruction to assess the VAE.

Interpolation is a bit more interesting. By performing interpolation we can **explore the latent space of the VAE.** First, we take two images from the dataset and perform the encoding. For a VAE, this means getting the μ and log(σ²) vectors and taking a sample from the distribution. This sample gives us one point in the latent probability distribution of our data. We do the same for the second image to get another point.

Here we take points that are equally spaced in the latent probability distribution and run the decoder on these points. This allows us to observe the latent probability distribution and visualise how the points are being mapped. Ideally, we want a smooth transition between the 2 data points.

We can write this in the form of a function inside the VAE class.

The `Conv_VAE` class will also inherit this function and we don't have to rewrite it again.

#### **Streamlit Drawable Canvas**

Now to get the user to interact with the model. Instead of uploading images or choosing images from the MNIST dataset let's create an app where the user can draw directly on the app to create a whole new data point!

Luckily for us, the package `streamlit-drawable-canvas` already does that for us! We can use it to create a region where the user is able to use the mouse to create a drawing and we can use this as the input for our model.

[andfanilo/streamlit-drawable-canvas](https://github.com/andfanilo/streamlit-drawable-canvas)

With this package we can create a drawable canvas anywhere we want. All we need to do is set some parameters like the height, weight, fill color etc. and we we are done! We can use this component in the app and then save the user's drawing as a numpy array.

Besides that, we also need some pre-processing functions. One important thing to note is that the MNIST dataset images are only 28 x 28 which will be too small for us to draw on. Here is what our preprocessing function has to do:

1. Remove the Alpha (Transparency) Channel
2. Convert to Black and White
3. Scale to [-1,1]
4. Convert it to a Tensor with the correct shape
5. Resize the tensor

We can put all this into a function in `app_utils.py` and let our Streamlit app use this.

#### **Model Loading**

Now that we have a way to generate data points we are only left with loading the model!

`vae_models` is a dictionary that maps a string like `"conv-vae"` to the class object `Conv_VAE`. We load the model and set it to `eval` mode and then return it.

What's left is writing some code to create buttons to run the interpolation and believe it or not we're done! All that's left is to run `streamlit run app.py` in the command-line and then go to `localhost:8501/` to visit the app.

Using Streamlit we can create a very professional-looking web application using tools that we are very comfortable with and do this in a very short amount of time.

In the `saved_models/` directory there are 6 different models that you can play with all with different α values. To recap, our loss function is `MSELoss * alpha + kl_loss` which means that with higher values of α, the model prioritizes image reconstruction quality over latent space regularity.

Great, now that our app works, let's share it on the web. To do this we will be using Docker to containerize the app and deploy it on a Heroku dyno.

### **What is Docker?**

Docker is a containerization tool. Allows for reproducibility by taking a snapshot of the current environment and creating an isolated environment to run the application. This allows us to ship our code and run it on any device that has docker. Besides containerizing applications, we can even use Docker to create configurable and reproducible developer environments.

What we need to do is to create a `Dockerfile` which contains all the instructions that Docker needs to create the container. This container will contain all the files we need and also have the same environment as us to run the app.

For a simple Python application like this one, there are 4 main components.

1. **FROM python:3.8-slim-buster**

Docker images are built using layers which allows for Docker to quickly build images from existing ones without having to build them from scratch. By starting from a Python image, what we get is a Linux Ubuntu Distribution that contains some important python packages and has Python 3 installed.

2. **WORKDIR and COPY**

The `WORKDIR` command creates a working directory for the container. This will then serve as the `./` path and prevents the container from being too cluttered. The `COPY` command simply copies all the necessary files to the image. Similar to .gitignore we can create a .dockerignore to specify any files that we don't want to copy over such as the dataset that we are using.

3. **RUN pip3 install -r requirements.txt**

`RUN` allows docker to run any terminal commands required for the project. We can run pip install to install the packaged required for our project. One important thing to note is that we install the CPU-only version for PyTorch. This prevents the need for installing additional CUDA drivers and keeps the container small.

4. **CMD**

The final command to start running the app. This is basically the terminal command used to run Streamlit on our local environment.

First, run `docker build -t <name_of_image> .` in the command line. This tells Docker to look in the current directory for the Dockerfile and build an image using this. This step should take quite a while because PyTorch is quite a big package.

Once the image is built, we can create a container with the container using the command `docker run`.

By default, the container is completely isolated from the external environment, and to access our app we have to open a port using the `-p` flag. The full command to do this is `docker run -p 8501:8501 <name_of_image>` and we can see the app at `localhost:8501/`.

This might seem a bit long-winded but the benefit of dockerizing our application is that we can share it with other people without any issues. We can push the image to DockerHub (Github for Docker Images) and anyone can run the app with completely no issues. Besides that, containerization can also help when deploying the application.

#### **Deployment**

Great now for the final part deployment to the web. For this, we will be using Heroku a PaaS (Platform as a Service) that allows us to deploy web applications without having to worry about maintaining infrastructure. which is really easy to use and the free tier is usually sufficient for personal projects. There are a couple of ways to deploy to Heroku but we will be the container approach.

After logging in to a Heroku account, we first need to create an app. We can create an app very easily from the dashboard by giving the app a name and setting the region. Remember the app name because we will be using it for the deployment.

One important caveat about using Heroku is that ports are randomly assigned to different apps. The port that Heroku supplies the app is not fixed but it will be given as the environment variable `$PORT`. Because of that, we have to make a small change to the previous Dockerfile to use the `$PORT` environment variable instead of assigning the default port of 8501.

### Final Deployment Steps

First step would be to login to Heroku:

`heroku login`

Then, we specify the docker image for Heroku to build with:

`heroku container:push -a <app_name> web`

After this command succeeds, the only thing left to do is release the app:

`heroku container:release -a <app_name> web`

And that's it! The app is now live on the URL that Heroku provides.

Hope that this post shows you how building a web app can be very easy using Streamlit as well as some of the steps that are required to deploy a web app!

Feel free to check out the full code on GitHub and any feedback is greatly appreciated!

**Github**: [https://github.com/reoneo97/vae-playground](https://github.com/reoneo97/vae-playground)
**LinkedIn**: [https://www.linkedin.com/in/reo-neo/](https://www.linkedin.com/in/reo-neo/)
