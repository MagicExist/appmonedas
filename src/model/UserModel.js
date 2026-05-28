import { API_BASE_URL } from "../config";
import User from "../models/User";

// Model layer for users: encapsulates access to the authentication API.
export default class UserModel {
  // GET /api/usuarios/validar/{username}/{password}
  // Returns { user: User, token: string }.
  // When the credentials are invalid the backend returns an empty token,
  // so we treat that as an error.
  async login(username, password) {
    const url = `${API_BASE_URL}/usuarios/validar/${encodeURIComponent(
      username
    )}/${encodeURIComponent(password)}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Could not connect to the server.");
    }

    const data = await response.json();
    if (!data.token) {
      throw new Error("Invalid username or password.");
    }

    return {
      user: User.fromJson(data.usuario),
      token: data.token,
    };
  }
}
