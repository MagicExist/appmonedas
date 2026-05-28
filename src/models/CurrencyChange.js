// CurrencyChange entity: the value of a currency on a given date.
// The API returns the fields in Spanish (fecha, valor), mapped here.
export default class CurrencyChange {
  constructor(id, date, value) {
    this.id = id;
    this.date = date;
    this.value = value;
  }

  static fromJson(json) {
    return new CurrencyChange(json.id, json.fecha, json.valor);
  }

  static fromJsonList(list) {
    return (list || []).map(CurrencyChange.fromJson);
  }
}
