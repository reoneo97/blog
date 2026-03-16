---
title: "Leveling up your Machine Learning Projects"
date: "2021-12-29"
description: "A practical guide to structuring PyTorch deep learning projects using PyTorch Lightning, Pydantic config validation, and modular code organization for scalable experimentation."
tags: ["PyTorch", "Machine Learning", "Software Engineering", "PyTorch Lightning"]
---

# Leveling Up Your Machine Learning Projects

**A practical guide on how to structure machine learning projects**

Starting out in data science, notebooks are your friend. They are great at being multi-purpose tools to visualize and explore the data but are not the best as your project becomes more complicated.

For such projects, we will want code that is more structured and scalable to work with different types of architectures and datasets.

In this blog post, I'll be sharing a simple and general project template that can be used for your deep learning projects. We will see how to write good reusable code for PyTorch projects and also how to structure our Python projects better!

Follow along with the code: [GitHub - reoneo97/pytorch-project-template](https://github.com/reoneo97/pytorch-project-template)

#### **Our Arsenal**

Before going into the structure of the project let's take a look at the Python packages that we will be using.

1. **PyTorch**
   PyTorch, developed by Facebook has been my go-to library for Deep Learning projects.
   What I really like about PyTorch is its flexibility and modularity. Models are built using the `nn.Module` class and many different components can be easily pieced together using the `forward` function.
2. **PyTorch Lightning**
   PyTorch Lightning addresses the biggest drawback about PyTorch which is the amount of boilerplate code required. Here we use **PyTorch Lightning to train our vanilla PyTorch models**. We do this by using the `pl.LightningModule` that abstracts most of that ugly code away.
3. **Pydantic**
   As your machine learning project grows, the number of hyperparameters can grow quite large as well. Most projects will use a YAML configuration file to specify all these details. That's where Pydantic comes in! Pydantic provides typing validation for the config file and that helps to ensure that everything in your project works smoothly.

### **Project Structure**

In this project, we will be building a simple CIFAR 10 image classifier but we will structure it like a Python package instead of using notebooks.

```
|-- project
|   |-- __init__.py
|   |-- config.py
|   |-- datasets
|   |   |-- __init__.py
|   |   `-- dataset.py
|   |-- experiment.py
|   `-- models
|       |-- __init__.py
|       `-- conv.py
|-- requirements.txt
|-- config.yml
`-- main.py
```

We will have our root package as `project`. In this package, we have 3 important components:

1. `models/` — This directory will house the PyTorch modules used to create the ML models.
2. `datasets/` — Contains the dataset and DataLoader classes used to train the model.
3. `config.py` — Contains code to load, parse and perform validation on the config file.

#### **Models**

Neural Networks are instantiated in PyTorch using the `nn.Module` class and this directory will contain all the class files.

For this project, we want the code to be general and allow for dynamic building of the architecture. The code should take in parameters like the number of layers, layer sizes, convolutional sizes etc., and build the model based on that.

In the code, we pass in a list of dimension sizes into the model and it will generate convolutional layers based on that list of sizes.

Writing the code in such a way allows us to perform experimentation substantially faster by only having to change parameters fed into the model and save us the need to go into the code itself.

#### **__init__.py**

The `__init__.py` file is used to instantiate the directory as a python package but we add additional functionality to it to make our workflow smoother.

In the file, we can specify specific classes/functions that can be imported without having to access individual Python files. This is done by defining a `__all__` list and specify the different classes/functions to be imported.

In our case, we want our `__init__` file to be slightly different. What we are looking for is a way to use strings to **define the type of model architecture**.

This can be accomplished by creating a dictionary storing each PyTorch module with a string as a key (`Dict[str:nn.Module]`). This allows us to use strings in the config file to index the dictionary and choose the model that we want to use. We can then import this dictionary into the main script later.

> `StackModel` is just another convolutional network with ResNet layers, check out the source code to find out more!

#### Datasets

In this directory, we will place all the code that is necessary for loading different datasets for the model. For our project, we will be using the CIFAR10 dataset from PyTorch but in some cases, it may be necessary to build our own dataset classes.

For our case, we write a simple function that will return a `DataLoader` by passing in 2 parameters, the path for the data and the batch size. This function will later be used when we write the code for training.

#### **Project Configuration**

One important objective for writing good code for machine learning is to change the models **without having to change any code.** This is why we need a config file, to store important parameters and variables in a single place that allows us to modify them quickly.

There are many different ways of writing config files but as a personal preference, I like to use YAML files. YAML files essentially encode the variables as key-value pairs and this can be parsed by Python and loaded as a dictionary.

This dictionary will then be converted to a Pydantic object. Essentially, Pydantic helps us to define classes with a specific set of typed variables. This helps us to validate the hyperparameters being fed into the model ensuring that all required hyperparameters are present and that they are of the correct type.

Defining any Pydantic object is simple, we only need to inherit the `BaseModel` class and define the variables inside the model. For each variable being defined, we also need to supply the type of that variable and Pydantic will help to do the necessary conversion/validation. We can also use the `Optional` type to specify parameters that have a default value.

Besides performing typing validation, Pydantic also allows us to write simple validation tests to make sure that the hyperparameters being fed into the model are valid. One simple example can be to ensure that the values determining the architecture are non-negative.

For this project we also want to separate the configuration into 3 different parts:

1. Model Config
2. Training Config
3. Experiment Config

This helps structure the config file slightly better and helps us to find the hyperparameters a bit more easily.

Once the Pydantic base models are created, all we need to do is create a function to load the config file, read it and then convert it to the Pydantic object.

This Pydantic object will later be imported into our `main.py` file and the parameters used to start our training.

#### **PyTorch Lightning**

Once all these components are completed, we can begin to write PyTorch Lightning code that will get everything to work together.

PyTorch lightning is a package that is useful on top of vanilla PyTorch and allows for building models without having to use a lot of the boilerplate code commonly used.

Instead of writing the boilerplate code for training/loading etc., we write class methods like `training_step` which returns the loss, `train_dataloader` which returns the DataLoader and PyTorch lightning does the rest. All our PyTorch lightning model takes is the model (a PyTorch module) and several parameters, and it will perform the gradient descent steps needed to train the model.

Let's take a look at the `training_step` function. This function takes in a batch of training data as input and returns the loss from that batch. PyTorch lightning will then do the backpropagation and optimization under-the-hood to train the model.

Firstly, we pass the input into the model. If you recall, `model` is passed in as a class variable which we will use in the forward function. This can be simply done by using `out = self.model(input)`. Next, we use this output to calculate the loss function and in this case, we use `CrossEntropyLoss`. All that's left is to return the loss and we are done!

#### **Final Script**

Once everything has been done, the last file we need is the python script to run everything.

The only thing that this script has to do is import the classes from the `project` package and run the training code.

In the first section of the code, we are building the model that will be trained. We first use the `models` dictionary and index the model we want to use from the config file. Then we instantiate the model based on the `model_config`. This is done by converting the Pydantic object to a dictionary and use **keyword argument unpacking** `**config.dict()` to create the object.

The next section is to train the model. We first create the `Experiment` class and `Trainer` class in a similar way to the model. Then we use the trainer to fit the model and that's it! Most of the heavy lifting has been done in the earlier sections and we can have a very clean `main.py` script for training.

---

And with that, the project is complete! The project template has all the necessary components to train a good model while still having enough flexibility to be adjusted to different scenarios easily.

While this template is pretty overkill for the example project, it's meant to be a stepping stone and can be expanded as the project increases in complexity. Properly structuring your code is a good practice that will help make it more readable and useable especially in professional settings.

### Moving forward

This template is only the tip of the iceberg and there are a lot of other ways to improve on it and make it useful for your workflow. Here are some tips:

**1. Reading Code**

The best way to write good code is to read good code. For this I would recommend reading the source code for scikit-learn. Scikit-Learn comes with tonnes of different models, feature transformers, and utility functions and yet everything is neatly packaged together and easy to use.

[GitHub - scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn)

**2. Deployment of Machine Learning Models Course**

If you are interested in taking your ML engineering skills to the next level, I definitely recommend this course. It taught me about using Pydantic for config validation and there is a lot more content in there like writing unit tests and how to deploy your models in an API.

[https://www.udemy.com/course/deployment-of-machine-learning-models/](https://www.udemy.com/course/deployment-of-machine-learning-models/)

---

Connect on LinkedIn: [https://www.linkedin.com/in/reo-neo/](https://www.linkedin.com/in/reo-neo/)
