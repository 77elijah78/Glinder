import type { Button, Event, Room } from "@/types/type";
import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase | null = null;

type ModCountResult = { count: number };

export const getDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync("GlinderDB.db");
  }
  return db;
};

export const getEvents = async (): Promise<Event[]> => {
  const db = await getDB();
  return await db.getAllAsync(`SELECT *
                                 FROM events`);
};

export const getEventOnButtons = async (eventId:number):Promise<{eventOnButtons:string}> => {
  const db = await getDB();
  const result = (await db.getAllAsync<{eventOnButtons:string}>(
    `SELECT eventOnButtons
                                 FROM eventButtons
                                 WHERE eventId = ?`,
    [eventId],
  ))[0];
  return result ?? { eventOnButtons: "" };
};

export const getEventOffButtons = async (eventId:number):Promise<{eventOffButtons:string}> => {
  const db = await getDB();
  const result = (await db.getAllAsync<{eventOffButtons:string}>(
    `SELECT eventOffButtons
                                 FROM eventButtons
                                 WHERE eventId = ?`,
    [eventId],
  ))[0];
  return result ?? { eventOffButtons: "" };
};

export const getLoginDetailPhone = async (): Promise<string | null> => {
  const db = await getDB();
  try {
    const [result] = await db.getAllAsync<{ phoneNumber: string }>(`
      SELECT phoneNumber FROM loginDetail LIMIT 1;
    `);

    return result?.phoneNumber ?? null;
  } catch (error) {
    return null;
  }
};

export const getLoginDetailClientId = async (): Promise<string | null> => {
  const db = await getDB();
  try {
    const [result] = await db.getAllAsync<{ clientId: string }>(`
      SELECT clientId FROM loginDetail LIMIT 1;
    `);

    return result?.clientId ?? null;
  } catch (error) {
    return null;
  }
};

export const getLoginDetailPass = async (): Promise<string | null> => {
  const db = await getDB();
  try {
    const [result] = await db.getAllAsync<{ passWord: string }>(`
      SELECT passWord FROM loginDetail LIMIT 1;
    `);

    return result?.passWord ?? null;
  } catch (error) {
    return null;
  }
};

export const getSignUpDetail = async (phoneNumber: string) => {
  const db = await getDB();
  return await db.getAllAsync(
    `
    SELECT * FROM signUpDetail WHERE phoneNumber = ?`,
    [phoneNumber],
  );
};

export const getRooms = async (): Promise<Room[]> => {
  const db = await getDB();
  return await db.getAllAsync(`SELECT *
                                 FROM rooms`);
};

export const getButtonsByRoom = async (roomId: string): Promise<Button[]> => {
  const db = await getDB();
  return await db.getAllAsync(
    `SELECT *
                                 FROM buttons
                                 WHERE roomId = ?`,
    [roomId],
  );
};

export const getButtons = async (): Promise<Button[]> => {
  const db = await getDB();
  return await db.getAllAsync(`SELECT * FROM buttons`);
};

export const getButtonState = async (
  buttonId: number,
): Promise<number | boolean> => {
  const db = await getDB();
  const result = (await db.getFirstAsync(
    `SELECT state
           FROM buttons
           WHERE buttonId = ?`,
    [buttonId],
  )) as { state: number | boolean } | undefined;
  return result?.state ?? false;
};

export const getButtonCountByRoom = async (roomId: string): Promise<number> => {
  const db = await getDB();
  const result = (await db.getFirstAsync(
    `SELECT COUNT(*) as count
         FROM buttons
         WHERE roomId = ?`,
    [roomId],
  )) as ModCountResult | undefined;
  return result?.count ?? 0;
};

export const getLoginToken = async (): Promise<string | null> => {
  const db = await getDB();

  try {
    const token1 = await db.getFirstAsync<{ token: string }>(`
  SELECT token FROM loginDetail`);

    if (token1) {
      return token1.token;
    } else {
      return null;
    }
  } catch (err) {
    return null;
  }
};

export const getRoomIdByFeedback = async (
  buttonId: number,
): Promise<string | null> => {
  const db = await getDB();
  const result = await db.getFirstAsync<{ roomId: string }>(
    `SELECT roomId FROM buttons WHERE buttonId = ?`,
    [buttonId],
  );

  return result?.roomId ?? null;
};
