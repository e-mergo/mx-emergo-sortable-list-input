# Sortable List Input

Mendix custom widget for using an input field that enables sorting values

**Sortable List Input** is a Mendix widget created by [E-mergo](https://www.e-mergo.nl). Use this widget to include a field as a sortable list input in your form in Mendix. The field will provide a list of labels that can be vertically sorted by the user. The result of the sorted list will be stored in the selected attribute, like any other input widget. The widget uses the [Dnd Kit library](https://dndkit.com/) for creating the interactive sortable list, which supports keyboard interaction. The widget supports RTL layouts.

This widget is [hosted on GitHub](https://github.com/e-mergo/mx-emergo-sortable-list-input). You can report bugs and discuss features on the [issues page](https://github.com/e-mergo/mx-emergo-sortable-list-input/issues).

## Disclaimer

This widget is created free of charge for Mendix developers, personal or professional. E-mergo developers aim to maintain the functionality of this widget with each new release of Mendix. However, this product does not ship with any warranty of support. If you require any updates to the widget or would like to request additional features, please inquire for E-mergo's commercial plans for supporting your widget needs at support@e-mergo.nl.

## Features

Below is a detailed description of the available features of this widget.

### Value attribute

Set the attribute which will hold the result of the sorted list. The result will be stored in a string attribute, concatenating the corresponding values, using the separator parameter as glue. As an example, an alphabetically sorted list of A through D will be stored in the attribute as 'A/B/C/D'.

### Separator

Set the character(s) used for separating the sorted list values.

### Store initial order

The value attribute stays empty until the user sorts the list. Turn on _Store initial order_ to store the order that is shown as soon as the list is first shown, so the order is stored also when the user accepts it without sorting. A microflow can then tell an accepted order from a list that was never shown, and a random order is kept when the page is opened again, once the object is saved.

The order is only stored when the value attribute is empty and editable, so a stored order is never overwritten. Storing changes the object without user input: when the page is closed without saving, the user may be warned about unsaved changes. Objects that are added to the data source later are shown at the end, and are stored once the user sorts the list.

### Sorting handle

Select how the sorting interaction is provided to the user: item without handle, both item and handle, or handle only.

### Label, Editability, Visibility

Set the label, editability, and visibility of the input like any other input widget.

### Events: On change, On load

Set the action to trigger when the input value is changed by the user. It does not run when _Store initial order_ stores the order.

Set the _On load_ action to trigger once when the list is first shown. When _Store initial order_ stores the order, the action runs after the value attribute holds that order.

### Sortable objects

Set the items for the sortable list. Choose from any data source type that returns an entity. Set the display label of the sortable items through either an entity's attribute, an expression or custom widget content. Set the key or value used for setting up the result of the sorted list through either an entity's attribute or an expression. Use this for differentiating between the sorted label versus the corresponding value (numeric or otherwise) that will be stored.

A key attribute is stored as its raw value, so the result is the same for every user's language and locale: an enumeration attribute stores the enumeration key (not its caption), and a numeric attribute stores plain digits with a `.` as decimal point and without group separators, like `1234.5`.

Give every sortable object a unique key. Objects that share a key, or have no key, can still be sorted, but the stored result cannot tell them apart: when the list is loaded again, objects with the same key may swap places. When the label is set through custom widget content, always set a key, because content has no label to use as the key.

### Randomize objects

Set whether the initial load of the sortable list items should be randomized.

### List item class

Set the expression for the list item class name.

### Screen readers

The list can be sorted with the keyboard: press space or enter to pick up an item, move it with the up and down arrow keys, and press space or enter again to drop it, or escape to cancel. Screen readers read instructions for this when an item gets focus, and announce when an item is picked up, moved, dropped or put back.

The texts can be changed and translated in the "Screen readers" captions: 1) Instructions, 2) Picked up, 3) Moved, 4) Dropped and 5) Cancelled. In the announcements, use `%label%` for the item's label, `%position%` for its position and `%total%` for the number of items. Items whose label is set through content are announced by their visible text. Leave an announcement empty to announce nothing.

## Usage

Follow these steps to add the widget to your Mendix project:

1. Download the Widget from the Mendix Marketplace in Studio Pro.
2. Insert the Widget in a page.
3. Configure the Widget. The Value attribute and Sortable objects are required.
4. Run the app and interact with the sortable list.
5. Perhaps setup microflow handling of the value attribute to parse the sorted values.

## Styling

The widget is styled to blend in with the default styling of other input widgets in Mendix' Atlas UI. The widget can be styled through CSS in your project's theme styles.

