import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase | null = null;

export const getDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync("GlinderDB.db");
  }
  return db;
};

export const insertLoginDetail = async (
  phoneNumber: string,
  passWord: string,
  token: string,
  clientId: string,
) => {
  const db = await getDB();
  await db.runAsync(`
    DELETE FROM loginDetail
    `);
  await db.runAsync(
    `
    INSERT INTO loginDetail (phoneNumber , passWord ,clientId, token) VALUES ( ? , ? , ? , ?)
    `,
    [phoneNumber, passWord, clientId, token],
  );
};

export const insertSignUpDetail = async (
  firstName: string,
  lastName: string,
  phoneNumber: string,
) => {
  const db = await getDB();
  await db.runAsync(
    `
    INSERT INTO signUpDetail (firstName , lastName , phoneNumber) VALUES ( ? , ? , ?)`,
    [firstName, lastName, phoneNumber],
  );
};

export const insertRoom = async (id: string, name: string, image: string) => {
  const db = await getDB();
  await db.runAsync(
    `INSERT INTO rooms (id, name,image)
                       VALUES (?, ?, ?)`,
    [id, name, image],
  );
};

export const insertButton = async (
  buttonId: string,
  name: string,
  icon: string,
  roomId: string,
  roomName: string,
  state: number,
  option: string,
) => {
  const db = await getDB();
  const result = await db.runAsync(
    `INSERT INTO buttons (buttonId, name, icon,state, roomId,roomName, option)
         VALUES (?, ?, ?, ?,?,?,?)`,
    [buttonId, name, icon, state, roomId, roomName, option],
  );
  return result.insertId;
};

export const insertEvent = async (
  eventName: string,
  eventId: number,
  image: string,
) => {
  const db = await getDB();
  const result = await db.runAsync(`INSERT INTO events (name,eventId,image) VALUES (?,?,?)`, [
    eventName,
    eventId,
    image,
  ]);
  return result.insertId;
};

export const insertEventButtons = async (
  eventId: number,
  eventOnButtons: [],
  eventOffButtons: [],
) => {
  const db = await getDB();
  await db.runAsync(
    `INSERT INTO eventButtons (eventOnButtons , eventOffButtons , eventId) VALUES (?,?, ?)`,
    [JSON.stringify(eventOnButtons), JSON.stringify(eventOffButtons), eventId],
  );
};
