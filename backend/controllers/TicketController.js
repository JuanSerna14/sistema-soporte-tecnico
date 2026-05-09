import { Ticket } from '../models/Ticket.js';

class TicketController {
  // Simulamos una base de datos en memoria usando instancias de la clase Ticket
  #tickets = [
    new Ticket(1, 'Error de conexión', 'No puedo acceder a la base de datos', 'Alta', 'Abierto'),
    new Ticket(2, 'Instalación de software', 'Necesito instalar Office', 'Baja', 'Cerrado')
  ];

  getAllTickets(req, res) {
    try {
      // Respondemos con JSON y status 200 como pide el requisito
      res.status(200).json(this.#tickets);
    } catch (error) {
      res.status(500).json({ message: 'Error al obtener los tickets', error: error.message });
    }
  }
}

export const ticketController = new TicketController();
