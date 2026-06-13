import * as readline from 'readline';

// Tipos de unión
type Prioridad = 'baja' | 'media' | 'alta';
type EstadoIncidente = 'abierto' | 'en progreso' | 'resuelto';

// Interfaz del Incidente
interface Incidente {
    readonly id: number;
    titulo: string;
    descripcion: string;
    reportadoPor: string;
    prioridad: Prioridad;
    estado: EstadoIncidente;
    fechaCreacion: Date;
}

// Base de datos simulada
let incidentes: Incidente[] = [];
let contadorId = 1;

// Configuración de readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función para mostrar el menú principal
function mostrarMenu() {
    console.log('\n=== SISTEMA DE CONTROL DE INCIDENCIAS TECNICOS - C27 ===');
    console.log('1. Crear nuevo incidente');
    console.log('2. Listar todos los incidentes');
    console.log('3. Generar reporte mensual');
    console.log('4. Eliminar incidente');
    console.log('0. Salir');
    console.log('===================================================');
}

// Función para crear un nuevo incidente
function crearIncidente() {
    console.log('\n--- CREAR NUEVO INCIDENTE ---');
    
    rl.question('Titulo: ', (titulo) => {
        if (!titulo.trim()) {
            console.log('Error: El titulo es obligatorio');
            mostrarMenu();
            menuPrincipal();
            return;
        }
        
        rl.question('Descripcion: ', (descripcion) => {
            if (!descripcion.trim()) {
                console.log('Error: La descripcion es obligatoria');
                mostrarMenu();
                menuPrincipal();
                return;
            }
            
            rl.question('Reportado por: ', (reportadoPor) => {
                if (!reportadoPor.trim()) {
                    console.log('Error: El nombre del reportante es obligatorio');
                    mostrarMenu();
                    menuPrincipal();
                    return;
                }
                
                rl.question('Prioridad (baja/media/alta): ', (prioridadInput) => {
                    const prioridad = prioridadInput.toLowerCase() as Prioridad;
                    
                    if (prioridad !== 'baja' && prioridad !== 'media' && prioridad !== 'alta') {
                        console.log('Error: Prioridad invalida. Use: baja, media o alta');
                        mostrarMenu();
                        menuPrincipal();
                        return;
                    }
                    
                    const nuevoIncidente: Incidente = {
                        id: contadorId++,
                        titulo: titulo,
                        descripcion: descripcion,
                        reportadoPor: reportadoPor,
                        prioridad: prioridad,
                        estado: 'abierto',
                        fechaCreacion: new Date()
                    };
                    
                    incidentes.push(nuevoIncidente);
                    console.log(`Incidente creado exitosamente con ID: ${nuevoIncidente.id}`);
                    mostrarMenu();
                    menuPrincipal();
                });
            });
        });
    });
}

// Función para listar todos los incidentes
function listarIncidentes() {
    console.log('\n--- LISTADO DE INCIDENTES ---');
    
    if (incidentes.length === 0) {
        console.log('No hay incidentes registrados');
    } else {
        incidentes.forEach(incidente => {
            mostrarIncidente(incidente);
        });
    }
    
    mostrarMenu();
    menuPrincipal();
}

// Función para mostrar un incidente formateado
function mostrarIncidente(incidente: Incidente) {
    console.log('\n-----------------------------------------');
    console.log(`ID: ${incidente.id}`);
    console.log(`Titulo: ${incidente.titulo}`);
    console.log(`Descripcion: ${incidente.descripcion}`);
    console.log(`Reportado por: ${incidente.reportadoPor}`);
    console.log(`Prioridad: ${incidente.prioridad}`);
    console.log(`Estado: ${incidente.estado}`);
    console.log(`Fecha creacion: ${incidente.fechaCreacion.toLocaleString()}`);
    console.log('-----------------------------------------');
}

