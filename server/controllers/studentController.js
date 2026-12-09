let students = [];

exports.addStudent = (req, res) => {
    try {
        const { name, studentId, department, email } = req.body;

        const student = {
            id: Date.now(),
            name,
            studentId,
            department,
            email
        };

        students.push(student);

        res.status(201).json({
            message: "Student added successfully",
            student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
