const { Router } = require('express');
const router = Router();
const departamento = require('../controllers/departamentos.controller');

router.get('/', departamento.getDepartamentos);
router.post('/', departamento.createDepartamento);
router.get('/:id', departamento.getDepartamento);
router.put('/:id', departamento.editDepartamento);
router.delete('/:id', departamento.deleteDepartamento);

module.exports = router;
