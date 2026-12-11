import { useState } from "react"

export default function ContactForm() {

    const [formInfo, setFormInto] = useState({

        name: "",
        email: "",
        message: ""
    });


    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Form Submitted:", formInfo);
    }

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormInto({
            ...formInfo,
            [name]: value

        })

    }

    return (
        <div>
            <h2>Contact Form</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formInfo.name}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formInfo.email}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Message</label>
                    <input
                        type="message"
                        id="message"
                        name="message"
                        value={formInfo.message}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit" >Submit</button>

            </form>

        </div>
    )
}