import { useState } from 'react'

export default function Form() {
    const [isSent, setIsSent] = useState(false)

    const [errors, setErrors] = useState({}) 

    function handleSubmit(event) {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const data = Object.fromEntries(formData.entries())
        
        const newErrors = {}

        if (!data.firstName.trim()) {
            newErrors.firstName = "This field is required"
        }

        if (!data.lastName.trim()) {
            newErrors.lastName = "This field is required"
        }

        if (!data.email.trim()) {
            newErrors.email = "This field is required"
        } else if (!/\S+@\S+\.\S+/.test(data.email)) {
            newErrors.email = "Please enter a valid email address"
        }

        if (!data.queryType) {
            newErrors.queryType = "Please select a query type"
        }

        if (!data.message.trim()) {
            newErrors.message = "This field is required"
        }

        if (!data.consent) {
            newErrors.consent = "To submit this form, please consent to being contacted"
        }


        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return 
        }

        setErrors({}) 
        setIsSent(true)
        event.currentTarget.reset() 
    }

    return (
        <section className="py-20 relative flex flex-col items-center">
            
            {isSent && (
                <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-mainHover text-white p-6 rounded-xl shadow-xl flex flex-col gap-2 min-w-[300px] animate-bounce-in">
                    <div className="flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 border-2 border-white rounded-full p-0.5 fill-white" viewBox="0 0 512 512"><path d="M470.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L192 338.7 425.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/></svg>
                        <h2 className="font-bold text-lg">Message Sent!</h2>
                    </div>
                    <p className="text-sm opacity-90">Thanks for completing the form. We'll be in touch soon!</p>
                </div>
            )}

            
            <form onSubmit={handleSubmit} noValidate className="max-w-[736px] w-11/12 mx-auto grid gap-y-6 grid-cols-1 sm:grid-cols-2 sm:gap-x-4 p-8 rounded-2xl bg-white shadow-sm">
                
                <h1 className="sm:col-span-2 text-[32px] font-bold text-mainHover mb-2">Contact Us</h1>
                
                {/* First Name */}
                <label className="text-mainHover">First Name <span className="text-btnBg">*</span>
                    <input type="text" name="firstName" 
                           className={`input w-full ${errors.firstName ? 'border-warning' : ''}`} />
                   
                    {errors.firstName && <p className="text-warning text-sm mt-2">{errors.firstName}</p>}
                </label>

                {/* Last Name */}
                <label className="text-mainHover">Last Name <span className="text-btnBg">*</span>
                    <input type="text" name="lastName" 
                           className={`input w-full ${errors.lastName ? 'border-warning' : ''}`} />
                    {errors.lastName && <p className="text-warning text-sm mt-2">{errors.lastName}</p>}
                </label>

                {/* Email */}
                <label className="sm:col-span-2 text-mainHover">Email Address <span className="text-btnBg">*</span>
                    <input type="email" name="email" 
                           className={`input w-full ${errors.email ? 'border-warning' : ''}`} />
                    {errors.email && <p className="text-warning text-sm mt-2">{errors.email}</p>}
                </label>

                {/* Query Type */}
                <div className="sm:col-span-2 text-mainHover">
                    <p>Query Type <span className="text-btnBg">*</span></p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-2">
                        <div className="input flex items-center gap-3 w-full px-4 border border-text rounded-lg hover:border-btnBg has-[:checked]:bg-bg has-[:checked]:border-btnBg cursor-pointer transition">
                            <input type="radio" name="queryType" value="general" className="accent-btnBg w-5 h-5 cursor-pointer"/>
                            <span>General Enquiry</span>
                        </div>
                        <div className="input flex items-center gap-3 w-full px-4 border border-text rounded-lg hover:border-btnBg has-[:checked]:bg-bg has-[:checked]:border-btnBg cursor-pointer transition">
                            <input type="radio" name="queryType" value="support" className="accent-btnBg w-5 h-5 cursor-pointer"/>
                            <span>Support Request</span>
                        </div>
                    </div>
            
                    {errors.queryType && <p className="text-warning text-sm mt-2">{errors.queryType}</p>}
                </div>

                {/* Message */}
                <label className="sm:col-span-2 text-mainHover">Message <span className="text-btnBg">*</span>
                    <textarea name="message" 
                              className={`input w-full min-h-[100px] resize-y ${errors.message ? 'border-warning' : ''}`} />
                    {errors.message && <p className="text-warning text-sm mt-2">{errors.message}</p>}
                </label>

                {/* Consent Checkbox */}
                <div className="sm:col-span-2">
                    <label className="flex items-center gap-4 text-[16px] cursor-pointer mt-2 text-mainHover">
                        <input type="checkbox" name="consent" className="accent-btnBg w-5 h-5"/>
                        <p>I consent to being contacted by the team <span className="text-btnBg">*</span></p>
                    </label>
                    {errors.consent && <p className="text-warning text-sm mt-2">{errors.consent}</p>}
                </div>

                <button className="primary-btn sm:col-span-2 font-bold text-lg mt-4">Submit</button>
            </form>
        </section>
    )
}