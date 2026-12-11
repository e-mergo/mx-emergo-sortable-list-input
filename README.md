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

### Sorting handle

Select how the sorting interaction is provided to the user: item without handle, both item and handle, or handle only.

### Label, Editability, Visibility

Set the label, editability, and visibility of the input like any other input widget.

### Events: On change

Set the action to trigger when the input value is changed.

### Sortable objects

Set the items for the sortable list. Choose from any data source type that returns an entity. Set the display label of the sortable items through either an entity's attribute, an expression or custom widget content. Set the key or value used for setting up the result of the sorted list through either an entity's attribute or an expression. Use this for differentiating between the sorted label versus the corresponding value (numeric or otherwise) that will be stored.

A key attribute is stored as its raw value, so the result is the same for every user's language and locale: an enumeration attribute stores the enumeration key (not its caption), and a numeric attribute stores plain digits with a `.` as decimal point and without group separators, like `1234.5`.

### Randomize objects

Set whether the initial load of the sortable list items should be randomized.

### List item class

Set the expression for the list item class name.

## Usage

Follow these steps to add the widget to your Mendix project:

1. Download the Widget from the Mendix Marketplace in Studio Pro.
2. Insert the Widget in a page.
3. Configure the Widget. The Value attribute and Sortable objects are required.
4. Run the app and interact with the sortable list.
5. Perhaps setup microflow handling of the value attribute to parse the sorted values.

## Styling

The widget is styled to blend in with the default styling of other input widgets in Mendix' Atlas UI. The widget can be styled through CSS in your project's theme styles.

-   'sortable-list-input' is the class name of the widget parent element.
-   'sortable-list-input-item' is the class name of each sortable list item.
-   'sortable-list-input-item-content' is the class name of the label of the sortable list item.
-   'drag-handle' is the class name of the drag handle in the sortable list item.

## FAQ

### Can I get support for this widget?

E-mergo provides paid support through standard support contracts. For other scenarios, you can post your bugs or questions in the widget's GitHub repository.

### Can you add feature X?

Requests for additional features can be posted in the widget's GitHub repository. Depending on your own code samples and the availability of E-mergo developers your request may be considered and included.

## Changelog

#### 1.3.0 - Unreleased

-   Fixed the _Key attribute_ to store the raw value instead of the formatted display value. Enumeration attributes now store the enumeration key instead of the caption in the user's language, and numeric attributes store plain digits without locale formatting. Sorted lists stored earlier with enumeration captions or formatted numbers are not restored in their saved order, and microflows that parse them need updating.
-   Fixed an error when a dragged item is dropped outside of the list.
-   Fixed the drag handle for screen readers: it is named after the item's label when only the handle is used for sorting, and hidden otherwise.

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
