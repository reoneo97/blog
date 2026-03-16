---
title: "Designing a Chemical Reactor with Data Science"
date: "2022-04-05"
description: "How data science skills — simulation, visualization with Streamlit, and Bayesian optimization — can be applied to design and optimize a chemical reactor as a final year project."
tags: ["Optimization", "Streamlit", "Bayesian Optimization", "Data Science"]
---

# Designing a Chemical Reactor with Data Science

Final Year Project. The last obstacle between a college student and working life. As a Chemical Engineering student, my final project involved me having to design and optimize a chemical reactor.

Personally, my goal was not to get the best grade but approach it as a data science problem, showcasing all that I have learned through my (ongoing) data science journey of 3.5 years. This is how I did it.

This project can be divided into 2 phases: Simulation and Optimization. In this blog post, I'll talk about the different data science skills that helped me to tackle this problem.

### Simulation

Like many things in life, the mechanisms of a reactor can be described and predicted accurately with a couple of equations. The goal of the simulation program is to be able to predict (or to be more accurate, calculate) what the output of the reactor will be like depending on the parameters. Given parameters like the length, diameter, and temperature of the reactor, the simulation has to calculate the amount of chemical product that is produced by the reaction.

Unlike a regression problem in data science, this process is entirely deterministic. That being said, most equations that describe a reactor are partial differential equations that can be very difficult and computationally expensive to solve.

One vital skill of a data scientist is the **ability to turn mathematical equations into code**. Given the equations in a textbook or research a paper, a good data scientist should be able to implement these ideas either completely from scratch (using Numpy) or together with automatic differentiation libraries like PyTorch.

For this project, I had to revisit old textbooks about heat transfer and reaction kinetics and transfer many of these long equations to Python Code. As an added challenge, I tried to solve these equations using only Numpy without relying on packages like Scipy to solve the PDEs.

### Visualization and Dashboards

Another important skill in a data scientists' arsenal is **visualization**. Being familiar with visualization and plotting libraries allowed me to create a dashboard to illustrate the different conditions of the reactor. For this, I used Streamlit and Plotly which are both amazing packages for building interactive dashboards.

Streamlit adds interactivity by having easily programmable sliders to vary different parameters in the simulation. It also allows for using time sliders to visualize more information than just 2 dimensions. Plotly on the other hand helped me to create stunning visualizations with just a few lines of code. It also supports built-in "hover" features to quickly obtain the value of a particular point in a sea of data points.

### Coding

**Writing good code and structuring data science projects** well is a recently acquired skill. That being said, I have but it is really essential. Initially, structuring your code well instead of just using a Jupyter Notebook can be a little time-consuming, but it pays huge dividends in the long run. For big projects where there are many different machine learning models to try, having a good code structure can prevent having to rewrite the same lines of code over and over again. It also makes the code more understandable and easier to collaborate with others on the same project.

> Check out my blogpost on this topic: [Leveling up your Machine Learning Projects](https://towardsdatascience.com/leveling-up-your-machine-learning-projects-317da9c787fe)

In the context of my FYP, this meant writing classes and abstractions for many different components in the reactor. `Reaction` would be a base class with certain parameters and functions and we can then define `EquilibriumReaction` on top of that, reusing the same methods. A realistic reactor `RealPFR` is simply a subclass of a simpler idealized `IdealPFR` which can further be modeled as an inherited class from the base `Reactor` class.

Having intermediate and base classes helped me develop the code much faster, building on top of code already written and not having to start from scratch whenever I wanted to try and implement a different reactor set-up.

### Optimization

The second phase of the project was **optimization**. Essentially, the task is to choose the best reactor according to certain metrics.

This is where the parallels with Data Science become a lot more apparent. All machine learning algorithms can be viewed from an optimization lens and it's important for data scientists to have a good understanding of optimization.

When performing optimization we want to maximize or minimize some particular objective. For a classification problem, this metric is commonly precision or recall. Since this metric can be difficult to optimize explicitly, machine learning performs optimization on a separate function like Negative Log-likelihood (NLL).

However, in this particular context, there are two optimization objectives: Cost (C) and Conversion (X). **Conversion** refers to the amount of reactant that was converted to product, while **cost** is simply the cost of the entire reactor setup. In this case, we want to maximize X and minimize C which is identical to maximizing -C.

Since both objectives are equally important a simple way is to design a loss function (or utility function) that takes in both terms. Conversion has a range of [0,1] while cost has a range of ≈ [10⁶, 10⁹] so we can use scaling to make them have equal weights.

Optimizing the parameters for the reactor is really similar to optimizing the hyperparameters of a machine learning model. Both functions are not continuous and will require no-gradient methods to optimize them. Common optimization methods like Simulated Annealing or Particle Swarm Optimization can be used but I decided on Bayesian Optimization, a common algorithm for tuning model hyperparameters.

Bayesian optimization (using the `bayes_opt` library [1]) is a probabilistic optimization technique. It relies on creating a Gaussian Process candidate function and gradually updates the function as it gets more information. In the first phase, Bayesian Optimization explores the search space randomly, mapping out the topology of the objective function. Subsequently, the algorithm will begin to sample multiple points where there is a high likelihood of finding an optimum. Essentially, the algorithm starts to exploit areas of high certainty to gradually converge towards an optimum.

From the Figure above we can see this process in action. The model begins sampling points randomly in the Exploration (blue) phase. The movements in the Optimization (green) phase are a lot more systematic and the model finally converges to an optimum temperature of around 410K for the reactor. At any point, Bayesian Optimization will consider the entire sample space and as a result, will be less likely to converge towards a local optima.

### Final Thoughts

Breaking into Data Science as a Chemical Engineering student has been a rather tough journey. After countless hours of studying on Udemy, taking extra math classes in college, and completing 2 data science internships I am now excited to embark on the next stage in my data science journey. This project while Chemical Engineering focused, has allowed me to demonstrate my data science skills and has cemented my belief in the versatility and potential of leveraging data science skills to solve any problem.

#### **Check out the code at:**

[GitHub - reoneo97/reactor-sim](https://github.com/reoneo97/reactor-sim)

#### **References**

[1] F. Nogueira, "Bayesian Optimization: Open source constrained global optimization tool for Python". 2014 — . [Online] Available: [https://github.com/fmfn/BayesianOptimization](https://github.com/fmfn/BayesianOptimization)
