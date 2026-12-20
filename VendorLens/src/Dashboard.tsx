import { useState, useEffect, type ChangeEvent } from "react"
import { Vendorcard } from "./components/Vendorcard"
import searchvendor, { getActiveVendors } from "./utils/Vendorhelp"
import type { VendorStatus } from "./Type/Vendor"
import type PremiumVendor from "./Type/Vendor"
import CrudOperation from "./components/crudoperation"


export default function Dashboard() {
    // CRUD state: storing vendors in state so we can Create, Update, and Delete
    const [vendorList, setVendorList] = useState<PremiumVendor[]>([])
    const [search, setsearch] = useState<string>("")
    const [filter, setFilter] = useState<VendorStatus>("all")
    const [editvendor, setediVendor] = useState<PremiumVendor | null>(
        null
    )
    const [currentUser, setCurrentUser] = useState<{ name: string } | null>(null)



//read get
useEffect(() => {
    console.log("use effect called")
    const fetchCurrentUser = async () => {
        try {
            const token = localStorage.getItem("token")
            const response = await fetch("http://localhost:3000/api/auth/me", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            if (response.ok) {
                const result = await response.json()
                setCurrentUser(result.data)
            }
        } catch (error) {
            console.log(error)
        }
    }
    fetchCurrentUser()
    const fetchVendor = async () => {
        try {
            const token = localStorage.getItem("token")
            const response = await fetch("http://localhost:3000/api/vendors", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            if (!response.ok) {
                throw new Error(
                    "failed to fetch ya nu therila"
                )
            }
            const result = await response.json()
 
            setVendorList(result.data);
        }
        catch (error) {
            console.log(error)
        }


    }
    fetchVendor()
}, [])

//active vendors
const activeVendors = getActiveVendors(vendorList)

const handelChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setsearch(e.target.value)
}

// CRUD: Create (Add new vendor) --post 
const handleAddVendor = async (newVendor: PremiumVendor):
    Promise<void> => {
    try {
        const response = await fetch("http://localhost:3000/api/vendors",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify(newVendor)
            })

        if (!response.ok) {
            throw new Error("failed")

        }

        const result = await response.json()
        console.log(result.data)
        setVendorList((previous) =>
            [result.data, ...previous])
    }

    catch (error) {
        console.log(error)
    }
}


// CRUD: Delete (Remove vendor by ID)
const handleDeleteVendor = async (id: string): Promise<void> => {
    try {
        const response = await fetch(`http://localhost:3000/api/vendors/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            })
        if (!response.ok) {
            throw new Error("failed to delete")
        }
        setVendorList((previous) => previous.filter((vendor) => vendor._id !== id))
    }

    catch (err) {
        console.log(err)
    }
}

//edit ops
const hendleEditVendor = (vendor: PremiumVendor): void => {
    setediVendor(vendor)
}

// CRUD: Update (Full vendor edit)
const handleUpdateVendor = async (id: string, updateData: Partial<PremiumVendor>): Promise<void> => {
    try {
        const response = await fetch(`http://localhost:3000/api/vendors/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(updateData)
        })
        if (!response.ok) {
            throw new Error("failed to update")
        }

        const result = await response.json()

        setVendorList((previous) =>
            previous.map((v) =>
                v._id === id
                    ? (result.data ?? { ...v, ...updateData })
                    : v
            )
        )
        setediVendor(null)
    } catch (error) {
        console.log(error)

    }
    setediVendor(null)
}

// CRUD: Update (Toggle active/inactive status)
const handleToggleStatus = async (id: string): Promise<void> => {
    const vendor = vendorList.find((v) => v._id === id)
    if (!vendor) return

    const updateData = { status: vendor.status === "active" ? "inactive" : "active" }

    try {
        const response = await fetch(`http://localhost:3000/api/vendors/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(updateData)
        }
        )
        if (!response.ok) {
            throw new Error("failed to update")
        }

        const result = await response.json()

        setVendorList((previous) =>
            previous.map((v) =>
                v._id === id
                    ? result.data
                    : v
            )
        )
    } catch (error) {
        console.log(error)
    }
}

// Search function
const searchedVendors = searchvendor(vendorList, search)

// Filtered vendor by status
const filtervendors = filter === "all" || filter === "All"
    ? searchedVendors
    : searchedVendors.filter((vendor) => vendor.status === filter)
        
    
    //cancel button 
        
    const handelCancel = (): void => {
        setediVendor(null)
}

return (
    <div>
        <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto", fontFamily: "sans-serif" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div style={{ fontSize: "24px", fontWeight: "bold", color: "#0f172a" }}>
                    VendorLens Dashboard
                </div>
                {currentUser?.name ? (
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#334155", backgroundColor: "#f1f5f9", padding: "6px 14px", borderRadius: "9999px", border: "1px solid #e2e8f0" }}>
                        {currentUser.name}
                    </div>
                ) : null}
            </div>


            <CrudOperation
                onAddVendor={handleAddVendor}
                editingVendor={editvendor}
                onUpdateVendor={handleUpdateVendor}
                    onCancel={handelCancel}
                
            />

            <div style={{ marginBottom: "16px" }}>
                <input
                    type="text"
                    placeholder="Search the vendor..."
                    value={search}
                    onChange={handelChange}
                    style={{
                        padding: "8px 12px",
                        width: "100%",
                        maxWidth: "400px",
                        borderRadius: "6px",
                        border: "1px solid #cbd5e1",
                        fontSize: "14px"
                    }}
                />
            </div>

            <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 8px 0" }}>
                Total Result: {filtervendors.length}
            </p>
            <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 16px 0" }}>
                Active Vendors: {activeVendors.length}
            </p>

            <div className="filter-btn-group">
                <button
                    onClick={() => setFilter("all")}
                    className={`filter-btn ${filter === "all" ? "active" : ""}`}
                >
                    All Vendors
                </button>
                <button
                    onClick={() => setFilter("active")}
                    className={`filter-btn ${filter === "active" ? "active" : ""}`}
                >
                    Active Vendors
                </button>
                <button
                    onClick={() => setFilter("inactive")}
                    className={`filter-btn ${filter === "inactive" ? "active" : ""}`}
                >
                    Inactive Vendors
                </button>
            </div>

            {filtervendors.length === 0 ? (
                <p style={{ color: "#94a3b8" }}>vendor not found</p>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: 
                "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
                    {filtervendors.map((vendor) => (
                        <Vendorcard
                            key={vendor._id}
                            vendor={vendor}
                            onDelete={handleDeleteVendor}
                            onEdit={hendleEditVendor}
                            onToggleStatus={handleToggleStatus}
                        />
                    ))}
                </div>
            )}
        </div>
    </div>
)
    }
