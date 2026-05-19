import { getEmployees, getOrders } from "./database.js"

const employees = getEmployees()
const orders = getOrders()

export const Employees = () => {
    let html = "<ul>"

    for (const employee of employees) {
        html += `
            <li 
                data-type="employee"
                data-id="${employee.id}"
                data-name="${employee.name}"
            >
                ${employee.name}
            </li>
        `
    }

    html += "</ul>"

    return html
}

document.addEventListener(
    "click",
    (clickEvent) => {
        const itemClicked = clickEvent.target

        if (itemClicked.dataset.type === "employee") {

            const employeeId = parseInt(itemClicked.dataset.id)

            let employeeOrders = 0

            for (const order of orders) {
                if (order.employeeId === employeeId) {
                    employeeOrders++
                }
            }

            window.alert(
                `${itemClicked.dataset.name} has sold ${employeeOrders} products`
            )
        }
    }
)