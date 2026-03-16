---
title: "My Data Science Internship: The Start-up experience"
date: "2021-06-21"
description: "Reflections on a 6-month data science internship at AiPalette, covering NLP projects, data engineering with ElasticSearch, and the advantages of working at a startup."
tags: ["Data Science", "NLP", "Career", "Internship"]
---

# My Data Science Internship: The Start-up experience

Two weeks ago, I ended a 6 months internship at AiPalette. I have learnt so much from working there and have walked away a much better data scientist.

I learnt a lot more from this than I initially expected. While big tech companies are still the dream job for most data scientists, there can be so much more to learn at smaller start-ups especially if you're just starting out in the industry.

### **What is AiPalette?**

[AiPalette](https://www.aipalette.com/) is an analytics company that leverages big data and machine learning to analyse and predict trends in the F&B industry. We use Natural Language Processing (NLP) to distil the millions of data points that are generated monthly to track consumer needs and changes in taste preferences. This is all done over many regional and global markets, using proprietary and customised NLP models for all the different languages in the South-East Asia region.

#### **My experience**

While I was there, I worked on a variety of different tasks. I could be helping with the NER engine one day and writing cleanup scripts for Mandarin data the other. All my tasks were NLP focused but I had the pleasure of working on and seeing different parts of the company's operations. That being said I would like to highlight the two big components which were pretty impactful to me

#### **Data Engineering**

While I was largely familiar with Data Wrangling, working at AiPalette gave me the opportunity to work with huge datasets with millions of data points spanning many different languages.

This of course was very different from the significantly smaller datasets which I was used to and required a different set of tools. I learnt how to use technologies from the Elastic Stack, using ElasticSearch queries to write ETL pipelines, Kibana to run large-scale aggregations to transform the data into the useable form. I always understood the limitations of using Pandas for data-wrangling but having the hands-on experience was something different. Working on these huge datasets helped me appreciate the new tools that I was equipped with and see why what I was working with simply didn't cut it.

In addition to learning document-oriented databases like ElasticSearch. I also got to work with Neo4J, a graph database that had a completely different syntax from what I was used to. There was definitely a steeper learning curve for Neo4J as performing Cypher queries were a lot less intuitive but it was worth it nonetheless. Graph databases were really cool and allowed you to instantly visualise complex relationships between different objects. It was pretty cool to work with a powerful tool like Neo4J and generate graph-based analytics for clients.

#### **Screen Winner**

My main project while I was there was developing Screen Winner. It was a project that was in its very early stages but would eventually become a core feature of the company. Knowing that I was pretty excited (and also pretty worried) when I was assigned to the project.

The project was to build a model that can evaluate new food products based on a description of the product. The model will then score the product based on a couple of criteria. Sounds simple on paper but rather difficult to implement.

The main difficulty of the problem is that is an unsupervised learning problem. Labelled data is scarce and very hard to obtain which makes model evaluation a tricky process. Personally, I really enjoyed the challenge as it forced me to brainstorm for unique solutions to the problem instead of relying on standard algorithms to get by.

One of my key contributions to the project was developing an embedding model that was used to evaluate the originality of different products. This was an NLP based approach where ingredients such as "Chicken", "Chocolate", "Milk" and themes such as "Spicy", "Colourful" and "Gluten-free" were used as tokens to form a product description "sentence". Using this approach, we were then able to use word2vec algorithms (Skipgram, GloVE) and publicly available product description datasets to derive a latent space for various product terms. This vector space was able to capture the semantic meanings of the component tokens for our use case. Similar ingredients were clustered together with words that were used to commonly describe them. These embeddings were then used to build the model to evaluate the originality of different products.

Besides just working on the data science/machine learning aspect of the project I was also given the space to experiment with model deployment. Together with my mentor, we mapped out the different API endpoints that were necessary for the new feature and brainstorm how to go about implementing them. I learnt about how to use Flask to build the different API endpoints, use AWS S3 to interface with the app and provide cloud storage and containerizing the entire application using Docker for final deployment.

All in all, working from the ground up on a completely new feature was a very rewarding experience, it helped me understand the different steps required to get a machine learning project from a Jupyter Notebook into an application that can deliver value for the user.

### **Why a Startup?**

While my experience is of course just one story, I believe that it would have been difficult to obtain a diverse experience if I were working in a larger corporation. Smaller startups do have their benefits even if you are an employee in one of them.

**Becoming more "full-stack"**

While most of the startups will still have roles like "Software Engineer", "Data Engineer" and "Data Scientist" there is a lot more overlap between the different roles.

As an intern in a startup, your job scope is a lot more fluid and there is a greater amount of space to experiment and work on different aspects that you are interested in. It's pretty cool to be able to look at the big picture and see where your work ties in with everybody else's.

Before I joined AiPalette, I was only familiar with just one small section of the data science process. I knew how to do Exploratory Data Analysis, train models and validate them but everything else was pretty foreign to me.

I knew how to perform simple ETL steps but had no idea about how and why scalable, robust data engineering pipelines are needed.

I could make interesting visualisations but had no idea what an API was or how to create a demo where users can interact with the model and generate real-time predictions.

All these were important skills that I picked up. While it's important to specialise and find your niche, having exposure to all steps in the ML project lifecycle is definitely important. Besides being good exposure, it helps immensely when working on your own projects. Thanks to the skills that I picked up during this internship, I am close to deploying my very own model!

**Seeing the Big Picture**

Being part of a smaller organisation lets you see the big picture. In a big company, you might sometimes not understand the purpose behind the plans. Your job might be to simply optimise a particular model and increase its accuracy but you won't get understand how this task ties in with the business needs of the company.

In a startup, there are significantly fewer layers between you and the top executives and you get to how every small task fits into the bigger picture.

That also means you play a bigger role in the company. You'll be given more roles and responsibilities and while that may seem daunting, it also gives you more opportunities to apply yourself and showcase your abilities.

**Improving Adaptability**

Working in a startup exposes you to a more diverse array of tasks. It's pretty common to have to work on something completely new every week or so. Things move at a much faster pace in a startup and as an intern you will have to adapt accordingly. Working in a fast-paced environment forces you to learn faster and develop systems for yourself to stay on top of your work. This experience has definitely made me a more adaptable developer, I learn more quickly and work more independently.

### **Finding the right startup**

One very important mention is that not all startup experiences can be great. I have heard of cases from friends where startups or even smaller companies hire data science interns despite not having a data science team. These startups don't have the resources to have an in-house data science team and simply hire interns to get "budget" analytics.

Such an experience can prove to be pretty disillusioning and you won't get the desired mentorship and guidance.

If the end goal is learning, it's important to make sure that the company that you'll be working at gives you opportunities that you will not have if you were just working on projects at home.

Internship search is a daunting process and can be even more overwhelming when applying to a startup. Besides getting the company to pick you, you also have to pick the right company.

With that in mind, I would like to end by introducing the SgInnovate Summation Programme. It's a Singapore-based apprenticeship program where you are attached to a mentor at one of the many startups that they sponsor. The amazing thing is that all these start-ups are building innovative products using cutting-edge, state-of-the-art technologies with tremendous growth potential. Besides just the internship itself, you also get access to up-skilling workshops, networking sessions and even competitions where you team up with other apprentices.

During some of the organised networking sessions, I was able to talk to other interns from companies under the "Deep Tech" track and they had great experiences as well. The mentors there are all very experienced and knowledgeable and the company gives you lots of opportunities to learn.

[Summation talent - SGInnovate](https://www.sginnovate.com/apprenticeship/talent)

Besides the Summation Programme, you can also check out AiPalette directly! If you're interested in Natural Language Processing, time-series analysis or just want to see how Machine Learning can be applied in the food industry please check them out! The work culture is great, everyone feels valued and there is a lot of opportunities to learn and grow.

[Accelerate your Innovation Process with Ai Palette](https://www.aipalette.com/)
