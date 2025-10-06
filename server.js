const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const admin = require('firebase-admin');
require('dotenv').config();

// Initialize Firebase securely from .env
admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  }),
});

const db = admin.firestore();
const app = express();
app.use(cors());
app.use(bodyParser.json());

// ----------------- STUDENTS -----------------
app.get('/students', async (req, res) => {
  const snapshot = await db.collection('students').get();
  res.json(snapshot.docs.map(doc => doc.data()));
});

app.post('/students', async (req, res) => {
  const student = req.body;
  await db.collection('students').doc(student.id).set(student);
  res.json(student);
});

app.put('/students/:id', async (req, res) => {
  await db.collection('students').doc(req.params.id).update(req.body);
  res.json(req.body);
});

app.delete('/students/:id', async (req, res) => {
  await db.collection('students').doc(req.params.id).delete();
  res.json({ id: req.params.id });
});

// ----------------- SUBJECTS -----------------
app.get('/subjects', async (req, res) => {
  const snapshot = await db.collection('subjects').get();
  const subjects = {};
  snapshot.docs.forEach(doc => { subjects[doc.id] = doc.data(); });
  res.json(subjects);
});

app.post('/subjects/:id', async (req, res) => {
  const { studentId, subjects } = req.body;
  await db.collection('subjects').doc(studentId).set({ studentId, subjects });
  res.json({ studentId, subjects });
});

// ----------------- CHAPTERS -----------------
app.get('/chapters', async (req, res) => {
  const snapshot = await db.collection('chapters').get();
  res.json(snapshot.docs.map(doc => doc.data()));
});

app.post('/chapters/:id', async (req, res) => {
  const data = req.body;
  await db.collection('chapters').doc(data.id).set(data);
  res.json(data);
});

// ----------------- WORK ITEMS -----------------
app.get('/work', async (req, res) => {
  const snapshot = await db.collection('workItems').get();
  res.json(snapshot.docs.map(doc => doc.data()));
});

app.post('/work', async (req, res) => {
  const data = req.body;
  await db.collection('workItems').doc(data.id).set(data);
  res.json(data);
});

app.put('/work/:id', async (req, res) => {
  await db.collection('workItems').doc(req.params.id).update(req.body);
  res.json(req.body);
});

app.delete('/work/:id', async (req, res) => {
  await db.collection('workItems').doc(req.params.id).delete();
  res.json({ id: req.params.id });
});

// ----------------- DOUBTS -----------------
app.get('/doubts', async (req, res) => {
  const snapshot = await db.collection('doubts').get();
  res.json(snapshot.docs.map(doc => doc.data()));
});

app.post('/doubts/:id', async (req, res) => {
  const data = req.body;
  await db.collection('doubts').doc(data.id).set(data);
  res.json(data);
});

app.delete('/doubts/:id', async (req, res) => {
  await db.collection('doubts').doc(req.params.id).delete();
  res.json({ id: req.params.id });
});

// ----------------- START SERVER -----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
