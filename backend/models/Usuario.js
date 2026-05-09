/**
 * Clase base que representa un usuario en el sistema
 */
export class Usuario {
  #password; // Campo privado

  constructor(nombre, email, password) {
    this.nombre = nombre;
    this.email = email;
    this.#password = password;
  }

  // Método para verificar el password (encapsulamiento)
  verificarPassword(inputPassword) {
    return this.#password === inputPassword;
  }

  getDatosPublicos() {
    return {
      nombre: this.nombre,
      email: this.email
    };
  }
}

/**
 * Clase que representa a un técnico, hereda de Usuario
 */
export class Tecnico extends Usuario {
  constructor(nombre, email, password, especialidad) {
    super(nombre, email, password);
    this.especialidad = especialidad;
  }

  getDetallesTecnico() {
    return {
      ...this.getDatosPublicos(),
      especialidad: this.especialidad
    };
  }
}
