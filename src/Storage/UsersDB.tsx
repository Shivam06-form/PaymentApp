import SQLite from 'react-native-sqlite-2';

const db = SQLite.openDatabase('UserDB.db', '1.0', 'User Database', 200000);

/* Create users table */
export const createUsersTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT,
        password TEXT
      );`,
    );
  });
};

/* Insert multiple users */
export type User = {
  id: string | number;
  name: string;
  password: string;
};

export const insertUsers = (users: User[]) => {
  db.transaction(tx => {
    users.forEach(user => {
      tx.executeSql(
        `INSERT OR REPLACE INTO users (id, name, password)
         VALUES (?, ?, ?);`,
        [String(user.id), user.name, user.password],
      );
    });
  });
};

export const getAllUsers = (callback: (users: User[]) => void) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM users;',
      [],
      (_, result) => {
        const users: User[] = [];

        for (let i = 0; i < result.rows.length; i++) {
          users.push(result.rows.item(i));
        }

        callback(users);
      },
      (_, error) => {
        console.log('Fetch error:', error);
        return false;
      },
    );
  });
};
