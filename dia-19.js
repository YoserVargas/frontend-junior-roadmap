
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

const generarReporte = (empleados) => {

    const empleadosActivos = empleados.filter(empleado => empleado.activo);

    const departamentos = [...new Set(
        empleadosActivos.map(empleado => empleado.departamento)
    )];

    const reporte = departamentos.map(departamento => {

        const empleadosDepartamento = empleadosActivos.filter(
            empleado => empleado.departamento === departamento
        );

        const cantidadEmpleados = empleadosDepartamento.length;

        const totalSalarios = empleadosDepartamento.reduce(
            (acumulador, empleado) => acumulador + empleado.salario, 0
        );

        const promedioSalarios = cantidadEmpleados > 0
            ? totalSalarios / cantidadEmpleados
            : 0;

        const totalVentas = empleadosDepartamento.reduce(
            (acumulador, empleado) => acumulador + empleado.ventas, 0
        );

        return {
            departamento: departamento,
            cantidadEmpleados: cantidadEmpleados,
            totalSalarios: totalSalarios,
            promedioSalarios: promedioSalarios,
            totalVentas: totalVentas
        };
s
    });

    return reporte;
};

console.log(generarReporte(empleados));
