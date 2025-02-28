export const IPC_CHANNELS = {

  // storage
  GET_SETTINGS: "get-settings",
  SAVE_SETTINGS: "save-settings",
  // flows and prompttemplates
  GET_FLOWS: 'get-flows',
  UPDATE_FLOWS: 'update-flows',
  // memos (memorized texts)
  GET_MEMOS: 'get-memos',
  UPDATE_MEMOS: 'update-memos',
  // global listeners
  GET_CLIPBOARD: "get-clipboard",
  PROCESS_SELECTED_TEXT: "process-selected-text",
  PROCESS_SELECTED_TEXT_STREAM: "process-selected-text-stream",
  CLOSE_OVERLAY: "close-overlay",
  FOCUS_OVERLAY: "focus-overlay",
  RESIZE_OVERLAY: 'resize-overlay',
  
  // Text streaming
  STREAM_TEXT_TO_INPUT: "stream-text-to-input",
  STREAM_CHUNK: "stream-chunk", // Used to send incremental chunks from LLM to renderer

  // Loading window
  LOADING_COMPLETE: "loading-complete"
};
