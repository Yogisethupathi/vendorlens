import { useState, type ChangeEvent ,type FormEvent } from "react"
import { useNavigate } from "react-router-dom"

export default function SignIn() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        companyName: "",
        companyEmail: "",
    })

    const handleChange = (e:ChangeEvent<HTMLInputElement>):void => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e :FormEvent) : Promise<void>=> {
        e.preventDefault()

        try {
            const response = await fetch("http://localhost:3000/api/tenants/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            })

            if (!response.ok) {
                throw new Error("Failed to sign up")
            }

            const result = await response.json()
          if(response){
            throw new Error(result.message|| "signup failed")
          }

            setFormData({
                name: "",
                email: "",
                password: "",
                companyName: "",
                companyEmail: "",
            })
        } catch (error) {
            console.log(error)
        }
    }

    const inputStyle = {
        width: "100%",
        padding: "10px 12px",
        border: "1px solid #cbd5e1",
        borderRadius: "6px",
        fontSize: "14px",
        color: "#0f172a",
        outline: "none",
        boxSizing: "border-box" as const,
    }

    return (
        <div
            style={{
                padding: "36px 28px",
                maxWidth: "400px",
                margin: "60px auto",
                fontFamily: "sans-serif",
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)",
            }}
        >
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <h1 style={{ margin: "0 0 6px 0", fontSize: "24px", fontWeight: 700, color: "#0f172a" }}>
                    VendorLens
                </h1>
                <h2 style={{ margin: 0, fontSize: "15px", fontWeight: 500, color: "#64748b" }}>
                    Create an Account
                </h2>
            </div>

            <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />
                <input
                    type="text"
                    name="companyName"
                    placeholder="Company Name"
                    value={formData.companyName}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />
                <input
                    type="email"
                    name="companyEmail"
                    placeholder="Company Email"
                    value={formData.companyEmail}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />
                <button
                    type="submit"
                    style={{
                        width: "100%",
                        marginTop: "6px",
                        padding: "10px 20px",
                        backgroundColor: "#0f172a",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "14px",
                        fontWeight: 500,
                        cursor: "pointer",
                    }}
                >
                    Sign Up
                </button>
                <button
                    type="button"
                    onClick={() => navigate("/Login")}
                    style={{
                        width: "100%",
                        padding: "10px 20px",
                        backgroundColor: "#ffffff",
                        color: "#334155",
                        border: "1px solid #cbd5e1",
                        borderRadius: "6px",
                        fontSize: "14px",
                        fontWeight: 500,
                        cursor: "pointer",
                    }}
                >
                    Go to Login
                </button>
            </form>
        </div>
    )
}
