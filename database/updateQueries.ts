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

export const updateButtonsFromStats = async (roomId: string, stats: any) => {
  const db = await getDB();

  const caseStatement = stats
    .map(
      (stat: { buttonId: any; state: any }) => `
      WHEN buttonId = '${stat.buttonId}' THEN ${stat.state}
    `,
    )
    .join(" ");

  const query = `
    UPDATE buttons
    SET state = CASE
      ${caseStatement}
      ELSE state  -- If no match, keep the existing state
    END
    WHERE roomId = ?;
  `;

  try {
    await db.runAsync(query, [roomId]);
  } catch (error) {}
};


export const updateEventButtons = async (eventOnButtons:[],eventOffButtons:[],eventName:string) => {
  const db = getDB()
  try {
    (await db).runAsync(`UPDATE eventButtons SET eventOnButtons = ?,eventOffButtons = ? WHERE eventName = ?`,
      JSON.stringify(eventOnButtons),
      JSON.stringify(eventOffButtons),
      eventName)
  } catch (error) {
    console.log(error)
  }
}
