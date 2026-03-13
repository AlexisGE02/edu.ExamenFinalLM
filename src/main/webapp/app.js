/**
 * 
 */
function cargarDatos(){
	//Me ha faltado cargar los datos
}
/**
 * Clase Coche que guarda los atributos
 */
class coche{
	constructor(matricula,modelo,precio,fechaItv){
		this.matricula = matricula;
		this.modelo=modelo;
		this.precio=precio;
		this.fechaItv=fechaItv;
	}
	
	
}

let listaFlota=[];

/**
 * La calse que alberga la funcionalidad para añadir los coches a la flota y flitrarlos
 */
class flota{
	
	
	
	guardarCoche(){
		let matricula = document.getElementById("matricula").value;
		let modelo = document.getElementById("modelo").value;
		let precio = document.getElementById("precio").value;
		let fechaItv = document.getElementById("fechaItv").value;
		if(validarMatriculaEmpresa(matricula)){
			let existeMatricula=false;
			for(const coche of listaFlota){
				if(coche.matricula==matricula){
					existeMatricula=true;
				}
			}
			if(!existeMatricula){
		let nuevoCoche = new coche(matricula,modelo,precio,fechaItv);
		listaFlota.push(nuevoCoche);
		}else{
			alert("La Matrícula introducida ya existe");
		}
		}else{
			alert("La matrícula no es válida")
			alert("Recuerde:\n#El formato válido es: 0000XXX\n#Las matrículas actuales no pueden contener vocales, ni las letras 'q' o 'ñ'")
		}
		const obj = JSON.stringify(nuevoCoche);
		localStorage.setItem("coche", obj);
		console.log(listaFlota);
	}
	agregarAFlota(){
	let tabla = document.getElementById("tablaTexto");
	tabla.innerHTML= "";
	for(const coche of listaFlota){
		
		
		let cocheFila = document.createElement("tr");
		
		let matricula = document.createElement("td");
		matricula.innerText=coche.matricula;
		let modelo = document.createElement("td");
		modelo.innerText=coche.modelo;
		let precio = document.createElement("td");
		precio.innerText=coche.precio;
		let fecha = document.createElement("td");
		fecha.innerText=coche.fechaItv;
		cocheFila.appendChild(matricula);
		cocheFila.appendChild(modelo);
		cocheFila.appendChild(precio);
		cocheFila.appendChild(fecha);
		tabla.appendChild(cocheFila);
		
	}	
	}
	calcularTotal(){
		let total=0;
		for(const coche of listaFlota){
			total += Number(coche.precio);
	}
	document.getElementById("total").innerText="El ingreso Total diario es de: "+total+"€";
}
	filtrarPremiums(){
		let tabla = document.getElementById("tablaTexto");
			tabla.innerHTML= "";
			for(const coche of listaFlota){
				if(coche.precio>50){
				
				let cocheFila = document.createElement("tr");
				
				let matricula = document.createElement("td");
				matricula.innerText=coche.matricula;
				let modelo = document.createElement("td");
				modelo.innerText=coche.modelo;
				let precio = document.createElement("td");
				precio.innerText=coche.precio;
				let fecha = document.createElement("td");
				fecha.innerText=coche.fechaItv;
				cocheFila.appendChild(matricula);
				cocheFila.appendChild(modelo);
				cocheFila.appendChild(precio);
				cocheFila.appendChild(fecha);
				tabla.appendChild(cocheFila);
				}
				
			}
		
	}
	calcularTotalPremiums(){
			let total=0;
			for(const coche of listaFlota){
				if(coche.precio>50){
				total += Number(coche.precio);
				}
		}
		document.getElementById("total").innerText="El ingreso Total diario es de: "+total+"€";
	}
}
flota = new flota();
let boton = document.getElementById("aniadirFlota");
let botonVips = document.getElementById("premium");
let botonTodos = document.getElementById("verTodos");
boton.addEventListener('click', flota.guardarCoche);
boton.addEventListener('click', flota.agregarAFlota);
boton.addEventListener('click', flota.calcularTotal);

botonVips.addEventListener('click', flota.filtrarPremiums);
botonVips.addEventListener('click', flota.calcularTotalPremiums);

botonTodos.addEventListener('click', flota.agregarAFlota);
botonTodos.addEventListener('click', flota.calcularTotal);


// Funcion importada Que valida que la matricula sea correcta en formato y contenido
function validarMatriculaEmpresa(matricula) {
    console.log("Conectando con servidor de Tráfico para validar matricula...");

    // 1. Limpieza básica
    if (!matricula || typeof matricula !== 'string') return false;
    let m = matricula.trim().toUpperCase();
    
    // Eliminamos guiones o espacios si el usuario los puso (ej: 1234-BBB)
    m = m.replace(/[\s-]/g, '');

    // 2. Formato estricto: 4 números + 3 letras
    const formatoValido = /^[0-9]{4}[B-Z]{3}$/;

    if (!formatoValido.test(m)) {
        console.warn("Error de formato: La matrícula debe ser 0000XXX");
        return false;
    }

    // 3. Regla de Negocio (Normativa DGT): No se admiten vocales en las letras
    // para evitar palabras malsonantes (ej: PIS, CULO, etc.)
    const letras = m.substring(4);
    if (/[AEIOU]/.test(letras)) {
        console.warn("Validación fallida: Las matrículas modernas no pueden contener vocales.");
        return false;
    }

    // 4. Regla Corporativa Extra: No admitimos la letra Q ni Ñ (por compatibilidad internacional)
    if (letras.includes('Q') || letras.includes('Ñ')) {
        console.warn("Validación fallida: Caracteres no soportados por el sistema internacional.");
        return false;
    }

    console.log(`%c Matrícula ${m} verificada correctamente.`, 'color: green; font-weight: bold;');
    return true;
}
