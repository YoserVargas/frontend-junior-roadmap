const empleados = [
    { nombre: "Carlos", departamento: "Ventas", salario: 520000, ventas: 950000, activo: true },
    { nombre: "Ana", departamento: "Marketing", salario: 480000, ventas: 700000, activo: true },
    { nombre: "Luis", departamento: "Ventas", salario: 650000, ventas: 1200000, activo: true },
    { nombre: "María", departamento: "Ventas", salario: 580000, ventas: 850000, activo: true },
    { nombre: "Pedro", departamento: "IT", salario: 750000, ventas: 500000, activo: true },
    { nombre: "Sofía", departamento: "Ventas", salario: 490000, ventas: 1100000, activo: false },
    { nombre: "Jorge", departamento: "Ventas", salario: 700000, ventas: 1300000, activo: true },
    { nombre: "Laura", departamento: "Marketing", salario: 550000, ventas: 600000, activo: false },
    { nombre: "Diego", departamento: "IT", salario: 800000, ventas: 1050000, activo: true },
    { nombre: "Elena", departamento: "Ventas", salario: 620000, ventas: 750000, activo: true }
]; 

const analizarEmpleados = (empleados) => {
    const empleadosActivos = empleados.filter(empleado => empleado.activo);
    const totalEmpleadosActivos = empleadosActivos.length;
    const totalSalarios = empleadosActivos.reduce((acumulador, empleado) => acumulador + empleado.salario, 0);
    const promedioSalario = totalSalarios / totalEmpleadosActivos;
    const empleadosGananMas = empleadosActivos.filter(empleado => empleado.salario >= 600000).map(empleado => empleado.nombre);
    const empleadosDepartamento = empleadosActivos.filter(empleado => empleado.departamento === "Ventas" || empleado.departamento === "IT").map(empleado => empleado.nombre);
    const empleadosVentaSuperior = empleadosActivos.some(empleado => empleado.ventas > 1000000);
    const menorMayorSalario = empleadosActivos.sort((a, b) =>  b.salario - a.salario);

    return {
        TotalEmpleadosActivos: totalEmpleadosActivos,
        TotalSalarios: totalSalarios,
        PromedioSalario: promedioSalario,
        EmpleadosGananMas: empleadosGananMas,
        EmpleadosDepartamento: empleadosDepartamento,
        EmpleadosVentaSuperior: empleadosVentaSuperior,
        MenorMayorSalario: menorMayorSalario
    }
};

console.log(analizarEmpleados(empleados));