/**
 * Clase que representa un Ticket de soporte
 */
export class Ticket {
  constructor(id, titulo, descripcion, prioridad, estado = 'Abierto') {
    this.id = id;
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.prioridad = prioridad;
    this.estado = estado;
  }
}
