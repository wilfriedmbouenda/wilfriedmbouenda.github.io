---
title: "How to refresh the Android Tv BrowseFragment ?"
description: "Android TV rows that flash on every refresh? I tried two solutions, and here is what happened."
pubDate: 2016-07-27
category: "Android TV"
tags: ["Android TV","Leanback","BrowseFragment"]
draft: false
note: "Written in 2016. Android and its tools change fast, so some details may be outdated."
origin:
  platform: Medium
  url: https://medium.com/@be.betr.codr/how-to-refresh-the-android-tv-browsefragment-6e4d2d3c6690
  publication: HackerNoon
cover: "./images/01.png"
coverAlt: "Android TV browse screen: a list of headers (April Fool’s 2013, Zeitgeist, Google+, Gone Google, Demo Slam, More Samples) next to rows of video thumbnails."
---

During my work I faced a serious problem: **flash effect when refreshing items of the** [**BrowseFragment**](https://developer.android.com/reference/android/support/v17/leanback/app/BrowseFragment.html)**’s rows**.

source: <https://developer.android.com/training/tv/playback/browse.html>

#### Introduction

Before talking about the solution of the problem, Let’s introduce the [BrowseFragment](https://developer.android.com/reference/android/support/v17/leanback/app/BrowseFragment.html). The [BrowseFragment](https://developer.android.com/reference/android/support/v17/leanback/app/BrowseFragment.html) is a [fragment](https://hackernoon.com/tagged/fragment) for creating media catalog. In the media catalog, we can browse categories from the left, and select contents of the selected category on the right. The media catalog is composed of a [RowsFragment](https://www.google.it/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0ahUKEwim7NDS_I_OAhXK7hoKHdKTD-QQFggeMAA&url=https%3A%2F%2Fdeveloper.android.com%2Freference%2Fandroid%2Fsupport%2Fv17%2Fleanback%2Fapp%2FRowsFragment.html&usg=AFQjCNH3LwDzkprl2n8C962-df692UqAbw&sig2=w0aZIg3OOiqP9Rwq7y8B0w) and a [HeadersFragment](https://www.google.it/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0ahUKEwjPzunU_I_OAhVHDxoKHdnfC3cQFggeMAA&url=https%3A%2F%2Fdeveloper.android.com%2Freference%2Fandroid%2Fsupport%2Fv17%2Fleanback%2Fapp%2FHeadersFragment.html&usg=AFQjCNEkzUIM6J9eUBbE6bZW5KRWAXPpew&sig2=xppB_b8XZQ56mI5GEqjTcw). A [BrowseFragment](https://developer.android.com/reference/android/support/v17/leanback/app/BrowseFragment.html) renders the elements of its [ObjectAdapter](https://www.google.it/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0ahUKEwiU6-Te_I_OAhWMExoKHbi9CHsQFggeMAA&url=https%3A%2F%2Fdeveloper.android.com%2Freference%2Fandroid%2Fsupport%2Fv17%2Fleanback%2Fwidget%2FObjectAdapter.html&usg=AFQjCNEQlBvXY0HAKCHWZxCyBTu11gcMUA&sig2=b1J7LwVD4KUpRvOyZaEdNw) as a set of rows in a vertical list.

![The same screen annotated: the list of headers is labelled HeadersFragment and the rows of thumbnails RowsFragment.](./images/02.png)

media catalog

Now let’s imagine we want to refresh every 5 seconds the data of the [RowsFragment](https://developer.android.com/reference/android/support/v17/leanback/app/RowsFragment.html) with a background task.  
How can we do that ?

#### First solution: just update the adapter

The [BrowseFragment](https://developer.android.com/reference/android/support/v17/leanback/app/BrowseFragment.html) use an [ArrayObjectAdapter](https://developer.android.com/reference/android/support/v17/leanback/widget/ArrayObjectAdapter.html) to display data. We just need to:  
1. clear the items of the adapter (*clear*)  
2. add new items to the adapter(*addAll*)  
   
 **Problem: the flash effect**

![Animated GIF of a cartoon girl blinking, used to illustrate the flash effect.](./images/03.gif)

Every time there is a refresh, the fragment blinks. The flash effect is caused by the adapter notifying the UI for each operation on the items. As we can see the method clear() and addAll() have a notify method of [ArrayObjectAdapter](https://developer.android.com/reference/android/support/v17/leanback/widget/ArrayObjectAdapter.html) have a notify method:

```java
public void clear() {  
    int itemCount = mItems.size();  
    if (itemCount == 0) {  
        return;  
    }  
    mItems.clear();    
    notifyItemRangeRemoved(0, itemCount); //notifies UI  
}
```

```java
public void addAll(int index, Collection items) {  
    int itemsCount = items.size();  
    if (itemsCount == 0) {  
        return;  
    }  
    mItems.addAll(index, items);  
    notifyItemRangeInserted(index, itemsCount);//notifies UI  
}
```

#### Second solution: your own adapter:

we can create our own adapter and choose when and how to notify the changes on the items.

I created a custom [ObjectAdapter](https://www.google.it/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0ahUKEwiU6-Te_I_OAhWMExoKHbi9CHsQFggeMAA&url=https%3A%2F%2Fdeveloper.android.com%2Freference%2Fandroid%2Fsupport%2Fv17%2Fleanback%2Fwidget%2FObjectAdapter.html&usg=AFQjCNEQlBvXY0HAKCHWZxCyBTu11gcMUA&sig2=b1J7LwVD4KUpRvOyZaEdNw) with a new replaceAll() method.

```java
public void replaceAll(Collection items){  
    int itemsCount = items.size();  
    if (itemsCount == 0){  
        return;  
    }  
    mItems.clear();  
    mItems.addAll(index, items);  
    notifyItemRangeChanged(0, itemsCount);  
}
```

#### Show me the code

The full class is here:

```java title="CustumArrayObjectAdapter.java"
/*
 * Copyright (C) 2014 The Android Open Source Project
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License. You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under the License
 * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
 * or implied. See the License for the specific language governing permissions and limitations under
 * the License.
 */
package android.support.v17.leanback.widget;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Collections;
import java.util.List;
/**
 * An {@link ObjectAdapter} implemented with an {@link ArrayList}.
 */
public class CustumArrayObjectAdapter extends ObjectAdapter {
    private ArrayList<Object> mItems = new ArrayList<Object>();
    /**
     * Constructs an adapter with the given {@link PresenterSelector}.
     */
    public CustumArrayObjectAdapter(PresenterSelector presenterSelector) {
        super(presenterSelector);
    }
    /**
     * Constructs an adapter that uses the given {@link Presenter} for all items.
     */
    public CustumArrayObjectAdapter(Presenter presenter) {
        super(presenter);
    }
    /**
     * Constructs an adapter.
     */
    public CustumArrayObjectAdapter() {
        super();
    }
    @Override
    public int size() {
        return mItems.size();
    }
    @Override
    public Object get(int index) {
        return mItems.get(index);
    }
    /**
     * Returns the index for the first occurrence of item in the adapter, or -1 if
     * not found.
     *
     * @param item  The item to find in the list.
     * @return Index of the first occurrence of the item in the adapter, or -1
     *         if not found.
     */
    public int indexOf(Object item) {
        return mItems.indexOf(item);
    }
    /**
     * Notify that the content of a range of items changed. Note that this is
     * not same as items being added or removed.
     *
     * @param positionStart The position of first item that has changed.
     * @param itemCount The count of how many items have changed.
     */
    public void notifyArrayItemRangeChanged(int positionStart, int itemCount) {
        notifyItemRangeChanged(positionStart, itemCount);
    }
    /**
     * Adds an item to the end of the adapter.
     *
     * @param item The item to add to the end of the adapter.
     */
    public void add(Object item) {
        add(mItems.size(), item);
    }
    /**
     * Inserts an item into this adapter at the specified index.
     * If the index is >= {@link #size} an exception will be thrown.
     *
     * @param index The index at which the item should be inserted.
     * @param item The item to insert into the adapter.
     */
    public void add(int index, Object item) {
        mItems.add(index, item);
        notifyItemRangeInserted(index, 1);
    }
    /**
     * Adds the objects in the given collection to the adapter, starting at the
     * given index.  If the index is >= {@link #size} an exception will be thrown.
     *
     * @param index The index at which the items should be inserted.
     * @param items A {@link Collection} of items to insert.
     */
    public void addAll(int index, Collection items) {
        int itemsCount = items.size();
        if (itemsCount == 0) {
            return;
        }
        mItems.addAll(index, items);
        notifyItemRangeInserted(index, itemsCount);
    }
    
    /**
     * Replaces the objects in the given collection to the adapter, starting at the
     * index 0.  
     *
     * @param items A {@link Collection} of items to insert.
     */
    public void replaceAll(Collection items) {
        int itemsCount = items.size();
        if (itemsCount == 0) {
            return;
        }
        mItems.clear();
        mItems.addAll(index, items);
        notifyItemRangeChanged(0, itemsCount);
    }
    /**
     * Removes the first occurrence of the given item from the adapter.
     *
     * @param item The item to remove from the adapter.
     * @return True if the item was found and thus removed from the adapter.
     */
    public boolean remove(Object item) {
        int index = mItems.indexOf(item);
        if (index >= 0) {
            mItems.remove(index);
            notifyItemRangeRemoved(index, 1);
        }
        return index >= 0;
    }
    /**
     * Replaces item at position with a new item and calls notifyItemRangeChanged()
     * at the given position.  Note that this method does not compare new item to
     * existing item.
     * @param position  The index of item to replace.
     * @param item      The new item to be placed at given position.
     */
    public void replace(int position, Object item) {
        mItems.set(position, item);
        notifyItemRangeChanged(position, 1);
    }
    /**
     * Removes a range of items from the adapter. The range is specified by giving
     * the starting position and the number of elements to remove.
     *
     * @param position The index of the first item to remove.
     * @param count The number of items to remove.
     * @return The number of items removed.
     */
    public int removeItems(int position, int count) {
        int itemsToRemove = Math.min(count, mItems.size() - position);
        if (itemsToRemove <= 0) {
            return 0;
        }
        for (int i = 0; i < itemsToRemove; i++) {
            mItems.remove(position);
        }
        notifyItemRangeRemoved(position, itemsToRemove);
        return itemsToRemove;
    }
    /**
     * Removes all items from this adapter, leaving it empty.
     */
    public void clear() {
        int itemCount = mItems.size();
        if (itemCount == 0) {
            return;
        }
        mItems.clear();
        notifyItemRangeRemoved(0, itemCount);
    }
    /**
     * Gets a read-only view of the list of object of this CustumArrayObjectAdapter.
     */
    public <E> List<E> unmodifiableList() {
        return Collections.unmodifiableList((List<E>) mItems);
    }
}
```

#### References:

[**Creating a Catalog Browser | Android Developers**  
*A media app that runs on a TV needs to allow users to browse its content offerings, make a selection, and start playing…*developer.android.com](https://developer.android.com/training/tv/playback/browse.html "https://developer.android.com/training/tv/playback/browse.html")
