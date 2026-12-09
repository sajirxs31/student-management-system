import { useState } from "react";

function AddStudent() {
    const [form, setForm] = useState({
        name: "",
        studentId: "",
        department: "",
        email: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/students/add",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                }
            );

            const data = await response.json();

            alert(data.message);

            if (response.ok) {
                setForm({
                    name: "",
                    studentId: "",
                    department: "",
                    email: ""
                });
            }
        } catch (error) {
            alert("Failed to connect to the server");
        }
    };

    return (
        <div>
            <h2>Add Student</h2>

            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Student Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="studentId"
                    placeholder="Student ID"
                    value={form.studentId}
                    onChange={handleChange}
                    required
                />

                <input
                    name="department"
                    placeholder="Department"
                    value={form.department}
                    onChange={handleChange}
                    required
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Add Student</button>
            </form>
        </div>
    );
}

export default AddStudent;