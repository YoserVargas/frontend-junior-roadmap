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

const analizarRendimiento = (empleados, departamento, nombreBuscado) => {
    const empleadosActivos = empleados.filter(empleado => empleado.activo && empleado.departamento === departamento);
    const cantidadEmpleadosActivos = empleadosActivos.length;
    const totalVentas = empleadosActivos.reduce((acumulador, empleado) => acumulador + empleado.ventas, 0);
    const promedioVentas = cantidadEmpleadosActivos > 0 ? totalVentas / cantidadEmpleadosActivos : 0;
    const empleadosVentasAltas = empleadosActivos.filter(empleado => empleado.ventas >= 1000000).map(empleado => empleado.nombre);
    const empleadoVentaAlta = empleadosActivos.reduce((acumulador, empleado) => Math.max(acumulador, empleado.ventas), 0);
    const ordenarEmpleadosVentas = empleadosActivos.sort((a, b) => b.ventas - a.ventas);
    const empleadoBuscado = empleadosActivos.find(empleado => empleado.nombre === nombreBuscado);
    const empeladoNombreMaximoVentas = empleadosActivos.find(empleado => empleado.ventas === empleadoVentaAlta);

    return {
        CantidadEmpleadosActivos: cantidadEmpleadosActivos,
        TotalVentas: totalVentas,
        PromedioVentas: promedioVentas,
        EmpleadosVentasAltas: empleadosVentasAltas,
        EmpleadoVentaAlta: empleadoVentaAlta,
        OrdenarEmpleadosVentas: ordenarEmpleadosVentas,
        EmpleadoBuscado: empleadoBuscado,
        EmpleadoNombreMaximoVentas: empeladoNombreMaximoVentas
    }
};

console.log(analizarRendimiento(empleados, "Ventas", "Luis"));