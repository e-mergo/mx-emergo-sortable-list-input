import { createElement } from "react";
import classNames from "classnames";
import { PreviewItem } from "./components/PreviewItem";
import styles from "./ui/SortableListInput.scss";

// Order of the sample items, as numbers of the items
const ORDER = [1, 2, 3, 4];

// Fixed order of the sample items when objects are randomized, so the preview does not change on every render
const RANDOMIZED_ORDER = [3, 1, 4, 2];

/**
 * Return whether the sortable objects may be randomized
 *
 * Attributes and expressions cannot be evaluated in Studio Pro, so they count as randomized, unless the expression
 * is literally false.
 *
 * @param  {String}  type       Type of sortable object randomization.
 * @param  {Boolean} isStatic   Static sortable object randomization.
 * @param  {String}  attribute  Attribute sortable object randomization, as its name.
 * @param  {String}  expression Expression sortable object randomization, as its source text.
 * @return {Boolean} Whether objects may be randomized
 */
const isRandomized = (type, isStatic, attribute, expression) => {
    switch (type) {
        case "static":
            return !!isStatic;
        case "attribute":
            return !!attribute;
        case "expression":
            return "false" !== (expression || "").trim().toLowerCase();
        default:
            return false;
    }
};

/**
 * Widget preview element
 *
 * Renders the widget in design mode with four sample items, as Studio Pro cannot load the data source. Preview props
 * hold the configured values instead of runtime values. When the label is set to content, the first item shows the
 * drop zone for the label widgets. When objects may be randomized, the items are shown in a fixed mixed order.
 *
 * Studio Pro 9 renders previews with React 16, so the preview must not use hooks that need React 18, like `useId`.
 * It therefore renders static preview items instead of the sortable items.
 *
 * @since 1.0.0
 *
 * @param {String}  options.class                      Mendix widget class name.
 * @param {Object}  options.styleObject                Mendix widget element styles.
 * @param {Boolean} options.readOnly                   Whether the widget is read-only, from the Editability setting.
 * @param {String}  options.handleType                 Type of interaction with or without drag handle.
 * @param {String}  options.displayType                Type of the item labels.
 * @param {Object}  options.displayContent             Label content, with a `renderer` for the drop zone.
 * @param {String}  options.randomizeObjectsType       Type of sortable object randomization.
 * @param {Boolean} options.randomizeObjectsStatic     Static sortable object randomization.
 * @param {String}  options.randomizeObjectsAttribute  Attribute sortable object randomization, as its name.
 * @param {String}  options.randomizeObjectsExpression Expression sortable object randomization, as its source text.
 */
export function preview({
    class: widgetClassName,
    styleObject,
    readOnly,
    handleType,
    displayType,
    displayContent,
    randomizeObjectsType,
    randomizeObjectsStatic,
    randomizeObjectsAttribute,
    randomizeObjectsExpression
}) {
    const order = isRandomized(
        randomizeObjectsType,
        randomizeObjectsStatic,
        randomizeObjectsAttribute,
        randomizeObjectsExpression
    )
        ? RANDOMIZED_ORDER
        : ORDER;

    // Drop zone for the label widgets, shown in the first item
    const ContentRenderer = "displayContent" === displayType ? displayContent?.renderer : undefined;

    return (
        <ul
            className={classNames(widgetClassName, "form-control widget-sortable-list-input sortable-list-input", {
                "item-interaction": "onlyHandle" !== handleType,
                "handle-interaction": "onlyHandle" === handleType
            })}
            style={styleObject}
            disabled={readOnly}
        >
            {order.map((number, index) => (
                <PreviewItem
                    key={number}
                    label={`Sortable ${number}`}
                    content={
                        ContentRenderer && 0 === index ? (
                            <ContentRenderer caption="Label content">
                                <div />
                            </ContentRenderer>
                        ) : undefined
                    }
                    disabled={readOnly}
                    handleType={handleType}
                />
            ))}
        </ul>
    );
}

/**
 * Return the widget preview styles
 *
 * @since 1.0.0
 *
 * @return {String} CSS styles
 */
export function getPreviewCss() {
    return styles;
}
