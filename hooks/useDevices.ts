import { deleteButton } from "@/database/deleteQueries";
import { getButtonsByRoom, getButtonState } from "@/database/getQueries";
import { config } from "@/config";
import { insertButton } from "@/database/insertQueries";
import {
  updateButtonByRoom,
  updateButtonState,
} from "@/database/updateQueries";
import WebSocketService from "@/services/SocketManager";
import type { Button } from "@/types/type";
import { useCallback, useMemo, useState } from "react";
import { ImageSourcePropType } from "react-native";

export function useDevices(roomId: string) {
  const [deviceMap, setDeviceMap] = useState<Map<number, Button>>(new Map());
  const socket = WebSocketService.getInstance();

  const loadDevices = async () => {
    const buttons = await getButtonsByRoom(roomId);
    setDeviceMap(new Map(buttons.map((button) => [button.id, button])));
  };

  const devices = useMemo(() => {
    return [...deviceMap.values()];
  }, [deviceMap]);

  const toggleDevice = useCallback(async (buttonId: string, value: boolean) => {
    socket.send(
      JSON.stringify({
        targetId: config.deviceTargetId,
        payload: value ? `$L=${buttonId}&A=10#` : `$L=${buttonId}&A=0#`,
      }),
    );
  }, [socket]);

const addDevice = useCallback(
    async (
      buttonId: string,
      name: string,
      icon: ImageSourcePropType,
      roomName: string,
      option: string,
    ) => {
      try {
        const newId = await insertButton(
          buttonId,
          name,
          icon.toString(),
          roomId,
          roomName,
          0,
          option,
        );
        socket.send(
          JSON.stringify({
            targetId: config.deviceTargetId,
            addDevice: `${buttonId}`,
          }),
        );
        setDeviceMap((prev) => {
          const newMap = new Map(prev);
          newMap.set(newId, {
            id: newId,
            name: name,
            icon: icon,
            roomId: roomId,
            roomName: roomName,
            buttonId: buttonId,
            state: false,
            option: option,
          });
          return newMap;
        });
      } catch (error) {
        console.error("Insert failed:", error);
      }
    },
    [socket, roomId],
  );

  const updateButton = useCallback(
    async (
      itemId: number,
      name: string,
      icon: ImageSourcePropType,
      buttonId: string,
      option: string,
    ) => {
      await updateButtonByRoom(
        itemId,
        name,
        icon.toString(),
        option,
        roomId,
        buttonId,
      );
      setDeviceMap((prev) => {
        const newMap = new Map(prev);

        const button = newMap.get(itemId);
        if (!button) return prev;
        newMap.set(itemId, { ...button, name: name, icon: icon, option: option });
        return newMap;
      });
    },
    [roomId],
  );

  const deleteButtonByRoom = useCallback(
    async (itemId: number) => {
      await deleteButton(itemId, roomId);
      setDeviceMap((prev) => {
        const newMap = new Map(prev);
        newMap.delete(itemId);
        return newMap;
      });
    },
    [roomId],
  );

  const updateState = useCallback(
    async (buttonId: number, state: number) => {
      await updateButtonState(buttonId, roomId, state);
      setDeviceMap((prev) => {
        const newMap = new Map(prev);
        const button = newMap.get(buttonId);
        if (!button) return prev;
        newMap.set(buttonId, { ...button, state: state });
        return newMap;
      });
    },
    [roomId],
  );

  return {
    deviceMap,
    devices,
    reload: loadDevices,
    toggleDevice,
    addDevice,
    updateButton,
    deleteButtonByRoom,
    updateState,
  };
}
