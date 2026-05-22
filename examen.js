// examen.js prueba

class Trabajador {
    #sueldo;

    constructor(nombreCompleto, id, sueldoInicial) {
        this.nombreCompleto = nombreCompleto;
        this.id = id;
        this.#sueldo = sueldoInicial > 0 ? sueldoInicial : 0;
    }

    set actualizarSueldo(valor) {
        if (valor > 0) {
            this.#sueldo = valor;
        } else {
            console.log("No se permite un sueldo menor o igual a 0");
        }
    }

    get obtenerSueldo() {
        return this.#sueldo;
    }

    salarioFinal() {
        return this.#sueldo;
    }

    infoEmpleado() {
        console.log(
            `Nombre: ${this.nombreCompleto} | ID: ${this.id} | Salario: C$${this.salarioFinal()}`
        );
    }
}

class Programador extends Trabajador {
    constructor(nombreCompleto, id, sueldoInicial, tecnologia) {
        super(nombreCompleto, id, sueldoInicial);
        this.tecnologia = tecnologia;
    }

    salarioFinal() {
        let bono = 1500;
        return this.obtenerSueldo + bono;
    }

    infoEmpleado() {
        console.log(
            `Programador especializado en ${this.tecnologia}: ${this.nombreCompleto} - Salario total: C$${this.salarioFinal()}`
        );
    }
}

class Supervisor extends Trabajador {
    constructor(nombreCompleto, id, sueldoInicial, area) {
        super(nombreCompleto, id, sueldoInicial);
        this.area = area;
    }

    salarioFinal() {
        return this.obtenerSueldo + (this.obtenerSueldo * 0.20);
    }

    infoEmpleado() {
        console.log(
            `Supervisor de ${this.area}: ${this.nombreCompleto} | Pago final: C$${this.salarioFinal()}`
        );
    }
}


//Ejecución 

const empleado1 = new Programador(
    "Ruddy",
    "01",
    11000,
    "JavaScript"
);

const empleado2 = new Supervisor(
    "Azaría",
    "02",
    12000,
    "Tecnología"
);

// Intento inválido
empleado1.actualizarSueldo = -3000;

// Cambio válido
empleado2.actualizarSueldo = 18000;

// Mostrar información
empleado1.infoEmpleado();
empleado2.infoEmpleado();