import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import LoginPresenter from "../presenters/LoginPresenter";

// Login view (passive): it only renders the UI and delegates the user actions
// to the presenter. The presenter updates the view through the contract it is
// given (showLoading, showError, onLoginSuccess).
export default function LoginView({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Contract the presenter uses to communicate with the view.
  const contract = useMemo(
    () => ({
      showLoading: setLoading,
      showError: (message) => Alert.alert("Error", message),
      onLoginSuccess: (token, user) => onLogin(token, user),
    }),
    [onLogin]
  );

  const presenter = useMemo(() => new LoginPresenter(contract), [contract]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign in</Text>

      <Text style={styles.label}>Username:</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        placeholder="username"
      />

      <Text style={styles.label}>Password:</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="password"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => presenter.signIn(username, password)}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Sign in</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#f5f3f7",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
    color: "#4a148c",
  },
  label: { fontSize: 14, color: "#555", marginTop: 12 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#999",
    paddingVertical: 8,
    fontSize: 16,
  },
  button: {
    marginTop: 28,
    backgroundColor: "#7b1fa2",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
