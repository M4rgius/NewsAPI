import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";

const API_KEY = "3476212f88a74a70bd1f2bccf521c701"; // Inserisci la tua API key di https://newsapi.org/
const BASE_URL = "https://newsapi.org/v2/top-headlines?country=us";

export default function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("general");

  // Funzione per recuperare le notizie dall'API
  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${BASE_URL}&category=${category}&apiKey=${API_KEY}`
      );
      const json = await response.json();
      setArticles(json.articles || []);
    } catch (error) {
      console.error("Errore durante il fetch delle notizie:", error);
    } finally {
      setLoading(false);
    }
  };

  // Esegui fetch all’avvio e ogni volta che cambia la categoria
  useEffect(() => {
    fetchNews();
  }, [category]);

  // Componente singolo articolo
  const renderItem = ({ item }) => (
    <View style={styles.newsItem}>
      {item.urlToImage && (
        <Image source={{ uri: item.urlToImage }} style={styles.image} />
      )}
      <Text style={styles.newsTitle}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🗞️ News App</Text>

      {/* Filtri per categoria */}
      <View style={styles.categories}>
        {["general", "business", "technology", "sports"].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryButton,
              category === cat && styles.activeCategory,
            ]}
            onPress={() => setCategory(cat)}
          >
            <Text style={styles.categoryText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Lista di notizie o loader */}
      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <FlatList
          data={articles}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
    marginTop: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },
  categories: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  categoryButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "#eee",
  },
  activeCategory: {
    backgroundColor: "#007bff",
  },
  categoryText: {
    color: "#000",
    fontWeight: "600",
  },
  newsItem: {
    backgroundColor: "#f9f9f9",
    marginBottom: 15,
    borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 8,
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: "#555",
  },
});
