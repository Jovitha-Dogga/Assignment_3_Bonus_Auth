const express = require('express');
const router = express.Router();
const Assignment = require('../models/assignment');

// READ
// GET /assignments - listing every assignment in the collection
router.get('/', async (req, res, next) => {
  try {
    const assignmentList = await Assignment.find();
    res.render('assignments/list', {
      title: 'Assignments',
      assignmentList
    });
  } catch (err) {
    console.error('Error reading assignments:', err);
    next(err);
  }
});

// CREATE
// GET /assignments/add - showing the empty form
router.get('/add', (req, res) => {
  res.render('assignments/add', { title: 'Add Assignment' });
});

// POST /assignments/add - building the document from req.body and saving it
router.post('/add', async (req, res, next) => {
  try {
    const newAssignment = new Assignment({
      title:       req.body.title,
      course:      req.body.course,
      dueDate:     req.body.dueDate,
      priority:    req.body.priority,
      status:      req.body.status,
      description: req.body.description
    });
    await newAssignment.save();
    res.redirect('/assignments');
  } catch (err) {
    console.error('Error creating assignment:', err);
    next(err);
  }
});

// UPDATE 
// GET /assignments/edit/:id - fetch the doc and pre-fill the form
router.get('/edit/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const assignment = await Assignment.findById(id);
    if (!assignment) {
      return res.status(404).render('error', {
        title: 'Not Found',
        message: 'Assignment not found.',
        status: 404
      });
    }
    res.render('assignments/edit', {
      title: 'Edit Assignment',
      assignment
    });
  } catch (err) {
    console.error('Error loading edit form:', err);
    next(err);
  }
});

// POST /assignments/edit/:id - apply the submitted fields
router.post('/edit/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const updated = {
      title:       req.body.title,
      course:      req.body.course,
      dueDate:     req.body.dueDate,
      priority:    req.body.priority,
      status:      req.body.status,
      description: req.body.description
    };
    await Assignment.findByIdAndUpdate(id, updated);
    res.redirect('/assignments');
  } catch (err) {
    console.error('Error updating assignment:', err);
    next(err);
  }
});

// DELETE
// GET /assignments/delete/:id - show the confirmation page (required by the rubric)
router.get('/delete/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const assignment = await Assignment.findById(id);
    if (!assignment) {
      return res.status(404).render('error', {
        title: 'Not Found',
        message: 'Assignment not found.',
        status: 404
      });
    }
    res.render('assignments/delete', {
      title: 'Delete Assignment',
      assignment
    });
  } catch (err) {
    console.error('Error loading delete confirmation:', err);
    next(err);
  }
});

// POST /assignments/delete/:id - actually delete
router.post('/delete/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    await Assignment.deleteOne({ _id: id });
    res.redirect('/assignments');
  } catch (err) {
    console.error('Error deleting assignment:', err);
    next(err);
  }
});

module.exports = router;