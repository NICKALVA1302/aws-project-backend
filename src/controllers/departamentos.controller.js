const Departamento = require('../models/Departamento');
const Empleado = require('../models/Empleado');

const departamentoCtrl = {};

// List all departamentos
departamentoCtrl.getDepartamentos = async (req, res) => {
  try {
    const deps = await Departamento.find();
    res.json(deps);
  } catch (err) {
    console.error('Error fetching departamentos:', err);
    res.status(500).json({ error: 'Error fetching departamentos' });
  }
};

// Create departamento
departamentoCtrl.createDepartamento = async (req, res) => {
  try {
    const newDep = new Departamento({
      nombre: req.body.nombre,
      slogan: req.body.slogan
    });
    await newDep.save();
    res.status(201).json(newDep);
  } catch (err) {
    console.error('Error creating departamento:', err);
    res.status(500).json({ error: 'Error creating departamento' });
  }
};

// Get single departamento (optionally include empleados)
departamentoCtrl.getDepartamento = async (req, res) => {
  try {
    const dep = await Departamento.findById(req.params.id);
    if (!dep) return res.status(404).json({ error: 'Departamento not found' });
    // Optionally include empleados belonging to this departamento
    const empleados = await Empleado.find({ departamento: dep._id });
    res.json({ ...dep.toObject(), empleados });
  } catch (err) {
    console.error('Error fetching departamento:', err);
    res.status(500).json({ error: 'Error fetching departamento' });
  }
};

// Update departamento
departamentoCtrl.editDepartamento = async (req, res) => {
  try {
    const { id } = req.params;
    const update = {
      nombre: req.body.nombre,
      slogan: req.body.slogan
    };
    const dep = await Departamento.findByIdAndUpdate(id, { $set: update }, { new: true });
    if (!dep) return res.status(404).json({ error: 'Departamento not found' });
    res.json(dep);
  } catch (err) {
    console.error('Error updating departamento:', err);
    res.status(500).json({ error: 'Error updating departamento' });
  }
};

// Delete departamento
departamentoCtrl.deleteDepartamento = async (req, res) => {
  try {
    await Departamento.findByIdAndRemove(req.params.id);
    // Optionally, you might want to unset departamento on empleados or forbid delete when empleados exist.
    res.json({ status: 'Departamento removido' });
  } catch (err) {
    console.error('Error deleting departamento:', err);
    res.status(500).json({ error: 'Error deleting departamento' });
  }
};

module.exports = departamentoCtrl;
