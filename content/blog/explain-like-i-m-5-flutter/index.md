---
title: "Explain like I’m 5: Flutter"
description: "A mobile UI framework made by Google, free and open source. Everything to start with Flutter, in simple words."
pubDate: 2018-04-16
category: "Flutter"
tags: ["Flutter","Dart","Mobile"]
draft: false
note: "In 2018 I explored Flutter for a short time. Then I decided to go deep on Android, where my expertise is. I keep these articles here as part of my journey. Written in 2018, so some details may be outdated."
origin:
  platform: Medium
  url: https://medium.com/@be.betr.codr/explain-like-im-5-flutter-b722bede3552
cover: "./images/01.png"
coverAlt: "Title card reading “Explain me like I’m 5: What is Flutter and how to use it to create a mobile application”."
---

Explain like I’m 5 years old — What is Flutter and how to use it to create a mobile application.

If you’re reading this you are not 5 years old but this is my attempt to give a complete and simple guide on Flutter.

### In a nutshell

### Flutter comes down just to this:

1. mobile UI framework

2. made by google

3. helps to craft high-quality native interfaces on iOS and Android

4. free and open source

5. Fast Development experience

If you need to create a beautiful and high performance Android and iOS application in a reccord time, Flutter is your answer.

#### What do you need to setup Flutter?

* Operating System of 64 bit (Windows, MacOs, Linux)
* Disk Space: Windows — 400 MB, MacOs — 700 MB, Linux — 600 MB
* Tools: Windows (git), MacOs-Linux (bash, mkdir, rm, git, curl, unzip, which)
* Get the Flutter SDK
* run “flutter doctor” on command prompt or POWER SHELL. Running flutter doctor shows any remaining dependencies you may need to install.

#### What language do you need to create app with Flutter ?

![Dart logo.](./images/02.png)

Dart is the programming language used to create application with Flutter.

> Dart is a general-purpose programming language originally developed by Google and later approved as a standard by Ecma — Wikipedia

Dart language is a cool language:

it’s familiar and easy to learn for developers

it’s Class-based and optionally typed

It has a cool Asynchronous Library (Future and Stream)

Dart helps to create an easy to understand layout for your UI

### Story

“sky” → Flutter Alpha → Flutter Beta

