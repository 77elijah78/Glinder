import { getDB } from "./connection";

export const initDB = async () => {
  await getDB();
};