// Función para generar reporte mensual
function generarReporteMensual() {
    console.log('\n--- REPORTE MENSUAL DE INCIDENTES ---');
    
    rl.question('Ingrese el mes (1-12): ', (mesInput) => {
        const mes = parseInt(mesInput);
        
        if (isNaN(mes) || mes < 1 || mes > 12) {
            console.log('Error: Mes invalido. Debe ser un numero entre 1 y 12');
            mostrarMenu();
            menuPrincipal();
            return;
        }
        
        rl.question('Ingrese el año (ejemplo: 2024): ', (anioInput) => {
            const anio = parseInt(anioInput);
            
            if (isNaN(anio) || anio < 2000 || anio > 2100) {
                console.log('Error: Año invalido');
                mostrarMenu();
                menuPrincipal();
                return;
            }
            
            const incidentesFiltrados = incidentes.filter(incidente => {
                return incidente.fechaCreacion.getMonth() + 1 === mes && 
                       incidente.fechaCreacion.getFullYear() === anio;
            });
            
            if (incidentesFiltrados.length === 0) {
                console.log(`\nNo se encontraron incidentes para ${mes}/${anio}`);
            } else {
                console.log(`\n=== REPORTE DE INCIDENTES - ${mes}/${anio} ===`);
                console.log(`Total de incidentes: ${incidentesFiltrados.length}`);
                
                // Contadores por prioridad
                let baja = 0, media = 0, alta = 0;
                // Contadores por estado
                let abierto = 0, enProgreso = 0, resuelto = 0;
                
                incidentesFiltrados.forEach(incidente => {
                    switch(incidente.prioridad) {
                        case 'baja':
                            baja++;
                            break;
                        case 'media':
                            media++;
                            break;
                        case 'alta':
                            alta++;
                            break;
                    }
                    
                    switch(incidente.estado) {
                        case 'abierto':
                            abierto++;
                            break;
                        case 'en progreso':
                            enProgreso++;
                            break;
                        case 'resuelto':
                            resuelto++;
                            break;
                    }
                });
                
                console.log('\n--- Distribucion por Prioridad ---');
                console.log(`Baja: ${baja}`);
                console.log(`Media: ${media}`);
                console.log(`Alta: ${alta}`);
                
                console.log('\n--- Distribucion por Estado ---');
                console.log(`Abierto: ${abierto}`);
                console.log(`En progreso: ${enProgreso}`);
                console.log(`Resuelto: ${resuelto}`);
                
                console.log('\n--- Detalle de Incidentes ---');
                incidentesFiltrados.forEach(incidente => {
                    mostrarIncidente(incidente);
                });
            }
            
            mostrarMenu();
            menuPrincipal();
        });
    });
}

// Función para eliminar incidente
function eliminarIncidente() {
    rl.question('\nIngrese el ID del incidente a eliminar: ', (idInput) => {
        const id = parseInt(idInput);
        
        if (isNaN(id)) {
            console.log('Error: ID invalido');
            mostrarMenu();
            menuPrincipal();
            return;
        }
        
        const index = incidentes.findIndex(inc => inc.id === id);
        
        if (index !== -1) {
            const eliminado = incidentes.splice(index, 1)[0];
            console.log(`Incidente "${eliminado.titulo}" eliminado exitosamente`);
        } else {
            console.log(`No se encontro un incidente con ID ${id}`);
        }
        
        mostrarMenu();
        menuPrincipal();
    });
}

// Función principal del menú
function menuPrincipal() {
    rl.question('\nSeleccione una opcion: ', (opcion) => {
        switch (opcion) {
            case '1':
                crearIncidente();
                break;
            case '2':
                listarIncidentes();
                break;
            case '3':
                generarReporteMensual();
                break;
            case '4':
                eliminarIncidente();
                break;
            case '0':
                console.log('\nGracias por usar el sistema');
                rl.close();
                break;
            default:
                console.log('Error: Opcion invalida. Por favor, seleccione una opcion valida.');
                mostrarMenu();
                menuPrincipal();
                break;
        }
    });
}

// Iniciar la aplicación
console.log('Iniciando Sistema de Control de Incidencias Tecnicos - C27');
mostrarMenu();
menuPrincipal();