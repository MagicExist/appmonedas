import CurrencyModel from "../model/CurrencyModel";

// Presenter for the currency-change query screen. It holds the screen logic
// and talks to the view only through its contract:
//   view.showLoadingCurrencies(bool)
//   view.showCurrencies(list)
//   view.showQuerying(bool)
//   view.showChanges(list)
//   view.showError(message)
//   view.showMessage(title, message)
export default class QueryPresenter {
  constructor(view, token, model = new CurrencyModel(token)) {
    this.view = view;
    this.model = model;
  }

  // Fills the dropdown with the currencies fetched from the API.
  async loadCurrencies() {
    this.view.showLoadingCurrencies(true);
    try {
      const currencies = await this.model.list();
      this.view.showCurrencies(currencies);
    } catch (e) {
      this.view.showError(e.message);
    } finally {
      this.view.showLoadingCurrencies(false);
    }
  }

  // Queries the changes of the selected currency within the date range.
  async query(currencyId, from, to) {
    if (!currencyId) {
      this.view.showError("Select a currency.");
      return;
    }

    this.view.showQuerying(true);
    try {
      const changes = await this.model.changesByPeriod(currencyId, from, to);
      this.view.showChanges(changes);
      if (changes.length === 0) {
        this.view.showMessage("No data", "There are no changes in that period.");
      }
    } catch (e) {
      this.view.showError(e.message);
    } finally {
      this.view.showQuerying(false);
    }
  }
}
