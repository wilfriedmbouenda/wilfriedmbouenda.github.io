---
title: "Applying Android Architecture component to your next Android project"
description: "Google I/O 2017 launched Architecture Components. This is my attempt to apply them to an app and document my journey."
pubDate: 2018-01-08
category: "Architecture"
tags: ["Architecture Components","Lifecycle","Android"]
draft: false
note: "Written in 2018. Android and its tools change fast, so some details may be outdated."
origin:
  platform: Medium
  url: https://medium.com/@be.betr.codr/applying-android-architecture-component-to-your-next-android-project-d6fa2e7bdb10
  publication: ProAndroidDev
cover: "./images/01.jpg"
coverAlt: ""
---

This article is my attempt to apply Android Architecture components and document my journey.

Let’s begin with a little bit of story. During Google I/O 2017, Google launched a preview of Architecture Components to help Android developer Architect their App a better with more power over lifecycle Management and Data persistence.

Using Android Architecture components, the developer follows important principles of a good software: *separation of concerns*and *driving UI from a persistent model*.

### Introducing Android Architecture components

Let’s define the Android Architecture components:

> “Android Architecture components are a collection of libraries that help you design robust, testable, and maintainable apps. “ — developer.android.com

We have 4 basic Android Architecture components:

1. Lifecycle

Lifecycle is a library which helps to manage Activity or Fragment lifecycles avoiding memory and resource leaks. Android Architecture components allows this management with new *lifecycle-aware components* that manage their own lifecycles.

We have 3 classes: [Lifecycle](https://developer.android.com/reference/android/arch/lifecycle/Lifecycle.html), [LifecycleOwner](https://developer.android.com/reference/android/arch/lifecycle/LifecycleOwner.html), and [LifecycleObserver](https://developer.android.com/reference/android/arch/lifecycle/LifecycleObserver.html). Using them all together helps create lifecycle-aware components which monitor lifecycle event and query current lifecycle state.

2. LiveData

[LiveData](https://developer.android.com/topic/libraries/architecture/livedata.html) is a lifecycle-aware observable that holds data and provides updates. LiveData provides updates when the LifecycleOwner is in the right state(started or resumed).

3. ViewModel

The [ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel.html) class stores and manages UI-related data in a lifecycle conscious way. The [ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel.html) class allows data to survive configuration changes such as screen rotations.

4. Room

[Room](https://developer.android.com/training/data-storage/room/index.html) is a persistence library which provides an abstraction layer over SQLite to allow database access. It has great features like compile-time query verification and built-in migration.

Now it’s time to apply Android Architecture Components to a real Application.

### Applying Android Architecture Pattern

#### Our Application

**App Name**: Call them all

**Description**: This application lets you access your phone contacts to choose your inner circle (5 Most important people in your life). You can set some frequency and type of communication in general for every body and in a specific way for each inner member. The user will receive a notification to engage with one of the inner circle’s member at the right moment.

#### First step: User Interface

I created a ContactsViewModel class to retrieve the people presents in the inner cycle. My class is using a [LiveData](https://developer.android.com/topic/libraries/architecture/livedata.html) observable.

```java title="ContactsViewModel.java"
public class ContactsViewModel extends ViewModel {
    public LiveData<List<Contact>> getContacts() {
        return new ContactsRepository().getContacts();
    }
}
```

I created a ContactListFragment to display the data from the [ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel.html).

```java title="ContactListFragment.java"
public class ContactListFragment extends Fragment {
    private ContactsViewModel viewModel;
    private ContactsAdapter adapter;
    private ListView listView;

    @Override
    public void onAttach(Context context) {
        super.onAttach(context);
        viewModel = ViewModelProviders.of(this).get(ContactsViewModel.class);
        viewModel.getContacts().observe(this, contactModels -> {
            adapter.setData(contactModels);
            adapter.notifyDatasetChanged();
        });
    }

    @Override
    public View onCreateView(LayoutInflater inflater,
                             @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        adapter = new ContactsAdapter(getActivity());
        View v =  inflater.inflate(R.layout.contact_list, container, false);
        listView = (ListView) v.findViewById(R.id.list);
        listView.setAdapter(adapter);
        return v;
    }
}
```

#### Second Step: Data

For this example, we will use 2 data sources: one to get some constant data and a database as our single source of truth.

LocalService is a class which return some constant data.

```java title="Localservice.java"
@Singleton
class Localservice {
    private List<Contact> Contacts = new ArrayList<>();
    public Localservice() {
        Contacts= new ArrayList<Contact>();
        Contacts.add(new Contact(1, "Wilfried", "SMS"));
        Contacts.add(new Contact(2, "Gauthier", "Call"));
        Contacts.add(new Contact(3, "Ivan", "SMS"));
        Contacts.add(new Contact(4,"Jake","Call"));
        Contacts.add(new Contact(5, "Antonio","SMS"));
    }
    public List<Contact> getContacts(){
        return Contacts;
    }
}
```

For the database I am using [Room](https://developer.android.com/training/data-storage/room/index.html). In our database, we have one table: Contact.

![Table with three columns: Id, Name and Type.](./images/02.png)

our contact table

Let’s define our [Room](https://developer.android.com/training/data-storage/room/index.html) entity for the contact table.

```java title="Contact.java"
@Entity
public class Contact {
    @PrimaryKey
    private int id;
    private String name;
    private String type;
    // getters and setters for fields

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Contact(int id, String name, String type) {
        this.id = id;
        this.name = name;
        this.type = type;
    }
}
```

For this example, in our DAO we will have an insertion method and a query method.

```java title="ContactDAO.java"
@Dao
public interface ContactDAO {
    @Insert(onConflict = REPLACE)
    void save(Contact user);

    @Query("SELECT * FROM Contact")
    LiveData<List<Contact>> load();
}
```

Let’s define our [Room](https://developer.android.com/training/data-storage/room/index.html) database.

```java title="ContactDatabase.java"
@Database(entities = {Contact.class}, version = 1)
public abstract class ContactDatabase extends RoomDatabase {
    public abstract ContactDAO contactDao();
}
```

Time to see the result:

![Phone screenshot of the sample app listing five contacts, each with a name and a type, SMS or Call.](./images/03.png)

### Conclusion

I hope this article will inspire you to take a look to the Architecture Components library and try it yourself on your next Application.

If you are already using Architecture Components library in your App, let a comment below to share your opinion or connect with me on [twitter](https://twitter.com/ewilly1).

#### Resources

[**Guide to App Architecture**  
*This guide is for developers who are past the basics of building an app, and now want to know the best practices and…*developer.android.com](https://developer.android.com/topic/libraries/architecture/guide.html "https://developer.android.com/topic/libraries/architecture/guide.html")

[**Exploring the new Android Architecture Components library**  
*What an I/O! There were so many exciting things announced this year and too much that I want to write about! One of the…*medium.com](https://medium.com/exploring-android/exploring-the-new-android-architecture-components-c33b15d89c23 "https://medium.com/exploring-android/exploring-the-new-android-architecture-components-c33b15d89c23")

Thank for reading and until then **may the {code} be with you** my friend!
