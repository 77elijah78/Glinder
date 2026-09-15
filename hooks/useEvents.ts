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

  const loadEvents = async () => {
    const events = await getEvents();
    setEventMap(new Map(events.map((event) => [event.id, event])));
  };

  const events = useMemo(() => {
    return [...eventMap.values()];
  }, [eventMap]);

  const addEvent = async (name: string, eventId: number, image: string) => {
    try {
      const newId = await insertEvent(name, eventId, image);
      setEventMap((prev) => {
        const newMap = new Map(prev);
        newMap.set(newId, {
          id: newId,
          name: name,
          eventId: eventId,
          image: image,
        });
        return newMap;
      });
    } catch (error) {
      console.log(error);
    }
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

        eventOn.forEach((eventGi: string, index: number) => {
          setTimeout(() => {
            socket.send(
              JSON.stringify({
                targetId: config.eventTargetId,
                payload: `$L=${eventGi}&A=10#`,
              }),
            );
          }, delayTime * index);
        });

        eventOff.forEach((eventGi: string, index: number) => {
          setTimeout(() => {
            socket.send(
              JSON.stringify({
                targetId: config.eventTargetId,
                payload: `$L=${eventGi}&A=0#`,
              }),
            );
          }, delayTime * (eventOn.length + index));
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return {
    events,
    eventMap,
    reload: loadEvents,
    addEvent,
    toggleEvent,
    addPolsToEvents,
    delEvent,
  };
}
