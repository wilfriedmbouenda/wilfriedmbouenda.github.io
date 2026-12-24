---
title: "How to customize the title view in the VerticalGridFragment [Android TV]"
description: "I found the title view of VerticalGridFragment hard to customize, so I documented how I did it."
pubDate: 2018-03-12
category: "Android TV"
tags: ["Android TV","Leanback","UI"]
draft: false
note: "Written in 2018. Android and its tools change fast, so some details may be outdated."
origin:
  platform: Medium
  url: https://medium.com/@be.betr.codr/how-to-customize-the-title-view-in-the-verticalgridfragment-android-tv-72741d915a5c
  publication: ProAndroidDev
cover: "./images/01.png"
coverAlt: "Android TV screen with a grid of profile photos and the title “My Beautifull Title” at the top right."
---

When we develop for Android TV, sometime we need to customize the look and feel of our application. One fragment of Android I found difficult to customize is the VerticalGridFragment.

In this article, we will customize the Title View of the VerticalGridFragment.

#### Introduction

Before talking about the customization, Let’s introduce the VerticalGridFragment. According to developer.android.com, the VerticalGridFragment is a fragment for creating leanback vertical grids. It Renders a vertical grid of objects given a `VerticalGridPresenter` and an `ObjectAdapter`.

![The VerticalGridFragment with the default title at the top right, above a grid of profile photos.](./images/02.png)

Now Let’s imagine we want the title text size to be smaller and have a different color.

#### Step 1 Create a layout of our custom title view

```xml title="custom_titleview.xml"
<?xml version="1.0" encoding="utf-8"?>
<merge xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="wrap_content">

    <TextView
        android:id="@+id/title_tv"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_alignParentStart="true"
        android:layout_marginStart="40dp"
        android:layout_marginEnd="24dp"
        android:textAllCaps="true"
        android:textSize="20sp"
        android:textColor="@color/blue"
        android:visibility="visible"
        tools:text="My beautiful Title" />
</merge>
```

#### Step 2 Create a class for our Custom title

```java title="CustomTitleView.java"
public class CustomTitleView extends RelativeLayout implements TitleViewAdapter.Provider {
    private final TextView mTitleView;

    private final TitleViewAdapter mTitleViewAdapter = new TitleViewAdapter() {
        @Override
        public View getSearchAffordanceView() {
            return null;
        }

        @Override
        public void setTitle(CharSequence titleText) {
            CustomTitleView.this.setTitle(titleText);
        }

        @Override
        public void setBadgeDrawable(Drawable drawable) {
            //CustomTitleView.this.setBadgeDrawable(drawable);
        }

        @Override
        public void setOnSearchClickedListener(OnClickListener listener) {
           // mSearchOrbView.setOnClickListener(listener);
        }

        @Override
        public void updateComponentsVisibility(int flags) {
        }

        private void updateBadgeVisibility(boolean visible) {
            if (visible) {
                mTitleView.setVisibility(View.VISIBLE);
            } else {
                mTitleView.setVisibility(View.GONE);
            }
        }
    };

    public CustomTitleView(Context context) {
        this(context, null);
    }

   //...

    public void setTitle(CharSequence title) {
        if (title != null) {
            mTitleView.setText(title);
            mTitleView.setVisibility(View.VISIBLE);
        }
    }

    public void setBadgeDrawable(Drawable drawable) {
        if (drawable != null) {
            mTitleView.setVisibility(View.GONE);
        }
    }

    @Override
    public TitleViewAdapter getTitleViewAdapter() {
        return mTitleViewAdapter;
    }
}
```

#### Step 3 Create another layout enclosing our previous class

```xml title="titleview.xml"
<?xml version="1.0" encoding="utf-8"?>
<your.package.CustomTitleView
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/browse_title_group"
    android:padding="16dp"
    android:layout_width="match_parent"
    android:layout_height="wrap_content" />
```

#### Step 4 Create a customized style for your Activity

```xml title="styles.xml"
<style name="AppTheme.Leanback.CustomTitle" parent="Theme.Leanback.Browse">
        <item name="browseTitleViewLayout">@layout/titleview</item>
        <item name="browseRowsMarginTop">60dp</item>
</style>
```

Let’s use this style in our Activity.

```xml title="manifest.xml"
<activity
    android:name="your.package.MyActivity"
    android:label="@string/app_name"
    android:theme="@style/AppTheme.Leanback.CustomTitle"/>
```

#### Step 5 Use the method setTitle and let’s enjoy the magic

Now you can use the method setTitle normaly and This is it.

![The grid after the customization: a smaller, blue title at the top left.](./images/03.png)

If you need to do more change, you can modify *custom\_titleview.xml*

#### Conclusion

So far, we learn about customizing the title view of the VerticalGridFragment in AndroidTV. It was a step by step process

1. We created a layout resource with the style of Titleview
2. We created a custom class implementing TitleViewAdapter.Provider inflating the previous layout
3. We created another layout resource enclosing the previous class
4. We created a custom style resource referencing the previous layout
5. We applied the previous style to our Activity in the manifest

If you want to test it yourself, you can get the whole project on [github](https://github.com/WillyShakes/CustomAndroidTVTitle).

Hope you enjoyed this article and until then my friend, may the {code} be with you!

#### References:

[**Building for Android TV**  
 *Because sometimes documentation is not enough.*medium.com](https://medium.com/building-for-android-tv "https://medium.com/building-for-android-tv")
