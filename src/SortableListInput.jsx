import { createElement, useEffect, useRef, useState } from "react";
import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { restrictToParentElement, restrictToVerticalAxis } from "@dnd-kit/modifiers";
import classNames from "classnames";
import shuffle from "shuffle-array";
import { Alert } from "./components/Alert";
import { SortableItem } from "./components/SortableItem";
import { formatAnnouncement } from "./util/announcements";
import { getItemKey } from "./util/item-key";
import { orderByKeys } from "./util/list-order";
import { getRandomizeObjects } from "./util/randomize-objects";
import "./ui/SortableListInput.scss";

/**
 * SortableListInput element
 *
 * @since 1.0.0
 *
 * @param {String}  options.class                      Mendix widget class name.
 * @param {Object}  options.valueAttribute             Attribute handler for storing the input value.
 * @param {String}  options.listSeparator              Character for separting the stored values.
 * @param {String}  options.handleType                 Type of interaction with or without drag handle.
 * @param {Object}  options.dataSource                 Data source details for sortable objects.
 * @param {Object}  options.displayValue               Attribute handler for label attribute.
 * @param {Object}  options.displayExpression          Widget label expression attribute.
 * @param {Object}  options.displayContent             Content handler for label content.
 * @param {Object}  options.sortValue                  Attribute handler for key attribute.
 * @param {Object}  options.sortExpression             Widget key expression attribute.
 * @param {Object}  options.itemClassName              List item class expression attribute.
 * @param {String}  options.randomizeObjectsType       Type of sortable object randomization.
 * @param {Boolean} options.randomizeObjectsStatic     Static sortable object randomization.
 * @param {Object}  options.randomizeObjectsAttribute  Attribute sortable object randomization.
 * @param {Object}  options.randomizeObjectsExpression Expression sortable object randomization.
 * @param {Object}  options.storeInitialOrder          Expression for whether to store the initial order. Since 1.3.0.
 * @param {Object}  options.onChange                   OnChange action definition.
 * @param {Object}  options.onLoad                     Action that runs once when the list is first shown. Since 1.3.0.
 * @param {Object}  options.screenReaderInstructions  Screen reader instructions for sorting with the keyboard.
 * @param {Object}  options.announceDragStart          Screen reader announcement when an item is picked up.
 * @param {Object}  options.announceDragOver           Screen reader announcement when an item is moved.
 * @param {Object}  options.announceDragEnd            Screen reader announcement when an item is dropped.
 * @param {Object}  options.announceDragCancel         Screen reader announcement when moving is cancelled.
 * @param {String}  options.id                         Mendix widget element id, which the widget's label refers to.
 * @param {Number}  options.tabIndex                   Mendix widget element tabindex.
 */
