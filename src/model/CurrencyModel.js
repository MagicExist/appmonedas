import { API_BASE_URL } from "../config";
import Currency from "../models/Currency";
import CurrencyChange from "../models/CurrencyChange";

// Model layer for currencies: encapsulates access to the protected endpoints.
// It receives the token obtained at login to authenticate every request.
export default class CurrencyModel {
  constructor(token) {
    this.token = token;
  }

  _headers() {
    return {
      Authorization: `Bearer ${this.token}`,
      "Content-Type": "application/json",
    };
  }

  // GET /api/monedas/listar
  async list() {
    const response = await fetch(`${API_BASE_URL}/monedas/listar`, {
      headers: this._headers(),
    });
    if (!response.ok) {
      throw new Error("Could not load the currency list.");
    }
    return Currency.fromJsonList(await response.json());
  }

  // POST /api/monedas/listarporperiodo
  // Body keys must match the backend DTO: { idMoneda, Desde, Hasta }.
  // Dates are sent in YYYY-MM-DD format.
  async changesByPeriod(currencyId, from, to) {
    const response = await fetch(`${API_BASE_URL}/monedas/listarporperiodo`, {
      method: "POST",
      headers: this._headers(),
      body: JSON.stringify({ idMoneda: currencyId, Desde: from, Hasta: to }),
    });
    if (!response.ok) {
      throw new Error("Could not load the currency changes.");
    }
    return CurrencyChange.fromJsonList(await response.json());
  }
}
