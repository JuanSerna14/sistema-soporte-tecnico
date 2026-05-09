import { Router } from 'express';
import { ticketController } from '../controllers/TicketController.js';

const router = Router();

// Endpoint obligatorio: GET /tickets
router.get('/', (req, res) => ticketController.getAllTickets(req, res));

export default router;
