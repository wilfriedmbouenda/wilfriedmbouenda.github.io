---
title: "Instagram authentication with Flutter"
description: "I like to learn by doing, so I explored Flutter by building an app with Instagram login."
pubDate: 2018-02-23
category: "Flutter"
tags: ["Flutter","Authentication","MVP"]
draft: false
note: "In 2018 I explored Flutter for a short time. Then I decided to go deep on Android, where my expertise is. I keep these articles here as part of my journey. Written in 2018, so some details may be outdated."
origin:
  platform: Medium
  url: https://medium.com/@be.betr.codr/instagram-authentication-with-flutter-df6424d2d56c
  publication: HackerNoon
cover: "./images/01.png"
coverAlt: "Title card reading “Instagram authentication with Flutter”, with the Flutter and Instagram logos."
---

I decided to explore [flutter](https://hackernoon.com/tagged/flutter) by building a mobile app because I really like the learn by doing method.

If you’re not familiar with flutter, it is a cross Mobile development framework to build rich UI mobile applications for Android and iOS. At the moment it is an alfa release and It is open source. If you need an introduction with more details, I wrote a [post](http://developer-journey.com/2018/02/08/introduction-to-flutter/) about it here.

In this article we will build a simple app with [Instagram](https://hackernoon.com/tagged/instragram) authentication. For this application, we will use the [Model View Presenter](https://medium.com/@develodroid/flutter-iv-mvp-architecture-e4a979d9f47e) pattern.

Let’s build our UI.

### The Login screen

![Phone screenshot of the login screen: “Welcome to FlutterAuth, login to continue” and a “Continue with Instagram” button.](./images/02.png)
```dart title="login_view.dart"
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
                  child: new Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.center,
                      mainAxisSize: MainAxisSize.min,
                      children: <Widget>[
                        new Padding(
                            padding: new EdgeInsets.symmetric(vertical: 160.0),
                            child:
                            new InkWell(child:
                            new Row(
                              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                              crossAxisAlignment: CrossAxisAlignment.center,
                              mainAxisSize: MainAxisSize.max,
                              children: <Widget>[
                                new Image.asset(
                                  'assets/instagram.png',
                                  height: 50.0,
                                  fit: BoxFit.cover,
                                ),
                                new Text('Continue with Instagram')
                              ],
                            ),onTap: _login,)
                        ),
                      ]
                  ),
                ),
              ]
          )
      );
```
![The same login screen with the layout widgets outlined: a column holding two texts and a row with the Instagram icon and the button label.](./images/03.png)

The UI is built with a column of 3 elements: 2 Text Widgets and a Row Widget of 2 elements (an Image Widget and a Text Widget). For more details on building layout, you can read [this](https://flutter.io/tutorials/layout).

### The business logic

What happen if the user click on the Login Button ? The presenter class will take care of the login operation.

```dart title="login_presenter.dart"
class LoginPresenter {
  LoginViewContract _view;
  LoginPresenter(this._view);

  void perform_login() {
    assert(_view != null);
    insta.getToken(<APP_ID>,
        <APP_SECRET>).then((token)
    {
      if (token != null) {
        _view.onLoginScuccess(token.access);
      }
      else {
        _view.onLoginError('Error');
      }
    });
  }
}
```

insta is a class which handles Instagram authtentication as documented in the API documentation [here](https://www.instagram.com/developer/authentication/) using OAuth.

Let’s take a look at the Instagram class.

```dart title="instagram.dart"
Future<Token> getToken(String appId, String appSecret) async {
  Stream<String> onCode = await _server();
  String url =
      "https://api.instagram.com/oauth/authorize?client_id=$appId&redirect_uri=http://localhost:8585&response_type=code";
  final flutterWebviewPlugin = new FlutterWebviewPlugin();
  flutterWebviewPlugin.launch(url);
  final String code = await onCode.first;
  final http.Response response = await http.post(
      "https://api.instagram.com/oauth/access_token",
      body: {"client_id": appId, "redirect_uri": "http://localhost:8585", "client_secret": appSecret,
      "code": code, "grant_type": "authorization_code"});
  flutterWebviewPlugin.close();
  return new Token.fromMap(JSON.decode(response.body));
}

Future<Stream<String>> _server() async {
  final StreamController<String> onCode = new StreamController();
  HttpServer server =
  await HttpServer.bind(InternetAddress.LOOPBACK_IP_V4, 8585);
  server.listen((HttpRequest request) async {
    final String code = request.uri.queryParameters["code"];
    request.response
      ..statusCode = 200
      ..headers.set("Content-Type", ContentType.HTML.mimeType)
      ..write("<html><h1>You can now close this window</h1></html>");
    await request.response.close();
    await server.close(force: true);
    onCode.add(code);
    await onCode.close();
  });
  return onCode.stream;
}

class Token {
  String access;
  String id;
  String username;
  String full_name;
  String profile_picture;
  
  Token.fromMap(Map json){
    access = json['access_token'];
    id = json['user']['id'];
    username = json['user']['username'];
    full_name = json['user']['full_name'];
    profile_picture = json['user']['profile_picture'];
  }
}
```

This class is inspired by the post of [Kevin Segaud](https://medium.com/u/f8fc0ac87056) about [Facebook authentication](https://medium.com/@segaud.kevin/facebook-oauth-login-flow-with-flutter-9adb717c9f2e).

We have 3 components: getToken function, the \_server function and the Token classs.

The getToken function follows the 3 step of the [oauth authentication standard](https://oauth.net/2/):

1. Direct the user to the autorization page where he can log in with its credentials.

2. The user approves the autorization request and we get the authorization code on the redirect url.

3. Exchange the authorization code with the access Token.

To direct the user to the autorization page, we use the Flutter Web View Plugin.

The *\_server* function create a server waiting on the redirect uri. When a client send a request with the parameter “*code*” the server takes that parameter and return it.

The Token class is just a plain dart object to contains the informations received in the access token.

You can find the whole project on [github](https://github.com/WillyShakes/flutter_auth).

This is it: The Instagram Authentication is now real!

![Phone screenshot after login, showing a username and a round profile photo.](./images/04.png)

Hope you enjoyed this article and until then my friend, may the {code} be with you!

If you want to try Flutter, I invite you to learn more here on the official [website](http://flutter.io).

I also invite you to the flutter community:

* [Live chat with Flutter engineers and users](https://gitter.im/flutter/flutter)
* [Discuss Flutter, best practices, app design, and more on our mailing list](https://groups.google.com/d/forum/flutter-dev)

**Resourses**

[flutter.io](http://flutter.io)

<https://www.instagram.com/developer>
