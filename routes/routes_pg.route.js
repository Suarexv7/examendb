import { Router } from "express";
import { getLoans, getLoanId } from "../controllers/consulta_pg.controller.js";

const router = Router();

// Colocar cada una de las rutas a usar

router.get('/loans', getLoans);
router.get('/loans/:id', getLoanId);

// router.post('/', crear);

// router.put('/p/:id', actualizar);

// router.delete('/p/:id', eliminar);

export default router;



