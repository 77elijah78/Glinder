import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase | null = null;

export const getDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync("GlinderDB.db");
  }
  return db;
};

export const updateButtonByRoom = async (
  id: number,
  name: string,
  icon: string,
  option: string,
  roomId: string,
  buttonId: string,
) => {
  const db = await getDB();
  await db.runAsync(
    `UPDATE buttons
         SET buttonId = ?,
             name     = ?,
             icon     = ?,
             option   = ?
         WHERE id = ?
           AND roomId = ?`,
    [buttonId, name, icon, option, id, roomId],
  );
};

export const updateButtonState = async (
  buttonid: number,
  roomId: string | null,
  state: number,
) => {
  const db = await getDB();
  await db.runAsync(
    `UPDATE buttons 
          SET state = ?
          WHERE buttonId = ?
            AND roomId = ?`,
    [state, buttonid, roomId],
  );
};

export const updateButtonsFromStats = async (roomId: string, stats: { buttonId: string; state: number }[]) => {
  const db = await getDB();

  try {
    await db.withTransactionAsync(async () => {
      for (const stat of stats) {
        await db.runAsync(
          `UPDATE buttons SET state = ? WHERE buttonId = ? AND roomId = ?`,
          [stat.state, stat.buttonId, roomId],
        );
      }
    });
  } catch (error) {
    console.error("Failed to update button states:", error);
  }
};


export const updateEventButtons = async (eventOnButtons:[],eventOffButtons:[],eventId:number) => {
  const db = getDB()
  try {
    (await db).runAsync(`UPDATE eventButtons SET eventOnButtons = ?,eventOffButtons = ? WHERE eventId = ?`,
      JSON.stringify(eventOnButtons),
      JSON.stringify(eventOffButtons),
      eventId)
  } catch (error) {
    console.log(error)
  }
}
