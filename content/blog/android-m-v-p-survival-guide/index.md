---
title: "Android M V P: Survival Guide"
description: "New to Model View Presenter on Android? This is what you need to know, and nothing more."
pubDate: 2016-10-19
category: "Architecture"
tags: ["MVP","Architecture","Android"]
draft: false
note: "Written in 2016. Android and its tools change fast, so some details may be outdated."
origin:
  platform: Medium
  url: https://medium.com/@be.betr.codr/android-mvp-survival-guide-b2094ab79f78
cover: "./images/01.png"
coverAlt: "Diagram of the MVP pattern: the Presenter sits between the Model and the View. The model sends change events to the presenter, the presenter updates the model and the view, and user events flow from the view to the presenter."
---

This is a survival guide for android developers new to the Model View Presenter (MVP) pattern. This is simply what you need to know about Android MVP.

### What is MVP?

MVP is an application development pattern derived from the famous [MVC](https://en.wikipedia.org/wiki/Model%E2%80%93view%E2%80%93controller) to build user interfaces. It’s based on the separation of concerns, in particular the three concerns in the name (Model, View and Presenter).

MVP structure

### Model

This represents data. It is responsible for managing data such as fetching it or saving it using APIs/services/storage.

### View

This is the User interface. It handles data visualization and user interaction.

### Presenter

It takes events from view or model and after business logic operations, it updates them back.

### Why use MVP?

![Animated GIF of a tense-looking man, subtitled “I know why”.](./images/02.gif)

[giphy.com](http://giphy.com/)

MVP is not the only pattern for Android Architecture so what does it make it a good choice? I will give you some pros and cons of using MVP on your android project. Based on these, you will understand if it fits to your app.

Pro:

1. Your code is more testable. (Less Android Framework dependency.)
2. Your app is maintainable. (Code is easy to change.)
3. Your app is scalable. (Ability to handle growth.)
4. Your code is independent of UI, databases.
5. Your code is more clean. (Activities and Fragments will become shorter.)

Con:

1. A lot of new files.
2. A new way of thinking.
3. Learning curve.

### How to use MVP?

MVP works with 3 layers: the model, the View and the layer in the middle the Presenter. Each layer interacts just with the one near to it. The Presenter can interact with the View and the Model.

To understand how to use MVP, we need to go deeper on the role of the Model, the View and the Controller.

### Model

The model handles all about the data. It answers the user requests from the presenter and handles all data sources(API, Database, files, etc). It can also notify the Presenter about data changes.

### View

It informs the Presenter of relevant lifecycle events and user actions. It includes Activities, Fragments and anything that extends the Android View class.

### Presenter

It contains all the logic and knowledge about what, how and when to display in the user interface. It receives the View requests based on UI events. It receives data from the Model based on data changes. It notifies the View about data to be displayed. It notifies the Model about data to be changed.

### And Now what?

#### Some rules.

![Animated GIF of a park gate with a sign reading “No cycling, no fishing, no smoking, no dogs”.](./images/03.gif)

[giphy.com](http://giphy.com/)

Now let’s see the MVP rules:

* User interacts with the View.
* There is one-to-one relationship between the View and the Presenter (One View is mapped to only one Presenter).
* The View has a reference of the Presenter but has not reference to the Model.
* The Presenter is implemented with native java code.

#### Show me the code.

NetflixShows is an Android application which gives you information about Netflix Tv Shows.

![Diagram of the NetflixShows app: a screenshot of the TV shows list screen (the view, TVShowsActivity) linked to ShowPresenter, which is linked to ShowModel.](./images/04.png)

The code is on github: ​<https://github.com/WillyShakes/NetflixShows>

#### If you liked this post, make sure to 💚 it and follow me on [twitter](https://twitter.com/ewilly1).

### For More Information

[**MVP for Android: how to organize the presentation layer**  
*MVP (Model View Presenter) pattern is a derivative from the well known MVC (Model View Controller), which for a while…*antonioleiva.com](http://antonioleiva.com/mvp-android/ "http://antonioleiva.com/mvp-android/")

[**MVP With Better Naming of implementation classes & DRY Principle**  
*Nowadays MVP is a very trending topic in android community. But No matter how many advantages it offers, we doomed with…*medium.com](https://medium.com/@kailash09dabhi/mvp-with-better-naming-of-implementation-classes-dry-principle-e8b6130bbd02 "https://medium.com/@kailash09dabhi/mvp-with-better-naming-of-implementation-classes-dry-principle-e8b6130bbd02")

[**A brief introduction to a cleaner Android architecture: The MVP pattern**  
*As the Android platform has been maturing, developers found that the standard approach to organise the architecture and…*davidguerrerodiaz.wordpress.com](https://davidguerrerodiaz.wordpress.com/2015/10/13/a-brief-introduction-to-a-cleaner-android-architecture-the-mvp-pattern/ "https://davidguerrerodiaz.wordpress.com/2015/10/13/a-brief-introduction-to-a-cleaner-android-architecture-the-mvp-pattern/")

[**An Introduction to MVP on Android**  
*Programming for Android may be tricky due to several reasons. One of them is the poor separation of concerns. If some…*www.ackee.cz](https://www.ackee.cz/blog/an-introduction-to-mvp-on-android/ "https://www.ackee.cz/blog/an-introduction-to-mvp-on-android/")

[**Android Code That Scales, With MVP - Engineering - Code with purpose with our engineering team.**  
*It's always easy to write a Hello World application, the code looks simple and straight forward and the SDK feels very…*engineering.remind.com](http://engineering.remind.com/android-code-that-scales/ "http://engineering.remind.com/android-code-that-scales/")
