/* ----------------------------- Code Attributions ----------------------------- */
/*
  Author: W3Schools
  Title: React Native Navigation
  Date Published: n.d.
  Link/URL: https://www.w3schools.com/react/react_native_navigation.asp
  Date Accessed: 22/10/2025
*/

/*
  Author: W3Schools
  Title: React Native State (useState Hook)
  Date Published: n.d.
  Link/URL: https://www.w3schools.com/react/react_usestate.asp
  Date Accessed: 22/10/2025
*/

/*
  Author: W3Schools
  Title: React Native Components
  Date Published: n.d.
  Link/URL: https://www.w3schools.com/react/react_native_components.asp
  Date Accessed: 22/10/2025
*/

import React, { useState } from "react";
import {View,Text,TextInput,Button,FlatList,Image,StyleSheet,ScrollView,Alert,TouchableOpacity,} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

/*
  Author: W3Schools
  Title: React Native TypeScript Type Definitions
  Date Published: n.d.
  Link/URL: https://www.w3schools.com/typescript/default.asp
  Date Accessed: 22/10/2025
*/

type MenuItem = {
  id: number;
  name: string;
  description: string;
  course: string;
  price: number;
  image: string;
};

type RootStackParamList = {
  Welcome: undefined;
  AddItem: undefined;
  ViewMenu: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  /*
    Author: W3Schools
    Title: React Native Alert
    Date Published: n.d.
    Link/URL: https://www.w3schools.com/react/react_native_alert.asp
    Date Accessed: 22/10/2025
  */
  const addItem = (item: MenuItem) => {
    setMenuItems((prev) => [...prev, { ...item, id: prev.length + 1 }]);
  };

  const resetItems = () => {
    Alert.alert("Confirm", "Are you sure you want to reset all menu items?", [
      { text: "Cancel", style: "cancel" },
      { text: "Yes", onPress: () => setMenuItems([]) },
    ]);
  };

  /* ----------------------------- Welcome Screen ----------------------------- */
  const WelcomeScreen = ({ navigation }: any) => (
    <View style={styles.welcomeContainer}>
      <Text style={styles.title}>Welcome to Christoffel's Menu App</Text>

      <TouchableOpacity
        style={styles.smallButton}
        onPress={() => navigation.navigate("AddItem")}
      >
        <Text style={styles.btnText}>Add Item</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.smallButton, { backgroundColor: "#1e3a8a" }]}
        onPress={() => navigation.navigate("ViewMenu")}
      >
        <Text style={styles.btnText}>View Menu</Text>
      </TouchableOpacity>
    </View>
  );

  /* ----------------------------- Add Item Screen ----------------------------- */
  /*
    Author: W3Schools
    Title: React Native TextInput
    Date Published: n.d.
    Link/URL: https://www.w3schools.com/react/react_native_textinput.asp
    Date Accessed: 22/10/2025
  */

  const AddItemScreen = ({ navigation }: any) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [course, setCourse] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");

    const handleAdd = () => {
      if (!name || !description || !price || !image) {
        Alert.alert("Please fill in all fields including an image link!");
        return;
      }

      addItem({
        id: 0,
        name,
        description,
        course,
        price: parseFloat(price),
        image,
      });

      Alert.alert("Item added successfully!");
      setName("");
      setDescription("");
      setCourse("");
      setPrice("");
      setImage("");
    };

    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Add a Menu Item</Text>

        {/* Preview cards */}
        {menuItems.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 10 }}>
              Current Menu Preview
            </Text>
            {menuItems.map((item) => (
              <View key={item.id} style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
                <View style={styles.cardText}>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <Text>{item.description}</Text>
                  <Text>Category: {item.course}</Text>
                  <Text>Price: R{item.price.toFixed(2)}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Input fields */}
        <TextInput
          placeholder="Item Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          placeholder="Description"
          style={styles.input}
          value={description}
          onChangeText={setDescription}
        />
        <TextInput
          placeholder="Food Category"
          style={styles.input}
          value={course}
          onChangeText={setCourse}
        />
        <TextInput
          placeholder="Price"
          keyboardType="numeric"
          style={styles.input}
          value={price}
          onChangeText={setPrice}
        />
        <TextInput
          placeholder="Image URL"
          style={styles.input}
          value={image}
          onChangeText={setImage}
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.btnPrimary} onPress={handleAdd}>
            <Text style={styles.btnText}>Add Item</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btnPrimary, { backgroundColor: "#1e3a8a" }]}
            onPress={() => navigation.navigate("ViewMenu")}
          >
            <Text style={styles.btnText}>View Menu</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  /* ----------------------------- View Menu Screen ----------------------------- */
  /*
    Author: W3Schools
    Title: React Native FlatList
    Date Published: n.d.
    Link/URL: https://www.w3schools.com/react/react_native_flatlist.asp
    Date Accessed: 22/10/2025
  */
  const ViewMenuScreen = () => (
    <View style={styles.container}>
      <Text style={styles.title}>Menu ({menuItems.length} items)</Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text>{item.description}</Text>
              <Text>Category: {item.course}</Text>
              <Text>Price: R{item.price.toFixed(2)}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            No items yet — add one!
          </Text>
        }
      />

      {menuItems.length > 0 && (
        <TouchableOpacity style={styles.btnReset} onPress={resetItems}>
          <Text style={styles.btnText}>Reset Menu</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ title: "Home" }} />
        <Stack.Screen name="AddItem" component={AddItemScreen} options={{ title: "Add Coffee" }} />
        <Stack.Screen name="ViewMenu" component={ViewMenuScreen} options={{ title: "Coffee Menu" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/*
  Author: W3Schools
  Title: React Native StyleSheet
  Date Published: n.d.
  Link/URL: https://www.w3schools.com/react/react_native_stylesheet.asp
  Date Accessed: 22/10/2025
*/

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#e0f2fe",
  },
  welcomeContainer: {
    flex: 1,
    backgroundColor: "#dbeafe",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 25,
    textAlign: "center",
    fontWeight: "bold",
    color: "#1e3a8a",
  },
  input: {
    borderWidth: 1,
    borderColor: "#60a5fa",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#f0f9ff",
  },
  card: {
    backgroundColor: "#f0f9ff",
    borderRadius: 12,
    marginBottom: 15,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#93c5fd",
  },
  cardImage: {
    width: "100%",
    height: 150,
  },
  cardText: {
    padding: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e3a8a",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  btnPrimary: {
    flex: 1,
    backgroundColor: "#3b82f6",
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: "center",
  },
  smallButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 8,
    width: "60%",
  },
  btnReset: {
    backgroundColor: "#dc2626",
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
});
