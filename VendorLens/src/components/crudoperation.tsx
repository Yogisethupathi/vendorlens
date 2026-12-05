import { useState, useEffect, type ChangeEvent, type FormEvent } from "react"
import type PremiumVendor from "../Type/Vendor"

// 1. Props Interface: Defines the callback function received from parent (Dashboard)
interface Props {
    onAddVendor: (vendor: PremiumVendor) => Promise<void>
    editingVendor: PremiumVendor | null
    onUpdateVendor: (id: string, updateData: Partial<PremiumVendor>) => Promise<void>
    onCancel:()=>void;
}

export default function CrudOperation({ onAddVendor, editingVendor, onUpdateVendor ,onCancel }: Props) {
    // 2. Form State: Stores current values for all input & select fields
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        email: "",
        catogery: "",
        services: "",
        creditlimit: "",
        totalInvoices: "",
        priority: "medium" as "top" | "high" | "medium",
        payment: "pending" as "pending" | "paid" | "overdue",
        status: "active" as "active" | "inactive"
    })

    useEffect(() => {
        if (editingVendor) {
            setFormData({
                name: editingVendor.name,
                company: editingVendor.company,
                email: editingVendor.email,
                catogery: editingVendor.catogery,
                services: editingVendor.services,
                creditlimit: String(editingVendor.creditlimit),
                totalInvoices: String(editingVendor.totalInvoices),
                priority: editingVendor.priority,
                payment: editingVendor.payment,
                status: editingVendor.status
            })
        }
    }, [editingVendor])
    

    // 3.input's "name" attribute
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // 4."+ Add Vendor"
    const handleSubmit = async(e: FormEvent): Promise<void> => {
        e.preventDefault()

        // Validation
        if (!formData.name.trim() || !formData.company.trim()) {
            return
        }

       //the data is created for newvwndor
        const newVendor: PremiumVendor = {
            id: Date.now(),
            name: formData.name,
            company: formData.company,
            email: formData.email || "vendor@example.com",
            catogery: formData.catogery || "General",
            services: formData.services || "Standard Services",
            creditlimit: formData.creditlimit ? Math.max(0, Math.abs(Number(formData.creditlimit))) : 50000,
            totalInvoices: formData.totalInvoices ? Math.max(0, Math.abs(Number(formData.totalInvoices))) : 0,
            priority: formData.priority,
            payment: formData.payment,
            status: formData.status
        }

        // Send to parent Dashboard's state (Update if editing, otherwise Create)
        if (editingVendor?._id) {
            await onUpdateVendor(editingVendor._id, newVendor)
        } else {
            await onAddVendor(newVendor)
        }

        // Reset all form inputs 
        setFormData({
            name: "",
            company: "",
            email: "",
            catogery: "",
            services: "",
            creditlimit: "",
            totalInvoices: "",
            priority: "medium",
            payment: "pending",
            status: "active"
        })
    } 
    //cancelfuntion 
    const handleCancel =():void=>{
        setFormData({
            name: "",
            company: "",
            email: "",
            catogery: "",
            services: "",
            creditlimit: "",
            totalInvoices: "",
            priority: "medium",
            payment: "pending",
            status: "active"
        })

        onCancel();
    }

    return (
        <div className="crud-form-container">
            <h3 className="crud-form-title">{editingVendor ? "Edit Vendor" : "Add New Vendor"}</h3>
            <form onSubmit={handleSubmit} className="crud-form">
                {/* Text Inputs */}
                <input
                    type="text"
                    name="name"
                    placeholder="Vendor Name *"
                    value={formData.name}
                    onChange={handleChange}
                    className="crud-input"
                    required
                />
                <input
                    type="text"
                    name="company"
                    placeholder="Company Name *"
                    value={formData.company}
                    onChange={handleChange}
                    className="crud-input"
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="crud-input"
                />
                <input
                    type="text"
                    name="catogery"
                    placeholder="Category"
                    value={formData.catogery}
                    onChange={handleChange}
                    className="crud-input"
                />
                <input
                    type="text"
                    name="services"
                    placeholder="Services (e.g. Cloud, IT)"
                    value={formData.services}
                    onChange={handleChange}
                    className="crud-input"
                />

                {/* Number Inputs */}
                <input  //credit number : stays postive using js function 
                    type="number"
                    name="creditlimit"
                    placeholder="Credit Limit ($)"
                    min="0"
                    value={formData.creditlimit}
                    onChange={handleChange}
                    className="crud-input"
                />
                <input
                    type="number"
                    name="totalInvoices"
                    placeholder="Total Invoices"
                    min="0"
                    value={formData.totalInvoices}
                    onChange={handleChange}
                    className="crud-input"
                />

                {/* Select Dropdowns */}
                <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="crud-select"
                >
                    <option value="medium">Priority: Medium</option>
                    <option value="high">Priority: High</option>
                    <option value="top">Priority: Top</option>
                </select>

                <select
                    name="payment"
                    value={formData.payment}
                    onChange={handleChange}
                    className="crud-select"
                >
                    <option value="pending">Payment: Pending</option>
                    <option value="paid">Payment: Paid</option>
                    <option value="overdue">Payment: Overdue</option>
                </select>

                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="crud-select"
                >
                    <option value="active">Status: Active</option>
                    <option value="inactive">Status: Inactive</option>
                </select>

                <button type="submit" className="crud-btn">
                    {editingVendor ? "Update Vendor" : "+ Add Vendor"}
                </button>
                {editingVendor && (
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="crud-cancel-btn"
                    >
                        Cancel
                    </button>
                )}
            </form>
        </div>
    )
}

export { CrudOperation }
