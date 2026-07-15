export default class User {
  constructor({ id = null, name = '', token = null } = {}) {
    this.id = id
    this.name = name
    this.token = token
  }

  static fromJson(json) {
    return new User({ id: json.id, name: json.name, token: json.token })
  }
}
