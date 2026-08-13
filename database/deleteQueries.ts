import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase | null = null;

export const getDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync("GlinderDB.db");
  }
  return db;
};

export const deleteRoom = async (id: any) => {
  const db = await getDB();
  await db.runAsync(
    `DELETE
                       FROM rooms
                       WHERE id = ?`,
    [id],
  );
};

export const deleteAllButtonsRoom = async (id: any) => {
  const db = await getDB();
  await db.runAsync(
    `DELETE  
                      FROM buttons 
                      WHERE roomId = ?`,
    [id],
  );
};

export const deleteButton = async (id: number, roomId: string) => {
  const db = await getDB();
  await db.runAsync(
    `DELETE
                       FROM buttons
                       WHERE id = ?
                         AND roomId = ?`,
    [id, roomId],
  );
};

export const deleteLoginDetail = async (phoneNumber: string | null) => {
  const db = await getDB();
  await db.runAsync(`DELETE FROM loginDetail WHERE phoneNumber = ?`, [
    phoneNumber,
  ]);
};

export const deleteEvent = async (eventId: number) => {
  const db = await getDB();
  await db.runAsync(`DELETE FROM events WHERE eventId = ?`, [eventId]);
};

export const deleteEventButtons = async (eventId: number) => {
  const db = await getDB();
  await db.runAsync(`DELETE FROM eventButtons WHERE eventId = ?`,[eventId])
}
