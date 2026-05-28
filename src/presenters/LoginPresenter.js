import UserModel from "../model/UserModel";

// Presenter for the login screen. It holds the screen logic and talks to the
// view only through its contract:
//   view.showLoading(bool)
//   view.showError(message)
//   view.onLoginSuccess(token, user)
export default class LoginPresenter {
  constructor(view, model = new UserModel()) {
    this.view = view;
    this.model = model;
  }

  async signIn(username, password) {
    if (!username || !password) {
      this.view.showError("Enter username and password.");
      return;
    }

    this.view.showLoading(true);
    try {
      const { token, user } = await this.model.login(username.trim(), password);
      this.view.onLoginSuccess(token, user);
    } catch (e) {
      this.view.showError(e.message);
    } finally {
      this.view.showLoading(false);
    }
  }
}
