import { useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet } from "react-native";
import LoginView from "./src/views/LoginView";
import QueryView from "./src/views/QueryView";

// Root component. It keeps the token in memory: when there is no token it
// shows the login; once logged in it shows the currency-change query screen.
export default function App() {
  const [token, setToken] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {token ? (
        <QueryView token={token} onLogout={() => setToken(null)} />
      ) : (
        <LoginView onLogin={(newToken) => setToken(newToken)} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f3f7",
  },
});
