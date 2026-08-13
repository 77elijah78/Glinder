type ReadyStateListener = (ready: boolean) => void;

class WebSocketService {
  private static instance: WebSocketService | null = null;
  private socket: WebSocket | null = null;
  private pingInterval: ReturnType<typeof setInterval> | null = null;
  private messageHandler: ((event: MessageEvent) => void) | null = null;
  public readyState = false;

  private constructor() {}

  static getInstance(): WebSocketService {
    if (!WebSocketService.instance) {
      WebSocketService.instance = new WebSocketService();
    }
    return WebSocketService.instance;
  }

  connect(url: string | URL, token: string | null) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      return;
    }

    // @ts-ignore
    this.socket = new WebSocket(url, null, {
      headers: { Authorization: `Bearer ${token}`, UserAgent: "reza" },
    });

    this.socket.onopen = () => {
      this.startPing();
      console.log("Connected");
      this.readyState = true;
      this.notifyReadyState();
    };

    this.socket.onmessage = (event: MessageEvent) => {
      if (this.messageHandler) {
        this.messageHandler(event);
      }
    };

    this.socket.onerror = (error) => {
      this.readyState = false;
      this.notifyReadyState();
    };

    this.socket.onclose = (event) => {
      this.stopPing();
      this.socket = null;
      this.readyState = false;
      this.notifyReadyState();
    };
  }

  private defaultMessageHandler = (event: MessageEvent) => {};

  public setOnMessage(handler: (event: MessageEvent) => void) {
    this.messageHandler = handler;

    if (this.socket) {
      this.socket.onmessage = (event: MessageEvent) => {
        this.messageHandler?.(event);
      };
    }
  }

  send(data: any) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(data);
    } else {
    }
  }

  private startPing() {
    this.pingInterval = setInterval(() => {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.socket.send(JSON.stringify({ type: "ping" }));
      }
    }, 30000);
  }

  private stopPing() {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.close(1000, "Normal closure");
      this.stopPing();
      this.socket = null;
    }
  }
  private readyStateListeners: ReadyStateListener[] = [];

  subscribeReadyState(listener: ReadyStateListener) {
    this.readyStateListeners.push(listener);

    listener(this.readyState);

    return () => {
      this.readyStateListeners = this.readyStateListeners.filter(
        (l) => l !== listener,
      );
    };
  }

  private notifyReadyState() {
    this.readyStateListeners.forEach((l) => l(this.readyState));
  }
}

export default WebSocketService;
