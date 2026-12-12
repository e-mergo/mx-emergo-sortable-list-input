import { createElement } from "react";

/**
 * Preview item element
 *
 * Static version of the sortable item for the Studio Pro design mode preview, with the same markup and class names.
 * It uses no hooks, because Studio Pro 9 renders previews with React 16, which has no `useId`, and there is no drag
 * and drop context in design mode.
 *
 * @since 1.3.0
 *
 * @param {String}  options.label      Label of the item.
 * @param {Object}  options.content    Optional. Content to show instead of the label.
 * @param {Boolean} options.disabled   Optional. Whether interaction is disabled.
 * @param {String}  options.handleType Type of interaction with or without drag handle.
 */
export const PreviewItem = ({ label, content, disabled, handleType }) => (
    <li className="sortable-list-input-item">
        {"itemWithoutHandle" !== handleType && (
            <button type="button" className="drag-handle" tabIndex={-1} aria-hidden disabled={disabled}>
                <span aria-hidden="true">::</span>
            </button>
        )}
        {content ? (
            <div className="sortable-list-input-item-content">{content}</div>
        ) : (
            <span className="sortable-list-input-item-content">{label}</span>
        )}
    </li>
);
