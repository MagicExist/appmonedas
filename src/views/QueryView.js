import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import QueryPresenter from "../presenters/QueryPresenter";

// Currency-change query view (passive): it renders the currency dropdown, the
// date fields and the results list. All the logic lives in the presenter,
// which updates the view through the contract it is given.
export default function QueryView({ token, onLogout }) {
  const [currencies, setCurrencies] = useState([]);
  const [currencyId, setCurrencyId] = useState(null);
  const [from, setFrom] = useState("2025-01-01");
  const [to, setTo] = useState("2025-01-31");
  const [changes, setChanges] = useState([]);
  const [loadingCurrencies, setLoadingCurrencies] = useState(true);
  const [querying, setQuerying] = useState(false);

  // Contract the presenter uses to communicate with the view.
  const contract = useMemo(
    () => ({
      showLoadingCurrencies: setLoadingCurrencies,
      showCurrencies: (list) => {
        setCurrencies(list);
        if (list.length > 0) setCurrencyId(list[0].id);
      },
      showQuerying: setQuerying,
      showChanges: setChanges,
      showError: (message) => Alert.alert("Error", message),
      showMessage: (title, message) => Alert.alert(title, message),
    }),
    []
  );

  const presenter = useMemo(
    () => new QueryPresenter(contract, token),
    [contract, token]
  );

  // When the screen mounts we ask the presenter for the currencies.
  useEffect(() => {
    presenter.loadCurrencies();
  }, [presenter]);

  if (loadingCurrencies) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#7b1fa2" />
        <Text style={{ marginTop: 12 }}>Loading currencies...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Currency Exchange Query</Text>
        <TouchableOpacity onPress={onLogout}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.pickerBox}>
        <Picker selectedValue={currencyId} onValueChange={setCurrencyId}>
          {currencies.map((c) => (
            <Picker.Item key={c.id} label={c.name} value={c.id} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>From (YYYY-MM-DD)</Text>
      <TextInput
        style={styles.input}
        value={from}
        onChangeText={setFrom}
        autoCapitalize="none"
        placeholder="2025-01-01"
      />

      <Text style={styles.label}>To (YYYY-MM-DD)</Text>
      <TextInput
        style={styles.input}
        value={to}
        onChangeText={setTo}
        autoCapitalize="none"
        placeholder="2025-01-31"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => presenter.query(currencyId, from, to)}
        disabled={querying}
      >
        {querying ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Query Changes</Text>
        )}
      </TouchableOpacity>

      <FlatList
        style={styles.list}
        data={changes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.date}>Date: {item.date}</Text>
            <Text style={styles.value}>Value: {item.value}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f3f7" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: "bold", color: "#4a148c", flex: 1 },
  logout: { color: "#7b1fa2", fontWeight: "600" },
  pickerBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
    marginBottom: 8,
  },
  label: { fontSize: 13, color: "#666", marginTop: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  button: {
    marginTop: 16,
    backgroundColor: "#7b1fa2",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  list: { marginTop: 16 },
  row: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  date: { fontSize: 15, color: "#333" },
  value: { fontSize: 13, color: "#777" },
});
