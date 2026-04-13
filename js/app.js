class Alumno {
  constructor(nombre, edad, carrera) {
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
  }

  mostrarInfo() {
    console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera}`);
  }
}

const alumno1 = new Alumno("Margarito", 20, "Licenciatura en Artes");
alumno1.mostrarInfo();


class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre;
    this.genero = genero;
    this.integrantes = integrantes;
    this.discos = [,]; // Array
  }

  agregarDisco(disco) {
    this.discos.push(disco);
  }

  mostrarInfo() {
    console.log(`Banda: ${this.nombre}, Género: ${this.genero}, Integrantes: ${this.integrantes}`);
  }

  listarDiscos() {
    console.log("Discos:", this.discos);
  }
}

const bandaMusical1 = new BandaMusical ("The Beatles", "Rock", "John, Paul, George, Ringo");
bandaMusical1.mostrarInfo();
bandaMusical1.agregarDisco("Please Please Me");
bandaMusical1.agregarDisco("With The Beatles");
bandaMusical1.agregarDisco("Introducing... The Beatles");
bandaMusical1.agregarDisco("Meet The Beatles!");
bandaMusical1.agregarDisco("The Beatles' Second Album");
bandaMusical1.agregarDisco("A Hard Day's Night");
bandaMusical1.agregarDisco("Something New");
bandaMusical1.agregarDisco("Beatles For Sale");
bandaMusical1.agregarDisco("Beatles '65");
bandaMusical1.agregarDisco("The Early Beatles");
bandaMusical1.agregarDisco("Beatles VI");
bandaMusical1.agregarDisco("Help!");
bandaMusical1.agregarDisco("Rubber Soul");
bandaMusical1.agregarDisco("Yesterday And Today");
bandaMusical1.agregarDisco("Revolver");
bandaMusical1.agregarDisco("Sgt Pepper's Lonely Hearts Club Band");
bandaMusical1.agregarDisco("Magical Mistery Tour");
bandaMusical1.agregarDisco("The Beatles");
bandaMusical1.agregarDisco("Yellow Submarine");
bandaMusical1.agregarDisco("Abbey Road");
bandaMusical1.agregarDisco("Let It Be");
console.log("Discografía: " +bandaMusical1.discos);



class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
  }

    mostrarInfo() {
    console.log(`Nombre: ${this.nombre}, Raza: ${this.raza}, Edad: ${this.edad}`);
  }
}

class PerroFamoso extends Perro{
    constructor(nombre, raza, edad, actividad, pais){
        super(nombre, raza, edad);
        this.actividad = actividad;
        this.pais = pais;
    }

    mostrarFamoso() {
        console.log("Actividad :", this.actividad);
        console.log("Pais :", this.pais);
    }
    
}

const perroFamoso1 = new PerroFamoso("Spike", "Quiltro", 14, "Actor Publicitario e Imagen Corporativa", "Chile" );
perroFamoso1.mostrarInfo();
perroFamoso1.mostrarFamoso();





