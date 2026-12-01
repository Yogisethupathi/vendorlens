import { useNavigate } from "react-router-dom"


export default function Landingpage() {
    //navigate 
    const navigate = useNavigate()

    const Login = () => {
        navigate("/Login")
    }
//end
    return (
        <div className="py-10 px-6 max-w-3xl mx-auto font-sans">
            <header className="mb-6">
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Vendor Lens</h1>
            </header>
            <main className="mb-6">
                <div className="text-lg font-medium text-slate-700 mb-2">
                    Welocme to my mern project !!!!
                </div>
                <p className="text-slate-500 leading-relaxed">
                    i pratice tech by handcoding for better undestanding of code and produce clean code
                </p>
            </main>
            <div>
                <button 
                    onClick={() => Login()}  //navgitage button
                    className="px-5 py-2.5 bg-slate-900 text-white rounded-md text-sm font-medium hover:bg-slate-800 transition-colors cursor-pointer border-none"
                >
                    Login
                </button>
            </div>
        </div>
    )
}
