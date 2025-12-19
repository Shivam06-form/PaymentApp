import SQLite from 'react-native-sqlite-2';
const db = SQLite.openDatabase('UserDB.db', '1.0', 'User Database', 200000);

type PostApiParams = {
  body: {
    name: string;
    password: string;
  };
};

export const POST_API = async ({ body }: PostApiParams) => {
  const { name, password } = body;

  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `SELECT * FROM users WHERE name = ? AND password = ?`,
        [name, password],
        (_, result) => {
          if (result.rows.length > 0) {
            // ✅ mock success response

            resolve({
              success: true,
              user: result.rows.item(0),
              token: result.rows.item(0).id,
            });
          } else {
            // ❌ mock error response
            reject({
              success: false,
              message: 'Invalid credentials',
            });
          }
        },
        (_, error) => {
          reject({
            success: false,
            message: 'Database error',
            error,
          });
          return false;
        },
      );
    });
  });
};
