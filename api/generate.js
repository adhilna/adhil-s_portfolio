// Legacy endpoint — v2 implementation lives in api/chat.js.
// Kept so any old client still calling POST /api/generate { prompt } keeps working
// during rollout. New clients must use /api/chat { messages }.
import handler from "./chat.js";

export default handler;
