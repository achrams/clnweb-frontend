export const INPUT_TYPE = {};

function bitToMegabyte(size) {
  const bytes = size / 8; // bit into byte

  const pembagi = Math.pow(1024, 2);
  return bytes / pembagi;
}

export const ACTION_TYPE = Object.freeze({
  ADD: "add",
  EDIT: "edit",
  DELETE: "delete",
  DETAIL:"detail"
});

/**
 * @typedef {typeof ACTION_TYPE[keyof typeof ACTION_TYPE]} ActionType
 */

export { bitToMegabyte };
