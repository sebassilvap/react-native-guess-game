# REACT NATIVE NOTES - The Practical Guide

## 1) Intro and Important INFO

### 1.1) Important Commands

#### REACT NATIVE REALTED

> `npx create-expo-app --template blank project_name`

    - create new Expo Project (no TypeScript)

> `npx create-expo-app@latest`

    - Recommended by official docs (https://reactnative.dev/docs/environment-setup)
    - Full project template with TYPESCRIPT !
    - (not used in the present course)

> `npm start`

    - to lauch our App on Expo Go
    - Inside the Terminal Window after npm start:
        - Press `a` => to execute app in Android Emulator (Android Studio must be installed)
        - Press `r` => to reload the app
        - Press `?` => to display options once again

---

### BASIC GITHUB PROJECT-UPLOAD

- [1] Delete any previous existing github repo (that we have not created)
  - MAC : `rm -rf .git`
  - WINDOWS : `rd /s /q .git`
    <br />
- [2] Create a new repo in github account
  - Add repo name
  - Add description
    <br />
- [3] Create new empty repo in the project
  - `git init`
    <br />
- [4] Add all files to the stage
  - `git add .`
    <br />
- [5] Execute first commit
  - `git commit -m "first commit"`
    <br />
- [6] Push files to github repo
  - `git remote add origin git@github.com:your-profile/repo-name.git`
  - `git branch -M main`
  - `git push -u origin main`

<div style="page-break-before: always;"></div>

## 2) React Native Basics

### 2.1) Basic Components: View, Text and Styling

- `<View></View>` => like div container
- `<Text></Text>` => to include text elements
- `<Button />` => to include a button in the app
- style={{...}} => inline styling
- style={styles.myStyle} => from style-sheet objects
- style properties similar to CSS

> App.js

```js
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View>
        <Text>Another text</Text>
      </View>
      <Text
        // inline-style
        style={{ margin: 16, borderWidth: 2, borderColor: 'red', padding: 16 }}
      >
        Hola Sebas
      </Text>
      {/* applying style-sheet object */}
      <Text style={styles.myText}>Hi my friend</Text>
      <Button title='click me' />
    </View>
  );
}

// style-sheet objects
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  myText: {
    margin: 10,
    borderWidth: 3,
    borderColor: 'blue',
    padding: 10
  }
});
```

### 2.2) Text, View, Button and TextInput

- Basic interaction of core components in React Native
- without proper styling

> App.js

```js
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  return (
    <View style={styles.appContainer}>
      <View>
        <TextInput placeholder='Your course goal!' />
        <Button title='Add Goal' />
      </View>
      <View>
        <Text>List of goals...</Text>
      </View>
    </View>
  );
}

// style-sheet objects
const styles = StyleSheet.create({
  appContainer: {
    padding: 50
  }
});
```

### 2.3) Basic FlexBox and Styling

- Similar to flexbox in CSS
- Properties with camelCase

> App.js

```js
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  return (
    <View style={styles.appContainer}>
      <View style={styles.inputContainer}>
        <TextInput style={styles.textInput} placeholder='Your course goal!' />
        <Button title='Add Goal' />
      </View>
      <View>
        <Text>List of goals...</Text>
      </View>
    </View>
  );
}

// style-sheet objects
const styles = StyleSheet.create({
  appContainer: {
    padding: 50
  },
  inputContainer: {
    // flexDirection: 'column', // by default
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '80%', // 80% of available width
    marginRight: 8,
    padding: 8
  }
});
```

### 2.4) FlexBox deep dive

- <b>Every `View` by default in React Native uses FlexBox</b>
- By default the children are organized in a column (from top to bottom)
- In web dev, by default flexbox organizes in a row
- Like CSS, the properties can be overwritten
- [Link : FlexBox React Native Info from Docs](https://reactnative.dev/docs/flexbox)

> App.js : Starter Code

```js
import React from 'react';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View style={{ padding: 50 }}>
      <View
        style={{
          backgroundColor: 'red',
          width: 100,
          height: 100,
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Text>1</Text>
      </View>
      <View
        style={{
          backgroundColor: 'blue',
          width: 100,
          height: 100,
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Text>2</Text>
      </View>
      <View
        style={{
          backgroundColor: 'green',
          width: 100,
          height: 100,
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Text>3</Text>
      </View>
    </View>
  );
}
```

> App.js : Playing with Flexbox Properties

```js
import React from 'react';
import { Text, View } from 'react-native';

// FLEXBOX
// - allows us to organize content in a page
// - every view by default uses flexbox (column)
export default function App() {
  return (
    <View
      style={{
        padding: 50,
        flexDirection: 'column', // by default
        flexDirection: 'column-reverse',
        flexDirection: 'row-reverse',
        flexDirection: 'row',

        width: '100%',
        height: 500,

        justifyContent: 'center',
        justifyContent: 'space-around',

        alignItems: 'center',
        alignItems: 'stretch'
      }}
    >
      <View
        style={{
          backgroundColor: 'red',
          flex: 1, //? flex elements are distributed according to the number here

          //   width: 100, //? every box can be as big as the text below says
          //   height: 100,

          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Text>1</Text>
      </View>
      <View
        style={{
          backgroundColor: 'blue',
          flex: 2,

          //   width: 100,
          //   height: 100,

          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Text>2</Text>
      </View>
      <View
        style={{
          backgroundColor: 'green',
          flex: 3,

          //   width: 100,
          //   height: 100,

          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Text>3</Text>
      </View>
    </View>
  );
}
```

### 2.5) Basic Interaction Button, Input and Event Handlers

- `TextInput` - `onChangetext` => when user types
- `Button` - `onPress` => when we press there
- Important: don't use 1 state to change other state
- Better Approach: use a function inside the set function state

> App.js : Event Handlers

```ts,js
import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  const [enteredGoalText, setEnteredGoalText] = useState('');
  const [courseGoals, setCourseGoals] = useState([]);

  function goalInputHandler(enteredText) {
    //console.log(enteredText); //? I can use console.log
    setEnteredGoalText(enteredText);
  }

  function addGoalHandler() {
    //? not a god approach when I use 1 state to modify other
    //setCourseGoals([...courseGoals, enteredGoalText]);

    //? better approach
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      enteredGoalText
    ]);
  }

  return (
    <View style={styles.appContainer}>
      {/* input container */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder='Your course goal!'
          onChangeText={goalInputHandler} //? don't use onChange => returns an Object
        />

        <Button title='Add Goal' onPress={addGoalHandler} />
      </View>

      {/* goals container */}
      <View style={styles.goalsContainer}>
        {courseGoals.map((goal, index) => (
          <Text key={index}>{goal}</Text>
        ))}
      </View>
    </View>
  );
}

// style-sheet objects
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '70%',
    marginRight: 8,
    padding: 8
  },
  goalsContainer: {
    flex: 9
  }
});
```

### 2.6) IOS and Android Styling Differences

- Styling here do not cascade!
- Ex: colo applied to `View` does no go to `Text` inside `View`

> App.js : Basic differences between Android and IOS

```ts,js
{
  /* goals container */
}
<View style={styles.goalsContainer}>
  {courseGoals.map((goal, index) => (
    //? this styling will work for Android, but not for IOS

    <Text key={index} style={styles.goalItem}>
    {goal}
    </Text>

    //? this styling will work for both

    <View key={index} style={styles.goalItem}>
      <Text style={styles.goalText}>{goal}</Text>
    </View>
  ))}
</View>;

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#5e0acc',
    color: 'white' // styles don't cascade => this is not applied to the text inside View
  },
    goalText: {
    color: 'white'
  }
})

```

### 2.7) ScrollView Component

- styles like flex cannot be applied to `ScrollView` component
- Instead put `ScrollView` inside a `View` component
- Some props are available for Android, others only for IOS (check docs)
- Some props example:
  - `alwaysBounceVertical` : by default true => vertical animation the moment I want to scroll

<br />

- [ScrollView in the React Native DOCS](https://reactnative.dev/docs/scrollview)

> App.js : ScrollView applied to List with prop alwaysBounceHorizontal

```ts,js
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  TextInput,
  ScrollView
} from 'react-native';

export default function App() {
  const [enteredGoalText, setEnteredGoalText] = useState('');
  const [courseGoals, setCourseGoals] = useState([]);

  function goalInputHandler(enteredText) {
    //console.log(enteredText); //? I can use console.log
    setEnteredGoalText(enteredText);
  }

  function addGoalHandler() {
    //? not a god approach when I use 1 state to modify other
    //setCourseGoals([...courseGoals, enteredGoalText]);

    //? better approach
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      enteredGoalText
    ]);
  }

  return (
    <View style={styles.appContainer}>
      {/* input container */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder='Your course goal!'
          onChangeText={goalInputHandler} //? don't use onChange => returns an Object
        />

        <Button title='Add Goal' onPress={addGoalHandler} />
      </View>

      {/*
       * goals container - scrollable
       * syles.goalContainer - cannot be applied to ScrollView
       * better approach - include ScrollView inside a View
       * and apply styles.goalContainer to the parent View
       * check available props for each element, ex: alwaysBounceHorizontal
       */}
      <View style={styles.goalsContainer}>
        <ScrollView alwaysBounceHorizontal={false}>
          {courseGoals.map((goal, index) => (
            //? this styling will work for Android and IOS
            <View key={index} style={styles.goalItem}>
              <Text style={styles.goalText}>{goal}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

// style-sheet objects
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '70%',
    marginRight: 8,
    padding: 8
  },
  goalsContainer: {
    flex: 9
  },
  goalItem: {
    margin: 8,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#5e0acc'
  },
  goalText: {
    color: 'white'
  }
});
```

### 2.8) FlatList

- For lists with dynamic and scrollable data
- better option than iterating `View` + `Text`
- IMPORTAT to remember: for long lists => `FlatList` better than `ScrollView`
- 3 important props:
  - `data` : what to render
  - `renderItem` : function with the iteration to render
  - `keyExtractor` : to build a key from the data

> App.js : ScrollView replaced with FlatList

```ts,js
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  TextInput,
  ScrollView, // scrolling
  FlatList // scrolling for lists
} from 'react-native';

export default function App() {
  const [enteredGoalText, setEnteredGoalText] = useState('');
  const [courseGoals, setCourseGoals] = useState([]);

  function goalInputHandler(enteredText) {
    //console.log(enteredText); //? I can use console.log
    setEnteredGoalText(enteredText);
  }

  function addGoalHandler() {
    //? not a god approach when I use 1 state to modify other
    //setCourseGoals([...courseGoals, enteredGoalText]);

    //? better approach
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      //{ text: enteredGoalText, key: Math.random().toString() } // I don't need keyExtractor down below
      { text: enteredGoalText, id: Math.random().toString() } // I need keyExtractor
    ]);
  }

  return (
    <View style={styles.appContainer}>
      {/* input container */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder='Your course goal!'
          onChangeText={goalInputHandler} //? don't use onChange => returns an Object
        />

        <Button title='Add Goal' onPress={addGoalHandler} />
      </View>

      {/*
       * FlatList
       * scrollable, and work better for lists
       * for lists with dynamic data that are scrollable
       * 3 important props: data, renderItem & keyExtractor
       * data => what to render
       * renderItem => function with the iteration to render
       * keyExtractor => to build a key from the data
       */}
      <View style={styles.goalsContainer}>
        <FlatList
          alwaysBounceHorizontal={false}
          data={courseGoals}
          keyExtractor={(item, index) => {
            return item.id;
          }}
          renderItem={(itemData) => {
            return (
              <View style={styles.goalItem}>
                <Text style={styles.goalText}>{itemData.item.text}</Text>
              </View>
            );
          }}
        />
      </View>
    </View>
  );
}

// style-sheet objects
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '70%',
    marginRight: 8,
    padding: 8
  },
  goalsContainer: {
    flex: 9
  },
  goalItem: {
    margin: 8,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#5e0acc'
  },
  goalText: {
    color: 'white'
  }
});
```

### 2.9) Dividing App into Components + PROPS

- As in a React App

> App.js : main App

```ts,js
import { useState } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);

  function addGoalHandler(enteredGoalText) {
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      { text: enteredGoalText, id: Math.random().toString() }
    ]);
  }

  return (
    <View style={styles.appContainer}>
      {/* input container */}
      <GoalInput onAddGoal={addGoalHandler} />

      {/* list of goals */}
      <View style={styles.goalsContainer}>
        <FlatList
          alwaysBounceHorizontal={false}
          data={courseGoals}
          keyExtractor={(item, index) => {
            return item.id;
          }}
          renderItem={(itemData) => {
            return <GoalItem text={itemData.item.text} />;
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16
  },

  goalsContainer: {
    flex: 9
  }
});
```

> components/GoalInput.js

```ts,js
import { useState } from 'react';
import { StyleSheet, View, TextInput, Button } from 'react-native';

function GoalInput(props) {
  const [enteredGoalText, setEnteredGoalText] = useState('');

  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }

  function addGoalHandler() {
    props.onAddGoal(enteredGoalText);
    setEnteredGoalText('');
  }

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.textInput}
        placeholder='Your course goal!'
        onChangeText={goalInputHandler}
        value={enteredGoalText} // the reset takes place
      />

      <Button title='Add Goal' onPress={addGoalHandler} />
    </View>
  );
}

export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '70%',
    marginRight: 8,
    padding: 8
  }
});
```

> components/GoalItem.js

```ts,js
import { StyleSheet, View, Text } from 'react-native';

function GoalItem(props) {
  return (
    <View style={styles.goalItem}>
      <Text style={styles.goalText}>{props.text}</Text>
    </View>
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#5e0acc'
  },
  goalText: {
    color: 'white'
  }
});
```

### 2.10) Pressable Component and delete items with bind function from JS

- `Pressable` : to make a `View` component pressable. It has the prop `onPress` where we can pass a function to make this happen.
- For the delete we can work with `bind` of JavaScript
- We should pass the `id` of the item as a prop

> App.js

```js
import { useState } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';

export default function App() {
  const [courseGoals, setCourseGoals] = useState([]);

  function addGoalHandler(enteredGoalText) {
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      { text: enteredGoalText, id: Math.random().toString() }
    ]);
  }

  function deleteGoalHandler(id) {
    //console.log('DELETE');
    setCourseGoals((currentCourseGoals) => {
      return currentCourseGoals.filter((goal) => goal.id !== id);
    });
  }

  return (
    <View style={styles.appContainer}>
      {/* input container */}
      <GoalInput onAddGoal={addGoalHandler} />

      {/* list of goals */}
      <View style={styles.goalsContainer}>
        <FlatList
          alwaysBounceHorizontal={false}
          data={courseGoals}
          keyExtractor={(item, index) => {
            return item.id;
          }}
          renderItem={(itemData) => {
            return (
              <GoalItem
                text={itemData.item.text}
                id={itemData.item.id}
                onDeleteItem={deleteGoalHandler}
              />
            );
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16
  },

  goalsContainer: {
    flex: 9
  }
});
```

> GoalInput.js

```js
import { useState } from 'react';
import { StyleSheet, View, TextInput, Button } from 'react-native';

function GoalInput(props) {
  const [enteredGoalText, setEnteredGoalText] = useState('');

  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }

  function addGoalHandler() {
    props.onAddGoal(enteredGoalText);
    setEnteredGoalText('');
  }

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.textInput}
        placeholder='Your course goal!'
        onChangeText={goalInputHandler}
        value={enteredGoalText} // the reset takes place
      />

      <Button title='Add Goal' onPress={addGoalHandler} />
    </View>
  );
}

export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    width: '70%',
    marginRight: 8,
    padding: 8
  }
});
```

> GoalItem.js

```ts,js
import { StyleSheet, View, Text, Pressable } from 'react-native';

function GoalItem(props) {
  return (
    <Pressable onPress={props.onDeleteItem.bind(this, props.id)}>
      <View style={styles.goalItem}>
        <Text style={styles.goalText}>{props.text}</Text>
      </View>
    </Pressable>
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#5e0acc'
  },
  goalText: {
    color: 'white'
  }
});
```

### 2.11) Final App

- Final Summary of learned components
  - `StyleSheet` : Provide Styles to the components
  - `View` : like a div component in web apps
  - `Text` : like h1, h2,... p elements
  - `Button` : native button component
  - `ScrollView` : A View component, but scrollable (not recommended for long lists)
  - `FlatList` : Scrollable list, ideal for long dynamic lists
  - `StatusBar` : the status bar of our phone
  - `Pressable` : Pressable component, works with prop `onPress`, where we can pass a function to define what happens when the user press the component
  - `TextInput` : like an input
    - IMPORTANT: `onChangetext` instead of `onChange`
  - `Image` : to include images
    - Important props:
      - `style` : we can include styles
      - `source` : given in the format {require(`path`)}
  - `Modal` : add modal window to the app
    - Important props:
      - `visible` : true or false => can be controlled with a function
      - `animationType` : ex: `slide` => kind of animation, when modal appears

- Important to remember:
  - background color for the whole app can be established in app.json

- Final Code:

> app.json

```js
{
  "expo": {
    "name": "my-app",
    "slug": "my-app",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "backgroundColor": "#1e085a",
    "userInterfaceStyle": "light",
    "newArchEnabled": true,
    "splash": {
      "image": "./assets/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "edgeToEdgeEnabled": true
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}

```

> App.js

```ts,js
import { useState } from 'react';

import { StyleSheet, View, FlatList, Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';

export default function App() {
  const [modalIsVisible, setModalIsVisible] = useState(false);
  const [courseGoals, setCourseGoals] = useState([]);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  function endAddGoalHandler() {
    setModalIsVisible(false);
  }

  function addGoalHandler(enteredGoalText) {
    setCourseGoals((currentCourseGoals) => [
      ...currentCourseGoals,
      { text: enteredGoalText, id: Math.random().toString() }
    ]);
    endAddGoalHandler();
  }

  function deleteGoalHandler(id) {
    //console.log('DELETE');
    setCourseGoals((currentCourseGoals) => {
      return currentCourseGoals.filter((goal) => goal.id !== id);
    });
  }

  return (
    <>
      {/* status bar of the phone */}
      <StatusBar style='light' />

      {/* main container of the app */}
      <View style={styles.appContainer}>
        <Button
          title='Add New Goal'
          color='#3ab11d'
          onPress={startAddGoalHandler}
        />

        {/* input container */}
        {modalIsVisible && (
          <GoalInput
            visible={modalIsVisible}
            onAddGoal={addGoalHandler}
            onCancel={endAddGoalHandler}
          />
        )}

        {/* list of goals */}
        <View style={styles.goalsContainer}>
          <FlatList
            alwaysBounceHorizontal={false}
            data={courseGoals}
            keyExtractor={(item, index) => {
              return item.id;
            }}
            renderItem={(itemData) => {
              return (
                <GoalItem
                  text={itemData.item.text}
                  id={itemData.item.id}
                  onDeleteItem={deleteGoalHandler}
                />
              );
            }}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16
    //backgroundColor: '#1e085a' //? defined in app.json
  },

  goalsContainer: {
    marginTop: 20,
    flex: 9
  }
});
```

> GoalInput.js

```ts,js
import { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  Button,
  Modal,
  Image
} from 'react-native';

function GoalInput(props) {
  const [enteredGoalText, setEnteredGoalText] = useState('');

  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }

  function addGoalHandler() {
    props.onAddGoal(enteredGoalText);
    setEnteredGoalText('');
  }

  return (
    <Modal visible={props.visible} animationType='slide'>
      <View style={styles.inputContainer}>
        {/* Adding an Image */}
        <Image
          style={styles.image}
          source={require('../assets/images/sebas_apps.png')}
        />
        <TextInput
          style={styles.textInput}
          placeholder='Your course goal!'
          placeholderTextColor='#120438'
          onChangeText={goalInputHandler}
          value={enteredGoalText} // the reset takes place
        />

        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button title='Add Goal' onPress={addGoalHandler} color='#5e0acc' />
          </View>
          <View style={styles.button}>
            <Button title='Cancel' onPress={props.onCancel} color='#f31282' />
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#311b6b'
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e4d0ff',
    backgroundColor: '#e4d0ff',
    color: '#120438',
    borderRadius: 6,
    width: '100%',
    padding: 16
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 20
  },
  button: {
    width: '30%',
    marginHorizontal: 8 // margin left and right
  },
  image: {
    width: 200,
    height: 250,
    margin: 20,
    borderRadius: 30,
    shadowColor: 'white',
    elevation: 10
  }
});
```

> GoalItem.js

```ts,js
import { StyleSheet, View, Text, Pressable } from 'react-native';

function GoalItem(props) {
  return (
    <View style={styles.goalItem}>
      <Pressable
        //android_ripple={{ color: '#dddddd' }} //? it does not work anymore
        onPress={props.onDeleteItem.bind(this, props.id)}
        style={({ pressed }) => pressed && styles.pressedItem} //? solution for Android and IOS
      >
        <Text style={styles.goalText}>{props.text}</Text>
      </Pressable>
    </View>
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    borderRadius: 6,
    backgroundColor: '#5e0acc',

    // to give box shadow
    shadowColor: 'yellow',
    elevation: 10
  },
  pressedItem: {
    opacity: 0.5
  },
  goalText: {
    color: 'white',
    padding: 8,
    textAlign: 'center',
    textTransform: 'capitalize'
  }
});
```

<div style="page-break-before: always;"></div>

## 3) Debugging

> Check in the Terminal / Emulator

- Disadvantage: Interpreting the errors can be challenging
- We can use `console.log()` in any point of the code to analyze what happens

> Chrome Web Page Debugger:

- terminal + ? + m => toggle menu + Open JS Debugger
  - this opens a Chrome Window with he debugger

> React Dev Tools installed with npm

- `npm install -g react-devtools` + start in terminal: `react-devtools`
  - then in the teminal with the run App => ? + m + Open JS Debugger
  - Official Documentation (https://reactnative.dev/docs/next/debugging)
  - Always refer to the official docs for more info

<div style="page-break-before: always;"></div>

## 4) Deep-Dive Components, Layouts, Styling - Guess Mini Game

### 4.1) npm installation commands (learned and new)

> `npx create-expo-app --template blank project_name`

    - create new Expo Project (no TypeScript)

> `npx create-expo-app@latest`

    - Recommended by official docs (https://reactnative.dev/docs/environment-setup)
    - Full project template with TYPESCRIPT !
    - (not used in the present course)

> `npm start`

    - to lauch our App on Expo Go
    - Inside the Terminal Window after npm start:
        - Press `a` => to execute app in Android Emulator (Android Studio must be installed)
        - Press `r` => to reload the app
        - Press `?` => to display options once again

> `npm install -g react-devtools` + start in terminal: `react-devtools`

    - react dev tools to debugg the app

> `npx expo install expo-linear-gradient`

    - apply linear gradient to background

> `npx expo install expo-font`

    - to apply custom fonts in the App (https://docs.expo.dev/versions/latest/sdk/font/)

> `npx expo install expo-splash-screen`

    - Important for loading custom fonts in the project (https://docs.expo.dev/versions/latest/sdk/splash-screen/)

### 4.2) Folder Structure for the APP

> assets
>
> > fonts : custom fonts for the app
> > images : images to be used in the app
>
> components
>
> > game : components related for the game, ex: NumberContainer.js
> > ui : components related for the app, ex: Card.js
>
> constants : variables that can be used all around the app, ex: colors.js
> screens : screens of the app (navigation)
>
> > GameOverScreen.js
> > GameScreen.js
> > StarGameScreen.js
>
> App.js : Main App Component
> app.json : App Config

### 4.3) Components Used in this APP

- > `View`
  - Like div tag (container) in web design
- > `Text`
  - To put a text, like h1, h2, p tags
- > `Button`
  - Native button component
- > `StatusBar`
  - The status bar of our phone
- > `StyleSheet`
  - To apply styles in the components
  - Defined at the end of the component as `const styles = StyleSheet.create({})`
- > `Modal`
  - Add modal window to the app
    - prop : `visible` : true or false => can be controlled with a function
    - prop : `animationType` : ex: `slide` => kind of animation, when modal appears
- > `SafeAreaView`
  - Avoid that the content collapses with for example the nodge of the camera.
  - IMPORTANT: Please import it from `react-native-safe-area-context`
- > `TextInput`
  - Like an input tag in html. It has the following props
    - prop : `style` => to apply styles
    - prop : `maxLength` => maximum length of chars
    - prop : `keyboardType` => type of keyboard
      - `number-pad`
      - `phone-pad`
    - prop : `autoCorrect` => boolean to indicate if autocorrection or not
    - prop : `value` => to bind it with the app
    - prop : `onChangeText` => liked with a handler function when user types on input
- > `ScrollView`
  - A View component, but scrollable (not recommended for long lists)
- > `FlatList`
  - For dynamic iterable list of text items
- > `Image`
  - To include an image in the app
    - prop : `source` => given in the format: `source={require('../assets/images/photo.png')}`
    - prop : `style` => styles for the image
- > `ImageBackground`
  - Apply a background image in the app (can be combined with gradient)
    - prop : `source` => path of the image
    - prop : `resizeMode` => how the image is applied, ex: 'cover'
    - prop : `style` => to apply styles with StyleSheet
    - prop : `imageStyle` => styles only related to image
- > `Alert`
  - To invoke internal phone's alert. It has 3 parameters:
  - `Alert.alert(title, message, button)`
    - title of alert
    - message to be displayed
    - button config => array with 3 parameters [buttonText, style, onPressFunction]
- > `Pressable`
  - Usually inside a `View` to make it pressable
    - prop : `onPress` => function when it is pressed
    - prop : `android_ripple` => Android Only! To apply a shadow when pressed
    - prop : `style` => combined with function `style={({pressed}) => {boolean_expression}}` to define which styles are applied when it is pressed
- > `LinearGradient`
  - To apply a linear gradient that can be combined with a background image
    - prop : `colors` => the colors are given in an array
      - Needs extra installation : `npx expo install expo-linear-gradient`
- > `Ionicons`
  - Internal library of icons for React Native with EXPO
  - library for ICONS - https://icons.expo.fyi/Index
  - `import { Ionicons } from '@expo/vector-icons';`

### 4.4) Loading and Using a custom font in the project

> App.js : imports

- `useFonts` : hook to import the custom font
  - needs extra installation : `npx expo install expo-font`
- `SplashScreen` : to apply the font
  - needs extra installation : `npx expo install expo-splash-screen`

```js
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen'; //? AppLoading from 'expo-app-loading' is deprecated
```

> App.js : establishing the font to be used

- Refer to the official documentation (https://docs.expo.dev/versions/latest/sdk/font/)

```js
// Important for Loading Fonts
SplashScreen.preventAutoHideAsync();

export default function App() {
  // =====================================================================
  // Font for the App
  // ==> From the DOCS: https://docs.expo.dev/versions/latest/sdk/font/
  // =====================================================================
  const [fontsLoaded, error] = useFonts({
    'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
    'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf')
  });
  useEffect(() => {
    if (fontsLoaded || error) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, error]);
  if (!fontsLoaded && !error) {
    return null;
  }

  // ********* MORE CODE HERE *********
}
```

### 4.5) Options for iterating list of text elements in a React Native App

> #### OPTION 1 : with Text Component

```js
{
  guessRounds.map((guessRound) => <Text key={guessRound}>{guessRound}</Text>);
}
```

> #### OPTION 2 : with FlatList Component

```js
<FlatList
  data={guessRounds}
  renderItem={(itemData) => (
    <GuessLogItem
      roundNumber={guessRoundsListLength - itemData.index}
      guess={itemData.index}
    />
  )}
  keyExtractor={(item) => item} // the same item as id
/>
```

### 4.6) Make a Component fill the whole size of the screen

```js
const styles = StyleSheet.create({
  styleToApply: {
    flex: 1
  }
});
```

### 4.7) Review of Core Fundamentals of React

> ### useEffect

- All the variables inside an useEffect function should be passed down to the dependency array
- REMEMBER: when the elements in the dependency array change, there is a re-render
- Empty depedency array means, only 1 render occurs at the beginning

```js
useEffect(() => {
  if (currentGuess === userNumber) {
    onGameOver(guessRounds.length);
  }
}, [currentGuess, userNumber, onGameOver]);
```

> ### useState

- Modifying a state which depends from other state
- Please use a function iniside set state

```js
const [currentGuess, setCurrentGuess] = useState(initialGuess);
const [guessRounds, setGuessRounds] = useState([initialGuess]);

// ... more lines of code

const newRndNumber = generateRandomBetween(
  minBoundary,
  maxBoundary,
  currentGuess
);

setCurrentGuess(newRndNumber);
setGuessRounds((prevGuessRounds) => [newRndNumber, ...prevGuessRounds]);
```

### 4.8) Text inside a Text and "Cascade Styling"

- `Text` can contain another `Text`
  - Styles applied in 1st `Text` affect the 2nd `Text`
- However, `Text` cannot contain a `View`
- `View` can contain `Text`
  - Styles applied in the `View` don't affect the `Text`

```ts,js
<Text style={styles.summaryText}>
  Your phone needed <Text style={styles.highlight}>{roundsNumber}</Text> rounds
  to guess the number <Text style={styles.highlight}>{userNumber}</Text>.
</Text>;

const styles = StyleSheet.create({
  summaryText: {
    fontFamily: 'open-sans',
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 24
  },
  highlight: {
    fontFamily: 'open-sans-bold',
    color: Colors.primary500
  }
});
```

### 4.9) Creating a custom Button: View + Pressable + Text

- From same React Native definition
- A `Button` is the combination of these 3: View + Pressable + Text
- We can define our own styled button

```ts,js
import { View, Text, Pressable, StyleSheet } from 'react-native';

import Colors from '../../constants/colors';

const PrimaryButton = ({ children, onPress }) => {
  return (
    <View style={styles.buttonOuterContainer}>
      <Pressable
        onPress={onPress}
        android_ripple={{ color: Colors.primary600 }} //? android like colorize when hover
        style={({ pressed }) =>
          pressed
            ? [styles.buttonInnerContainer, styles.pressed]
            : styles.buttonInnerContainer
        }
      >
        <Text style={styles.buttonText}>{children}</Text>
      </Pressable>
    </View>
  );
};

export default PrimaryButton;

// styles
const styles = StyleSheet.create({
  buttonOuterContainer: {
    borderRadius: 28,
    margin: 4,
    overflow: 'hidden'
  },
  buttonInnerContainer: {
    backgroundColor: Colors.primary500,
    paddingVertical: 8,
    paddingHorizontal: 16,
    //? shadow only Android
    elevation: 2
  },
  buttonText: {
    color: 'white',
    textAlign: 'center'
  },
  pressed: {
    //? hover colorization for IOS
    opacity: 0.75
  }
});
```

### 4.10) Constants for the whole App

- Usually in folder in the root of the App called `constants`
- As an example: colors that our app will use

> colors.js

```js
// Properties that I wull use in the whole App

const Colors = {
  primary500: '#72063c',
  primary600: '#640233',
  primary700: '#4e0329',
  primary800: '#3b021f',

  accent500: '#ddb52f'
};

export default Colors;
```

### 4.11) Change and manage different Screens without Navigation

- If we have a `screens` folder, and inside
  - GameOverScreen.js
  - GameScreen.js
  - StartGameScreen.js

```js
export default function App() {
  //
  //
  // ..... more code
  //
  //

  // =========================================
  // Change Screens depending on Game State
  // =========================================
  // => StartGameScreen
  let screen = <StartGameScreen onPickNumber={pickedNumberHandler} />;
  // => GameScreen
  if (userNumber) {
    screen = (
      <GameScreen userNumber={userNumber} onGameOver={gameOverHandler} />
    );
  }
  // => GameOverScreen
  if (gameIsOver && userNumber) {
    screen = (
      <GameOverScreen
        userNumber={userNumber}
        roundsNumber={guessRounds}
        onStartNewGame={startNewGameHandler}
      />
    );
  }

  // ..... more code

  return <View>{screen}</View>;
}
```

### 4.12) Override Styles from Child into the Parent

- Styles defined in the Child
- Can be overriden in the Parent
- Prop Style can be defined
- Remember that prop `style` can be given as array
  - Last element of array overrides previous styles!

> Child Component

```ts,js
import { Text, StyleSheet } from 'react-native';

const ChildComponent = ({ children, style }) => {
  return <Text style={[styles.childrenStyles, style]}>{children}</Text>;
};

export default ChildComponent;

const styles = StyleSheet.create({
  childrenStyles: {
    fontSize: 20
  }
});

```

> Parent Component

```ts,js
import { Text, StyleSheet } from 'react-native';

const ParentComponent = ({ children, style }) => {
  return (
    <ChildComponent style={[styles.parentStyles, style]}>
      Here comes my children!
    </ChildComponent>
  );
};

export default ChildComponent;

const styles = StyleSheet.create({
  parentStyles: {
    fontSize: 60
  }
});

```

### 4.13) Remember box-shadow Android VS. IOS

> Typical Card Component => Card.js

```ts,js
import { View, StyleSheet } from 'react-native';

import Colors from '../../constants/colors';

const Card = ({ children }) => {
  return <View style={styles.card}>{children}</View>;
};

export default Card;

const styles = StyleSheet.create({
  card: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    marginTop: 36,
    marginHorizontal: 24,
    backgroundColor: Colors.primary800,
    borderRadius: 8,
    //? shadow - Android Only
    elevation: 4,
    //? shadow - IOS
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 }, // shadow positioning
    shadowRadius: 6,
    shadowOpacity: 0.25 // how transparent is the shadow
  }
});
```
