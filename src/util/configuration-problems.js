/**
 * Return the configuration problems to show in Studio Pro
 *
 * Required properties are already checked by Studio Pro. This reports optional properties that the configuration
 * still needs:
 *
 * - The key attribute, when the label is custom widget content. Content has no text to use as the key, so without a
 *   key every object has an empty key and the sorted list cannot be stored.
 * - The attribute or expression for randomizing objects, when that type of randomization is selected. Without it,
 *   the objects are not randomized.
 *
 * @since 1.3.0
 *
 * @param  {Object} values Widget property values, as Studio Pro passes them to the editor config.
 * @return {Object[]} Problems, each with `property`, `severity` and `message`
 */
export function getConfigurationProblems(values) {
    const problems = [];

    // The key expression is required by Studio Pro, the key attribute is not
    if ("displayContent" === values.displayType && "sortValue" === values.sortType && !values.sortValue) {
        problems.push({
            property: "sortValue",
            severity: "error",
            message:
                "Set a key attribute. When the label is set through content, the objects have no label to use as their key, so the sorted list cannot be stored."
        });
    }

    if ("attribute" === values.randomizeObjectsType && !values.randomizeObjectsAttribute) {
        problems.push({
            property: "randomizeObjectsAttribute",
            severity: "warning",
            message:
                "Select the attribute that decides whether to randomize the objects. Without it, the objects are not randomized."
        });
    }

    if ("expression" === values.randomizeObjectsType && !(values.randomizeObjectsExpression || "").trim()) {
        problems.push({
            property: "randomizeObjectsExpression",
            severity: "warning",
            message:
                "Set the expression that decides whether to randomize the objects. Without it, the objects are not randomized."
        });
    }

    return problems;
}
