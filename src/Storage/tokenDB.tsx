import SQLite from 'react-native-sqlite-2';

const db = SQLite.openDatabase('UserDB.db', '1.0', 'User Database', 200000);

/* Create token table */
export const createTokenTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS auth_token (
        id INTEGER PRIMARY KEY NOT NULL,
        token TEXT
      );`,
    );
  });
};

/* Save token (single-row) */
export const saveToken = (token: string) => {
  db.transaction(tx => {
    tx.executeSql(
      `INSERT OR REPLACE INTO auth_token (id, token)
       VALUES (1, ?);`,
      [token],
    );
  });
};

/* Get token */
export const getToken = (): Promise<string | null> => {
  return new Promise(resolve => {
    db.transaction(tx => {
      tx.executeSql(
        `SELECT token FROM auth_token WHERE id = 1`,
        [],
        (_, result) => {
          resolve(result.rows.length > 0 ? result.rows.item(0).token : null);
        },
      );
    });
  });
};

/* Delete token (logout) */
export const deleteToken = () => {
  db.transaction(tx => {
    tx.executeSql(`DELETE FROM auth_token WHERE id = 1`);
  });
};
