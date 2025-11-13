import db from "../config/";

class User {
  static async findUserByemail(email: string) {
    const [rows] = await db.execute("SELECT * FROM user_data WHERE email = ?", [
      email,
    ]);
    return rows[0];
  }
  static async createUser(name: string, email: string, password: string) {
    return db.execute(
      "INSERT INTO user_data(name,email,password) VALUES(?,?,?)",
      [name, email, password]
    );
  }
}

export default User;
