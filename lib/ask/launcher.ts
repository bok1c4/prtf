export const OPEN_ASK_BUBBLE = "ask-boris:open";

// A mounted launcher cancels the event to take over from the full-page link.
export function openAskBubble(): boolean {
  return !window.dispatchEvent(new Event(OPEN_ASK_BUBBLE, { cancelable: true }));
}
