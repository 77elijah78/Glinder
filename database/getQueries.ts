import type { Button, Event, LoginDetail, Room } from "@/types/type";
import { getDB } from "./connection";

export const getEvents = async (): Promise<Event[]> => {
  const db = await getDB();
  return await db.getAllAsync(`SELECT *
                                 FROM events`);
};

export const getEventButtons = async (eventId: number): Promise<{
  eventOnButtons: string;
  eventOffButtons: string;
}> => {
  const db = await getDB();
  const result = (await db.getAllAsync<{
    eventOnButtons: string;
    eventOffButtons: string;
  }>(
    `SELECT eventOnButtons, eventOffButtons
         FROM eventButtons
         WHERE eventId = ?`,
    [eventId],
  ))[0];
  return result ?? { eventOnButtons: "", eventOffButtons: "" };
};

export const getLoginDetails = async (): Promise<LoginDetail | null> => {
  const db = await getDB();
  try {
    const [result] = await db.getAllAsync<LoginDetail>(`
      SELECT phoneNumber, passWord, clientId, token FROM loginDetail LIMIT 1;
    `);
    return result ?? null;
  } catch {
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

export const getRoomsWithButtonCounts = async (): Promise<
  (Room & { buttonCount: number })[]
> => {
  const db = await getDB();
  return await db.getAllAsync(`
    SELECT r.*, COUNT(b.id) as buttonCount
    FROM rooms r
    LEFT JOIN buttons b ON r.id = b.roomId
    GROUP BY r.id
  `);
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
   const result = (await db.getFirstAsync<{ count: number }>(
     `SELECT COUNT(*) as count
          FROM buttons
          WHERE roomId = ?`,
     [roomId],
   )) as { count: number } | undefined;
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