export function SortableListInput({
    class: widgetClassName,
    valueAttribute,
    listSeparator,
    handleType,
    dataSource,
    displayValue,
    displayExpression,
    displayContent,
    sortValue,
    sortExpression,
    itemClassName,
    randomizeObjectsType,
    randomizeObjectsStatic,
    randomizeObjectsAttribute,
    randomizeObjectsExpression,
    storeInitialOrder,
    onChange,
    onLoad,
    screenReaderInstructions,
    announceDragStart,
    announceDragOver,
    announceDragEnd,
    announceDragCancel,
    id,
    tabIndex
}) {
    // Define state for the sorted list
    const [list, setList] = useState([]);

    // Ids of the widget's label and validation message. Mendix gives the label of the Label setting the widget's id
    // followed by "-label".
    const labelId = `${id}-label`;
    const validationId = `${id}-error`;

    // Define state for whether the widget's label is shown, only known after rendering
    const [hasLabel, setHasLabel] = useState(false);

    // Look up the label, which Mendix renders outside of the widget
    useEffect(() => {
        setHasLabel(!!document.getElementById(labelId));
    }, [labelId]);

    // Define state for whether to randomize objects
    const [randomizeObjects, setRandomizeObjects] = useState(null);

    // Keys in the random order of the initial load, kept so the order does not change when the data source reloads
    const randomOrder = useRef(null);

    // Whether the list was shown for the first time, after which the initial order is stored and On load runs
    const hasLoaded = useRef(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const hasRunOnLoad = useRef(false);

    // Define the list separator
    const separator = listSeparator?.value || "/";

    // Define the disabled attribute
    const disabled = valueAttribute.readOnly;

    // Define whether the data source is available
    const isDataSourceAvailable =
        !(!dataSource || "available" !== dataSource.status || !dataSource.items) &&
        null !== randomizeObjects &&
        "available" === valueAttribute.status &&
        // Wait for the expression, so the initial order is stored when it is on
        "loading" !== storeInitialOrder?.status;

    /**
     * Return the index of the item with the provided id
     *
     * @param  {String} itemId Item identifier
     * @return {Number}        Item index
     */
    const getIndex = itemId => list.findIndex(i => i.id === itemId);

    /**
     * Return the label of the item with the provided id, for screen reader announcements
     *
     * Items with content have no label, so their visible text is used, or else their key.
     *
     * @param  {String} itemId Item identifier
     * @return {String}        Item label
     */
    const getLabel = itemId => {
        const item = list.find(i => i.id === itemId);
        const content = document.querySelector(
            `[data-sortable-id="${window.CSS.escape(String(itemId))}"] .sortable-list-input-item-content`
        );

        return item?.data.label || content?.textContent.trim() || item?.data.key || "";
    };

    /**
     * Return a screen reader announcement about an item
     *
     * @param  {Object} text     Announcement text template.
     * @param  {String} itemId   Identifier of the moved item.
     * @param  {String} targetId Optional. Identifier of the item whose position the moved item takes.
     * @return {String|undefined} Announcement, or undefined to announce nothing
     */
    const announce = (text, itemId, targetId = itemId) =>
        formatAnnouncement(text?.value, {
            label: getLabel(itemId),
            position: getIndex(targetId) + 1,
            total: list.length
        });

    // Define the screen reader texts, replacing the English defaults, which name items by their object id
    const accessibility = {
        screenReaderInstructions: { draggable: screenReaderInstructions?.value || "" },
        announcements: {
            onDragStart: ({ active }) => announce(announceDragStart, active.id),
            onDragOver: ({ active, over }) => (over ? announce(announceDragOver, active.id, over.id) : undefined),
            onDragEnd: ({ active, over }) =>
                over ? announce(announceDragEnd, active.id, over.id) : announce(announceDragCancel, active.id),
            onDragCancel: ({ active }) => announce(announceDragCancel, active.id)
        }
    };

    // Define input sensors for pointer (mouse + touch) and keyboard
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates
        })
    );

    // Handle list change
    const onDragEnd = event => {
        const { active, over } = event;
        let newList, sortedList;

        // When dropped outside of a valid target
        if (!over) {
            return;
        }

        // When the list changed
        if (active.id !== over.id) {
            // Define new list
            newList = arrayMove(list, getIndex(active.id), getIndex(over.id));

            // Update list state
            setList(newList);

            // Create sorted list
            sortedList = newList.map(i => i.data.key).join(separator);

            // Update data attribute
            valueAttribute.setValue(sortedList);

            // Trigger onChange event
            if (onChange && onChange.canExecute && !onChange.isExecuting) {
                onChange.execute();
            }
        }
    };

    // Define randomizeObjects once, as soon as it is known
    if (null === randomizeObjects) {
        const isRandomized = getRandomizeObjects(randomizeObjectsType, {
            isStatic: randomizeObjectsStatic,
            attribute: randomizeObjectsAttribute,
            expression: randomizeObjectsExpression
        });

        if (null !== isRandomized) {
            setRandomizeObjects(isRandomized);
        }
    }

    // Setup list on
    useEffect(() => {
        // Bail when the datasource is not available
        if (!isDataSourceAvailable) return;

        // Create list items
        let aList = dataSource.items.map(i => {
            // Get label and key from attributes
            const label = displayValue?.get(i).displayValue || displayExpression?.get(i).value || "";
            const key = getItemKey(sortValue?.get(i).value) || sortExpression?.get(i).value || label;

            return {
                // Identify items by their object, as keys can be empty or shared by several objects
                id: i.id,
                data: {
                    label: label,
                    key: key,
                    className: itemClassName?.get(i)?.value,
                    content: displayContent?.get(i)
                }
            };
        });

        // Adhere to registered sorting. Items that are not in it follow in their data source order.
        if (valueAttribute.value) {
            aList = orderByKeys(aList, valueAttribute.value.split(separator));

            // Or maybe set initial randomization
        } else if (randomizeObjects) {
            // Shuffle once, on the first load with items. Items added later follow in their data source order.
            if (!randomOrder.current && aList.length) {
                randomOrder.current = shuffle(
                    aList.map(i => i.data.key),
                    { copy: true }
                );
            }

            aList = orderByKeys(aList, randomOrder.current || []);
        }

        // On the first load, store the shown order when asked to and nothing is stored yet
        if (!hasLoaded.current) {
            hasLoaded.current = true;

            if (storeInitialOrder?.value && !valueAttribute.value && !valueAttribute.readOnly && aList.length) {
                valueAttribute.setValue(aList.map(i => i.data.key).join(separator));
            }

            // Run On load after the initial order is stored
            setIsLoaded(true);
        }

        // Update the list
        setList(aList);
    }, [
        isDataSourceAvailable,
        storeInitialOrder,
        dataSource.items,
        itemClassName,
        valueAttribute,
        valueAttribute.value,
        randomizeObjects,
        displayValue,
        displayExpression,
        displayContent,
        sortValue,
        sortExpression,
        separator
    ]);

    // Run On load once after the first load, as soon as the action can run
    useEffect(() => {
        if (isLoaded && !hasRunOnLoad.current && onLoad?.canExecute && !onLoad.isExecuting) {
            hasRunOnLoad.current = true;
            onLoad.execute();
        }
    }, [isLoaded, onLoad]);

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={onDragEnd}
            modifiers={[restrictToVerticalAxis, restrictToParentElement]}
            accessibility={accessibility}
        >
            <ul
                className={classNames(widgetClassName, "form-control widget-sortable-list-input sortable-list-input", {
                    "item-interaction": "onlyHandle" !== handleType,
                    "handle-interaction": "onlyHandle" === handleType
                })}
                id={id}
                // Named after the widget's label, described by the validation message
                aria-labelledby={hasLabel ? labelId : undefined}
                aria-describedby={valueAttribute.validation ? validationId : undefined}
                aria-invalid={valueAttribute.validation ? true : undefined}
                aria-disabled={disabled || undefined}
                // Not valid on a list, but kept for the disabled styles of the widget and of existing themes
                disabled={disabled}
                tabIndex={disabled ? -1 : tabIndex}
            >
                <SortableContext items={list} strategy={verticalListSortingStrategy}>
                    {list.map((props, index) => (
                        <SortableItem key={props.id} disabled={disabled} handleType={handleType} {...props} />
                    ))}
                </SortableContext>
            </ul>
            <Alert id={validationId}>{valueAttribute.validation}</Alert>
        </DndContext>
    );
}
