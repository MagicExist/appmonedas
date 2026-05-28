// User entity (mirror of the backend entity).
// Note: the API returns the fields in Spanish (usuario, nombre), so we map
// them here to English property names.
export default class User {
  constructor(id, username, name) {
    this.id = id;
    this.username = username;
    this.name = name;
  }

  static fromJson(json) {
    if (!json) return null;
    return new User(json.id, json.usuario, json.nombre);
  }
}
