import { getDB } from "./connection";

export const initializeSchema = async () => {
  const db = await getDB();

  await db.runAsync(`
        CREATE TABLE IF NOT EXISTS rooms
        (
            id
            TEXT
            PRIMARY
            KEY
            NOT
            NULL,
            name
            TEXT,
            image
            TEXT
        );
    `);

  await db.runAsync(`
        CREATE TABLE IF NOT EXISTS buttons
        (
            id
            INTEGER
            PRIMARY
            KEY
            AUTOINCREMENT,
            buttonId
            TEXT,
            name
            TEXT,
            icon
            TEXT,
            state
            INTEGER,
            option
            TEXT,
            roomId
            TEXT,
            roomName
            TEXT,
            FOREIGN
            KEY
        (
            roomId
        ) REFERENCES rooms
        (
            id
        )
            );
    `);

  await db.runAsync(`CREATE TABLE IF NOT EXISTS events
      (
          id
          INTEGER
          PRIMARY
          KEY
          AUTOINCREMENT,
          eventId
          TEXT,
          name
          TEXT,
          image
          TEXT
      );
    `);

  await db.runAsync(`CREATE TABLE IF NOT EXISTS eventButtons 
        (
            id
            INTEGER
            PRIMARY
            KEY
            AUTOINCREMENT,
            eventOnButtons
            TEXT,
            eventOffButtons
            TEXT,
            eventId
            TEXT,
            FOREIGN
            KEY
            (
                eventId
            ) REFERENCES events
             (
                eventId
             )
        )`);

  await db.runAsync(`
        CREATE TABLE IF NOT EXISTS signUpDetail(
            firstName
            TEXT,
            lastName
            TEXT,
            phoneNumber
            TEXT
        )
        `);

  await db.runAsync(`
  CREATE TABLE IF NOT EXISTS loginDetail (
    phoneNumber TEXT,
    passWord TEXT,
    clientId TEXT,
    token TEXT
  );
  `);
};
