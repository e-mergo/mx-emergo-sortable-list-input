import { createElement } from "react";

/**
 * Alert element
 *
 * Displays the input validation message.
 *
 * @since 1.0.0
 *
 * @param {String} options.id        Optional. Element id, for referring to the message. Since 1.3.0.
 * @param {String} options.alertType Type of alert. Accepts 'default', 'primary', 'success', 'info', 'warning', 'danger'.
 * @param {Array}  options.children  Child components. Expected input validation message.
 */
export function Alert({ id, alertType, children }) {
    // Default to danger type
    if (-1 === ["default", "primary", "success", "info", "warning", "danger"].indexOf(alertType)) {
        alertType = "danger";
    }

    return children ? (
        <div id={id} className={`alert alert-${alertType} mx-validation-message`} role="alert">
            {children}
        </div>
    ) : null;
}
