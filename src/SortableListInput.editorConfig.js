import { hidePropertiesIn } from "@mendix/pluggable-widgets-tools";
import { getConfigurationProblems } from "./util/configuration-problems";

// Define conditional properties for randomizeObjectsType
const keysToHideByRandomizeObjectsType = {
    static: ["randomizeObjectsAttribute", "randomizeObjectsExpression"],
    attribute: ["randomizeObjectsStatic", "randomizeObjectsExpression"],
    expression: ["randomizeObjectsStatic", "randomizeObjectsAttribute"]
};

/**
 * Control visibility of properties in Studio Pro
 *
 * @param {Object}     values
 * @param {Properties} defaultProperties
 * @param {String}     target
 * @returns {Properties} Widget properties
 */
export function getProperties(values, defaultProperties, target) {
    // Conditional properties
    hidePropertiesIn(defaultProperties, values, [...keysToHideByRandomizeObjectsType[values.randomizeObjectsType]]);

    // Display type
    hidePropertiesIn(
        defaultProperties,
        values,
        ["displayValue", "displayExpression", "displayContent"].filter(i => i !== values.displayType)
    );

    // Sort type
    hidePropertiesIn(
        defaultProperties,
        values,
        ["sortValue", "sortExpression"].filter(i => i !== values.sortType)
    );

    return defaultProperties;
}

/**
 * Shorten a text to a maximum length, ending in an ellipsis when it is cut
 *
 * @param  {String} text Text to shorten.
 * @param  {Number} max  Maximum length.
 * @return {String} Shortened text
 */
const shorten = (text, max = 40) => (text.length > max ? `${text.slice(0, max - 1)}\u2026` : text);

/**
 * Return the description of the randomization setting, or an empty string when objects are not randomized
 *
 * Expressions cannot be evaluated in Studio Pro, so an expression is only treated as not randomized when it is
 * literally false.
 *
 * @param  {Object} values Widget property values.
 * @return {String} Description
 */
function getRandomizeDescription(values) {
    switch (values.randomizeObjectsType) {
        case "static":
            return values.randomizeObjectsStatic ? "Randomized" : "";
        case "attribute":
            return `Randomized by ${
                values.randomizeObjectsAttribute ? `[${values.randomizeObjectsAttribute}]` : "[No attribute]"
            }`;
        case "expression": {
            const expression = (values.randomizeObjectsExpression || "").trim();

            if ("false" === expression.toLowerCase()) {
                return "";
            }

            return `Randomized by ${expression ? shorten(expression) : "[No expression]"}`;
        }
        default:
            return "";
    }
}

/**
 * Return the structure preview of the label of a sortable object
 *
 * @param  {Object} values Widget property values.
 * @return {Object} Preview definition
 */
function getLabelPreview(values) {
    switch (values.displayType) {
        case "displayContent":
            // DropZone has no layout properties, so it is wrapped in a container that fills the row
            return {
                type: "Container",
                children: [{ type: "DropZone", property: values.displayContent, placeholder: "Label content" }]
            };
        case "displayExpression": {
            const expression = (values.displayExpression || "").trim();

            return { type: "Text", content: expression ? shorten(expression) : "[No label expression]" };
        }
        default:
            return { type: "Text", content: values.displayValue ? `[${values.displayValue}]` : "[No label attribute]" };
    }
}

/**
 * Return the description of the key of a sortable object, which is stored in the sorted list
 *
 * @param  {Object} values Widget property values.
 * @return {String} Description
 */
function getKeyDescription(values) {
    if ("sortExpression" === values.sortType) {
        const expression = (values.sortExpression || "").trim();

        if (expression) {
            return `Key: ${shorten(expression, 24)}`;
        }
    } else if (values.sortValue) {
        return `Key: [${values.sortValue}]`;
    }

    // Without a key, the label is used, which content does not have
    return "displayContent" === values.displayType ? "No key" : "Key: label";
}

/**
 * Return the widget appearance definition
 *
 * Shows the value attribute with the separator and the randomization setting, and the sortable objects of the
 * data source with their drag handle, label and key.
 *
 * @since 1.3.0
 *
 * @param  {Object}  values     Widget property values.
 * @param  {Boolean} isDarkMode Whether Studio Pro uses the dark theme.
 * @param  {Array}   version    Studio Pro version.
 * @return {Object}  Preview definition
 */
export function getPreview(values, isDarkMode, version) {
    // Color for secondary text
    const mutedColor = isDarkMode ? "#A6A6A6" : "#6C717C";

    // Store initial order, unless its expression is literally false
    const storesInitialOrder = !["", "false"].includes((values.storeInitialOrder || "").trim().toLowerCase());

    // Separator, randomization and storing the initial order, shown after the value attribute
    const details = [
        `Separator ${(values.listSeparator || "").trim() || "'/'"}`,
        getRandomizeDescription(values),
        storesInitialOrder && "Initial order stored"
    ].filter(Boolean);

    // Sortable object, repeated for the data source
    const item = {
        type: "RowLayout",
        padding: 4,
        columnSize: "grow",
        children: [
            "itemWithoutHandle" !== values.handleType && {
                type: "Text",
                content: "::\u2002",
                fontColor: mutedColor,
                grow: 0
            },
            getLabelPreview(values),
            { type: "Text", content: `\u2002${getKeyDescription(values)}`, fontColor: mutedColor, grow: 0 }
        ].filter(Boolean)
    };

    return {
        type: "Container",
        borders: true,
        children: [
            {
                type: "RowLayout",
                padding: 4,
                columnSize: "grow",
                children: [
                    {
                        type: "Text",
                        content: values.valueAttribute ? `[${values.valueAttribute}]` : "[No value attribute]",
                        bold: true
                    },
                    { type: "Text", content: `\u2002${details.join(" \u00B7 ")}`, fontColor: mutedColor, grow: 0 }
                ]
            },
            { type: "Datasource", property: values.dataSource || null, child: item }
        ]
    };
}

/**
 * Return the custom widget caption
 *
 * @param {Object} values
 * @param {String} platform
 * @returns {String} Custom caption
 */
export function getCustomCaption(values, platform) {
    return "Sortable List";
}

/**
 * Return the configuration problems to show in Studio Pro
 *
 * @since 1.3.0
 *
 * @param  {Object} values Widget property values.
 * @return {Array}  Problems
 */
export function check(values) {
    return getConfigurationProblems(values);
}
