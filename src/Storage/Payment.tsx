import SQLite from 'react-native-sqlite-2';

const db = SQLite.openDatabase('UserDB.db', '1.0', 'User Database', 200000);

export const createPaymentTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS payments (
        id INTEGER PRIMARY KEY,
        item TEXT,
        price INTEGER,
        status TEXT
      );`,
    );
  });
};

export const createPayment = (
  item: string,
  price: number,
  status: string,
): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `INSERT INTO payments (item, price, status)
         VALUES (?, ?, ?);`,
        [item, price, status],
        (_tx, result) => {
          console.log('Insert ID:', result.insertId);
          resolve(result.insertId); // ✅ unique id
        },
        (_tx, error) => {
          console.log('Insert error:', error);
          reject(error);
          return false;
        },
      );
    });
  });
};

export const updatePayment = (
  id: number,
  item: string,
  price: number,
  status: string,
): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `UPDATE payments
         SET item = ?, price = ?, status = ?
         WHERE id = ?;`,
        [item, price, status, id], // <-- Include id in parameters
        (_, result) => {
          resolve(result.rowsAffected > 0);
        },
        (_, error) => {
          console.log('Update payment error:', error);
          reject(error);
          return false;
        },
      );
    });
  });
};

export const getAllPayments = (): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `SELECT * FROM payments;`,
        [],
        (_, result) => {
          const rows = result.rows;
          const payments = [];

          for (let i = 0; i < rows.length; i++) {
            payments.push(rows.item(i));
          }

          resolve(payments);
        },
        (_, error) => {
          console.log('Fetch payments error:', error);
          reject(error);
          return false;
        },
      );
    });
  });
};
