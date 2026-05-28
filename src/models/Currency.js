// Currency entity (mirror of the backend entity).
// The API returns the fields in Spanish, mapped here to English names.
export default class Currency {
  constructor(id, name, code, symbol, issuer) {
    this.id = id;
    this.name = name;
    this.code = code;
    this.symbol = symbol;
    this.issuer = issuer;
  }

  static fromJson(json) {
    return new Currency(
      json.id,
      json.nombre,
      json.sigla,
      json.simbolo,
      json.emisor
    );
  }

  static fromJsonList(list) {
    return (list || []).map(Currency.fromJson);
  }
}
