const express = require('express'); 
const app = express(); 
const PORT = 3000; 
app.use(express.json());   // parse JSON request bodies 
// Logging middleware: runs for every request 
app.use((req, res, next) => { 
console.log(new Date().toISOString(), req.method, req.url); 
next(); 
}); 
let students = [ 
{ id: 1, name: 'Ayesha', course: 'MCA' }, 
{ id: 2, name: 'Fatima', course: 'MSc CS' } 
]; 
let nextId = 3; 
// READ all (supports ?course=MCA filter) 
app.get('/api/students', (req, res) => { 
const { course } = req.query; 
.




3const result = course ? students.filter(s => s.course === course) : students; 
res.json(result); 
}); 
// READ one 
app.get('/api/students/:id', (req, res) => { 
const student = students.find(s => s.id === Number(req.params.id)); 
if (!student) return res.status(404).json({ error: 'Student not found' }); 
res.json(student); 
}); 
// CREATE 
app.post('/api/students', (req, res) => { 
const { name, course } = req.body; 
if (!name || !course) {  
return res.status(400).json({ error: 'name and course are required' }); 
} 
const student = { id: nextId++, name, course }; 
students.push(student); 
res.status(201).json(student); 
}); 
// UPDATE 
app.put('/api/students/:id', (req, res) => { 
const student = students.find(s => s.id === Number(req.params.id)); 
if (!student) return res.status(404).json({ error: 'Student not found' }); 
const { name, course } = req.body; 
if (!name || !course) { 
return res.status(400).json({ error: 'name and course are required' }); 
} 
student.name = name; 
student.course = course; 
res.json(student); 
}); 
// DELETE 
app.delete('/api/students/:id', (req, res) => { 
const index = students.findIndex(s => s.id === Number(req.params.id)); 
if (index === -1) return res.status(404).json({ error: 'Student not found' }); 
const removed = students.splice(index, 1); 
res.json({ message: 'Deleted', student: removed[0] }); 
}); 
// Unknown routes 
app.use((req, res) => { 
res.status(404).json({ error: 'Route not found' }); 
}); 
app.listen(PORT, () => { 
console.log(`Server running at http://localhost:${PORT}`); 
});