> The first version of Flutter was known as “Sky” and ran on the [Android](https://en.wikipedia.org/wiki/Android_%28operating_system%29 "Android (operating system)") operating system. It was unveiled at the 2015 [Dart](https://en.wikipedia.org/wiki/Dart_%28programming_language%29 "Dart (programming language)") developer summit — Wikipedia

It has been released to the world in May 2017 in a stable release Alpha.

Flutter is now in Beta from February 27, 2018.

### Tooling

Flutter comes with a CLI with a bunch of useful commands.

#### Interesting commands:

**doctor**: Show information about the installed tooling.

This command is vital to know if there is something dependencies missing.

**logs**: Show log output for running Flutter apps.  
**screenshot**: Take a screenshot from a connected device.  
**test**: Run Flutter unit tests for the current project.  
**trace**: Start and stop tracing for a running Flutter app.  
With this command you can trace and measure wall/CPU time.

### Widgets

> In Flutter, everything is a widget

What is a widget ?

> *EACH WIDGET IS AN IMMUTABLE DECLARATION OF PART OF THE USER INTERFACE.*

> *flutter.io*

Let’s create some simple widget together:

**a text**

```java
new Text(“Flutter Quotes”)
```

**a styled text**

```java
new Text( ‘Welcome to FlutterAuth,’,  
 style: DefaultTextStyle.of(context).style.apply(fontSizeFactor: 1.5),  
),
```

**a button**

```java
new FlatButton( child: const Text(‘FLAT BUTTON’),   
onPressed: () {  
 // Perform some action   
},   
),
```

#### Stateless versus Statefull

There are two kind of widget:

**Stateless Widget** — these one don’t changes. Example: A text Widget with a constant string.

**Stateful Widget** — these one have a state and can change. The state is one or more values. When the state values changes, the Widget will be redrawed on the screen.

### Testing

How to test in flutter ?

In Flutter we have 3 kinds of test:

* [Unit testing](https://flutter.io/testing/#unit-testing): when you want to test a piece of code like a function.

Tests are run on local Dart VM with a headless version of the Flutter Engine.

* [Widget testing](https://flutter.io/testing/#widget-testing): helps you test a single widget.

Test are run on a simulator, an emulator or a device.

* [Integration testing](https://flutter.io/testing/#integration-testing): for UI automated test.

> *If you are familiar with Selenium/WebDriver (web), Espresso (Android) or UI Automation (iOS), then Flutter Driver is Flutter’s equivalent to those integration testing tools. In addition, Flutter Driver provides API for recording performance traces (a.k.a. the timeline) from actions performed by the test. — flutter.io*

Test are run on a simulator, an emulator or a device.

### Use cases

* [Hamilton](https://itunes.apple.com/fr/app/hamilton-the-official-app/id1255231054?mt=8&ign-mpt=uo%3D4) — Introducing Hamilton — The Official App. Fans’ access to all things Hamilton: An American Musical.

![Screenshot of the Hamilton app on a phone, showing the lottery screen.](./images/03.png)

* [Newsvoice](https://itunes.apple.com/se/app/newsvoice/id1208421834?l=en&mt=8) — Newsvoice shows all the news and perspectives from high quality sources in one place.

![Screenshot of the Newsvoice app on a phone, showing a news feed.](./images/04.png)

* [Bendometer](https://itunes.apple.com/us/app/bendometer/id772557902?mt=8) — “Harmonica tuner”. Learn how to play bends on your harmonica.

![Screenshot of the Bendometer app, a harmonica tool, with its settings menu open.](./images/05.png)

* [Ecuestre Digital](https://itunes.apple.com/mx/app/ecuestre-digital/id1183799348?mt=8) — Ecuestre Digital provides real-time results and video streaming of Equestrian Events.

![Screenshot of the Ecuestre Digital app, showing its side menu in Spanish.](./images/06.png)

* [Scrumizer](https://play.google.com/store/apps/details?id=com.robbieone.scrumizer) — Scrum master and product owner certification trainer by [Robert Felker](https://www.linkedin.com/in/robert-felker/)

![Screenshot of the Scrumizer app showing a quiz question about Scrum values.](./images/07.png)

* [Hookle](https://www.hookle.net/) — Manage your social media in one place

![Screenshot of the Hookle app, a social media dashboard showing a score of 66.](./images/08.jpg)

### Example: Master Login

Let’s take a look to this application

#### UI:

**widgets**:

Login :

```java
widget = new Padding(  
          padding: new EdgeInsets.all(32.0),  
          child: new Column(  
              crossAxisAlignment: CrossAxisAlignment.center,  
              mainAxisSize: MainAxisSize.min,  
              children: <Widget>[  
                new Text(  
                  'Welcome to FlutterAuth,',  
                  style: DefaultTextStyle.of(context).style.apply(fontSizeFactor: 1.5),),  
                new Text('Login to continue'),  
                new Center(  
                  child: new Padding(  
                      padding: new EdgeInsets.symmetric(vertical: 160.0),  
                      child:  
                      new InkWell(child:  
                      new Text('Login'),onTap: _login,)  
                  ),  
                ),  
              ]  
          )  
      );
```

Quotes :

```java
widget = new Padding(  
        padding: new EdgeInsets.all(32.0),  
        child: new Column(children: <Widget>[  
          new Flexible(  
            child: new FirebaseAnimatedList(                              
              query: reference,                                        
              sort: (a, b) => b.key.compareTo(a.key),                   
              padding: new EdgeInsets.all(8.0),                         
              reverse: true,                                           
              itemBuilder: (context, DataSnapshot snapshot, Animation<double> animation,int x) {   
                return new Quote(                                 
                    snapshot: snapshot,                                  
                    animation: animation                                  
                );                                                      
              },                                                        
            ),                                                          
          ),
```

#### Logic:

**Authentication**

Our application use Auth0 API to authenticate. After the authentication, we use the token from Auth0 server to authenticate to Firebase with custom token.

**Firebase Functions**

We use Firebase Functions to create an API endpoint wich generate a Firebase JWT Token for custom token authentication.

#### **Show me the code:**

<https://github.com/WillyShakes/MasterLogin>

### Conclusion

This was my attempt to explain What is Flutter and how to use it to create a mobile application.

Hope you enjoyed the article.

Until next time may the **{code}** be with you.

### Link and References

[[EMBED: https://www.youtube.com/embed/cdig-5vRQcs?start=1171]]

[**Solido/awesome-flutter**  
*awesome-flutter - A curated list of awesome Flutter components, frameworks, libraries, and softwares*github.com](https://github.com/Solido/awesome-flutter#frameworks "https://github.com/Solido/awesome-flutter#frameworks")

[**Flutter - Beautiful native apps in record time**  
*Flutter has the tools and libraries to help you easily bring your ideas to life on iOS and Android. If you don't have…*flutter.io](http://flutter.io "http://flutter.io")

[wikipedia.com](http://wikipedia.com)
