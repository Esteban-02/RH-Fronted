import React from 'react'

export default function AgregarEmpleado() {
    return (
        <div classname='container'>
            <div classname='container text-center' style={{ margin: "30px" }}>
                <h3>Agregar Empleado</h3>
            </div>

            <form>
                <div class="mb-3">
                    <label htmlfor="nombre" class="form-label">Nombre</label>
                    <input type="nombre" class="form-control" id="nombre" name='nombre' required={true} />
                </div>
                <div class="mb-3">
                    <label htmlfor="departamento" class="form-label">Departamento</label>
                    <input type="text" class="form-control" id="departamento" name='departamento' />
                </div>
                <div class="mb-3">
                    <label htmlfor="sueldo" class="form-label">Sueldo</label>
                    <input type="number" class="form-control" id="sueldo" name='sueldo' />
                </div>

                <div className='text-center'>
                    <button type="submit" class="btn btn-primary me-3">Agregar</button>
                    <a href='/' className='btn btn-danger btn-sm'>Regresar</a>
                </div>
                
            </form>
        </div>
    )
}

