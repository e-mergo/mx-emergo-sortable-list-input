/**
 * Return the list items in a stored order
 *
 * Items whose key is in the stored order come first, in that order. The other items follow in their original order.
 * Stored keys without a matching item are skipped, so they do not shift the position of the items after them. When
 * several items share a key, each stored occurrence of the key takes the next of those items.
 *
 * @since 1.3.0
 *
 * @param  {Object[]} items Items, each with its key in `data.key`.
 * @param  {String[]} keys  Stored order, as item keys.
 * @return {Object[]} Items in the stored order. The original array is not changed.
 */
export function orderByKeys(items, keys) {
    const remaining = [...items];
    const ordered = [];

    keys.forEach(key => {
        const index = remaining.findIndex(item => item.data.key === key);

        // Skip keys of items that are no longer in the list
        if (-1 !== index) {
            ordered.push(...remaining.splice(index, 1));
        }
    });

    return [...ordered, ...remaining];
}
