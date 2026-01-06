/**
 * @typedef {CallableFunction} ButtonEvent
 * @param {HTMLButtonElement}
 */

/**
 *
 * @param {object} param0
 * @param {string} param0.text
 * @param {ButtonEvent} param0.handleClick
 * @returns
 */
export default function BaseButton({ text, handleClick }) {
  return (
    <button
      type="button"
      onClick={handleClick}
      className="bg-blue-400 text-white font-semibold text-md py-1.5 px-2.5 hover:cursor-pointer hover:scale-105 rounded-md"
    >
      {text}
    </button>
  );
}
