export default class Book {
  constructor({ id = null, title = '', author = '' } = {}) {
    this.id = id
    this.title = title
    this.author = author
  }

  static fromJson(json) {
    return new Book({ id: json.id, title: json.title, author: json.author })
  }
}
