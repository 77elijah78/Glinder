import { deleteEvent, deleteEventButtons } from "@/database/deleteQueries";
import { getEventButtons, getEvents } from "@/database/getQueries";
import { config } from "@/config";
import { insertEvent, insertEventButtons } from "@/database/insertQueries";
import WebSocketService from "@/services/SocketManager";
import type { Event } from "@/types/type";
import { useMemo, useCallback, useState } from "react";

export function useEvents() {
  const [eventMap, setEventMap] = useState<Map<number, Event>>(new Map());

  const loadEvents = useCallback(async () => {
    const events = await getEvents();
    setEventMap(new Map(events.map((event) => [event.id, event])));
  }, []);

  const events = useMemo(() => {
    return [...eventMap.values()];
  }, [eventMap]);

  const addEvent = useCallback(
    async (name: string, eventId: number, image: string) => {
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
    },
    [],
  );

  const delEvent = useCallback(
    async (eventId: number) => {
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
    },
    [],
  );

  const addPolsToEvents = useCallback(
    async (
      eventOnButtons: string[],
      eventOffButtons: string[],
      eventId: number,
    ) => {
      try {
        await insertEventButtons(eventId, eventOnButtons, eventOffButtons);
      } catch (error) {
        console.log(error);
      }
    },
    [],
  );

  const toggleEvent = useCallback(
    async (eventId: number, delayTime: number) => {
      try {
        const buttons = await getEventButtons(eventId);
        if (!buttons.eventOnButtons || !buttons.eventOffButtons) return;

        const socket = WebSocketService.getInstance();
        const eventOn = JSON.parse(buttons.eventOnButtons);
        const eventOff = JSON.parse(buttons.eventOffButtons);

        const sendWithDelay = (payload: string, delay: number) =>
          new Promise<void>((resolve) => {
            setTimeout(() => {
              socket.send(
                JSON.stringify({
                  targetId: config.eventTargetId,
                  payload,
                }),
              );
              resolve();
            }, delay);
          });

        const promises: Promise<void>[] = [];

        eventOn.forEach((eventGi: string, index: number) => {
          promises.push(sendWithDelay(`$L=${eventGi}&A=10#`, delayTime * index));
        });

        eventOff.forEach((eventGi: string, index: number) => {
          promises.push(
            sendWithDelay(`$L=${eventGi}&A=0#`, delayTime * (eventOn.length + index)),
          );
        });

        await Promise.all(promises);
      } catch (error) {
        console.log(error);
      }
    },
    [],
  );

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
