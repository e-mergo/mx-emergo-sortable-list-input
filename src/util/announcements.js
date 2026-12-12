// Placeholders in the screen reader announcements, like %label%
const PLACEHOLDER = /%(label|position|total)%/g;

/**
 * Return a screen reader announcement with its placeholders filled in
 *
 * Every %label%, %position% and %total% in the text is replaced, in one pass, so placeholders in the filled in
 * values are kept as they are.
 *
 * @since 1.3.0
 *
 * @param  {String} text             Announcement text, which may contain placeholders.
 * @param  {Object} values           Values to fill in.
 * @param  {String} values.label     Label of the item.
 * @param  {Number} values.position  Position of the item in the list, counted from 1.
 * @param  {Number} values.total     Number of items in the list.
 * @return {String|undefined} Announcement, or undefined when the text is empty, so nothing is announced
 */
export function formatAnnouncement(text, values) {
    if (!text) {
        return undefined;
    }

    // A replacement function inserts values literally, without replacement patterns like "$&"
    return text.replace(PLACEHOLDER, (placeholder, name) => String(values[name] ?? ""));
}
