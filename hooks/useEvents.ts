import { deleteEvent, deleteEventButtons } from "@/database/deleteQueries";
import {
  getEventOffButtons,
  getEventOnButtons,
  getEvents,
} from "@/database/getQueries";
import { config } from "@/config";
import { insertEvent, insertEventButtons } from "@/database/insertQueries";
import WebSocketService from "@/services/SocketManager";
import type { Event } from "@/types/type";
import { useMemo, useState } from "react";

export function useEvents() {
  const [eventMap, setEventMap] = useState<Map<number, Event>>(new Map());
  const delay = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

  const loadEvents = async () => {
    const events = await getEvents();
    setEventMap(new Map(events.map((event) => [event.id, event])));
  };

  const events = useMemo(() => {
    return [...eventMap.values()];
  }, [eventMap]);

  const addEvent = async (name: string, eventId: number, image: string) => {
    try {
      await insertEvent(name, eventId, image);
    } catch (error) {
      console.log(error);
    }
    const events = await getEvents();
    setEventMap((prev) => {
      const newMap = new Map(prev);
      newMap.set(events.length, {
        id: events.length,
        name: name,
        eventId: eventId,
        image: image,
      });
      return newMap;
    });
  };

  const delEvent = async (eventId: number) => {
    try {
      await deleteEvent(eventId);
      await deleteEventButtons(eventId);
      setEventMap((prev) => {
        const newMap = new Map(prev);
        newMap.delete(eventId);
        return newMap;
      });
    } catch (error) {
      console.log(error);
    }
  };
  const updateEvents = async () => {};

  const addPolsToEvents = async (
    eventOnButtons: [],
    eventOffButtons: [],
    eventId: number,
  ) => {
    try {
      await insertEventButtons(eventId, eventOnButtons, eventOffButtons);
    } catch (error) {
      console.log(error);
    }
  };

  const toggleEvent = async (eventId: number, delayTime: number) => {
    try {
      const eventOnBu = await getEventOnButtons(eventId);
      const eventOffBu = await getEventOffButtons(eventId);
      if (eventOnBu && eventOffBu) {
        const socket = WebSocketService.getInstance();
        const eventOn = JSON.parse(eventOnBu.eventOnButtons);
        const eventOff = JSON.parse(eventOffBu.eventOffButtons);
        for (const eventGi of eventOn) {
          socket.send(
            JSON.stringify({
              targetId: config.eventTargetId,
              payload: `$L=${eventGi}&A=10#`,
            }),
          );
          console.log(eventGi);
          await delay(delayTime);
        }
        for (const eventGi of eventOff) {
          socket.send(
            JSON.stringify({
              targetId: config.eventTargetId,
              payload: `$L=${eventGi}&A=0#`,
            }),
          );
          console.log(eventGi, "off");
          await delay(500);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const eventsButtons = async (eventId: number) => {
    try {
      const eventButtons = await getEventOnButtons(eventId);
      console.log(eventButtons);
    } catch (error) {
      console.log(error);
    }
  };

  return {
    events,
    eventMap,
    reload: loadEvents,
    addEvent,
    eventsButtons,
    toggleEvent,
    addPolsToEvents,
    updateEvents,
    delEvent,
  };
}
