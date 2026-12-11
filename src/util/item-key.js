/**
 * Return the key of an attribute value, for storing in the sorted list
 *
 * Uses the raw value instead of the display value, so the key does not depend on the user's language or locale:
 * an Enum gives its key instead of its caption, and a number gives plain digits without group separators.
 *
 * @since 1.2.1
 *
 * @param  {String|Big|undefined} value Attribute value. Numeric attributes (AutoNumber, Decimal, Integer, Long) arrive as Big.
 * @return {String}                     Item key, or an empty string when there is no value.
 */
export function getItemKey(value) {
    // Bail when there is no value
    if (undefined === value || null === value) {
        return "";
    }

    // Write numbers in plain notation, never in exponential notation
    if ("function" === typeof value.toFixed) {
        return value.toFixed();
    }

    return String(value);
}
