export type ClassroomMessage =
  | {
      type: "sentence";
      text: string;
      ts: number;
    }
  | {
      type: "clear";
    };

const CHANNEL_NAME = "vedu-classroom";

let channel: BroadcastChannel | null = null;

function getChannel(): BroadcastChannel | null {
  if (typeof window === "undefined" || !("BroadcastChannel" in window)) {
    return null;
  }

  if (!channel) {
    channel = new BroadcastChannel(CHANNEL_NAME);
  }

  return channel;
}

export function sendMessage(message: ClassroomMessage): void {
  const activeChannel = getChannel();

  if (!activeChannel) {
    console.error("BroadcastChannel is not supported in this browser.");
    return;
  }

  activeChannel.postMessage(message);
}

export function subscribe(
  callback: (message: ClassroomMessage) => void
): () => void {
  const activeChannel = getChannel();

  if (!activeChannel) {
    return () => {};
  }

  const handler = (event: MessageEvent<ClassroomMessage>) => {
    const message = event.data;

    if (!message || typeof message !== "object") {
      return;
    }

    if (message.type === "clear") {
      callback(message);
      return;
    }

    if (
      message.type === "sentence" &&
      typeof message.text === "string" &&
      typeof message.ts === "number"
    ) {
      callback(message);
    }
  };

  activeChannel.addEventListener("message", handler);

  return () => {
    activeChannel?.removeEventListener("message", handler);
  };
}