-   **widget-sortable-list-input** defines the widget's list element. The element also has the `form-control` class of Atlas UI, and the `disabled` attribute when the widget is not editable.
-   **item-interaction** is added to the list element when the items can be dragged, with or without a handle.
-   **handle-interaction** is added to the list element when only the handle can be dragged.
-   **sortable-list-input-item** defines each sortable list item. The _List item class_ of the item is added to it.
-   **is-sorting** is added to every list item while an item is being dragged.
-   **is-dragging** is added to the list item that is being dragged.
-   **sortable-list-input-item-content** defines the label or content of a list item.
-   **drag-handle** defines the drag handle of a list item.

These CSS custom properties control the colors and spacing of the list:

```
// Color of the lines between the list items, and of the list background when it is not editable. Default: #e7e7e9
--widget-sortable-list-input-divider-color

// Width of the lines between the list items. Default: 1px
--widget-sortable-list-input-divider-width

// Background of the list items. Default: #fff
--widget-sortable-list-input-item-background

// Background of the list items when the widget is not editable. Default: #f8f8f8
--widget-sortable-list-input-item-background-disabled

// Padding of the list items. Default: 8px
--widget-sortable-list-input-item-padding

// Space between the drag handle and the label of a list item. Default: 8px
--widget-sortable-list-input-item-gap

// Background of the drag handle when the list item is hovered. Default: #f9f9f9
--widget-sortable-list-input-handle-background-hover
```

Set them on the widget to change one widget, or on `:root` to change all widgets in your app. For example, for a dark list:

```css
.widget-sortable-list-input.my-dark-list {
    --widget-sortable-list-input-divider-color: #4d4d4d;
    --widget-sortable-list-input-item-background: #3b3b3b;
}
```

## FAQ

### Can I get support for this widget?

E-mergo provides paid support through standard support contracts. For other scenarios, you can post your bugs or questions in the widget's GitHub repository.

### Can you add feature X?

Requests for additional features can be posted in the widget's GitHub repository. Depending on your own code samples and the availability of E-mergo developers your request may be considered and included.

## Changelog

#### 1.3.0 - Unreleased

-   Added CSS custom properties for the colors and spacing of the list, see Styling.
-   Added the **widget-sortable-list-input** class name to the list element. The previous **sortable-list-input** class name is still set.
-   Added the _Store initial order_ setting, which stores the order that is shown when the list is first shown and nothing is stored yet.
-   Added the _On load_ event, which runs once when the list is first shown.
-   Added translatable screen reader instructions and announcements for sorting, in the "Screen readers" captions. Announcements name the item by its label and its position in the list, instead of an internal identifier, and are available in English and Dutch.
-   Changed the _Key attribute_ to be required when the label is set through content. Studio Pro shows an error for a widget with a content label and no key attribute, so set a key attribute in these widgets when upgrading.
-   Fixed the _Key attribute_ to store the raw value instead of the formatted display value. Enumeration attributes now store the enumeration key instead of the caption in the user's language, and numeric attributes store plain digits without locale formatting. Sorted lists stored earlier with enumeration captions or formatted numbers are not restored in their saved order, and microflows that parse them need updating.
-   Fixed an error when a dragged item is dropped outside of the list.
-   Fixed an error when _Randomize objects_ is set to Attribute or Expression without setting the attribute or expression, and an empty list when the attribute's value is unavailable. The objects are then not randomized.
-   Fixed randomized objects being shuffled again each time the data source reloads, for example after a commit on the page, until the user sorted the list. The random order is now kept, and objects added later are shown at the end.
-   Fixed sorting objects that share a key or have no key, like objects with custom widget content without a key. Dragging such objects moved the wrong object or failed.
-   Fixed restoring the saved order when it contains a key that is no longer in the data source, which put the items after it in the wrong position. Items that are not in the saved order are shown after the saved items, in data source order.
-   Fixed the drag handle for screen readers: it is named after the item's label when only the handle is used for sorting, and hidden otherwise.
-   Fixed screen readers not announcing the widget's label, validation message and read-only state for the list. The list is now named after the label of the _Label_ setting and described by the validation message. The list no longer has a `name` attribute.

#### 1.2.0 - 20260114

-   Added the _List item class_ attribute for the list item class name.
-   Changed the _List separator_ attribute to an expression. This change requires updating the definition in each widget.

#### 1.1.0 - 20250623

-   Added options to set the sortable list item's labels through an expression or using widget content. Props @StevenKeersmaekers93.
-   Added option to set the sortable list item's key or value through an expression.
-   Changed the widget rendering to synchronize with external changes in the data source objects or the sorted list.

#### 1.0.1 - 20231123

-   Fixed styling for RTL layouts.
-   Fixed documentation.

#### 1.0.0 - 20231027 - Mendix 9.24.3

Initial release.
