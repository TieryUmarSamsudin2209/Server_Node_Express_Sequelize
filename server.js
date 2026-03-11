const express = require('express');
const app =express();
const PORT = process.env.PORT || 3000;
const studentRoute = require('./routes/student.route')

app.use(express.json());

app.get('/', (req, res) => {
    res.send({
        message: 'Server is running'
    })
})

app.use('/service/student', studentRoute)

app.listen(PORT, () => console.log(`Server running ${PORT}`));