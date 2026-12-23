
import { serves } from "./cells.mjs";
const hears = serves((word, given) => postMessage(word, given));
onmessage = ({ data }) => hears(data);

postMessage([[], null, undefined, 1]);
