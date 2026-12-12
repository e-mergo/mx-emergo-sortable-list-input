/**
 * Return whether the sortable objects are randomized on initial load
 *
 * An attribute or expression that is not set, or whose value is unavailable, means the objects are not randomized,
 * so the list is shown in the order of the data source instead of not at all.
 *
 * @since 1.3.0
 *
 * @param  {String}  type               Type of randomization: "static", "attribute" or "expression".
 * @param  {Object}  options            Randomization settings.
 * @param  {Boolean} options.isStatic   Static randomization.
 * @param  {Object}  options.attribute  Attribute value of the randomization, or undefined when not set.
 * @param  {Object}  options.expression Expression value of the randomization, or undefined when not set.
 * @return {Boolean|null} Whether to randomize, or null while the attribute or expression is loading
 */
export function getRandomizeObjects(type, { isStatic, attribute, expression }) {
    if ("static" === type) {
        return !!isStatic;
    }

    // Value of the attribute or expression, when set
    const value = { attribute, expression }[type];

    if (!value) {
        return false;
    }

    if ("loading" === value.status) {
        return null;
    }

    return "available" === value.status && !!value.value;
}
