import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AgregarEmpleado() {

    //Regirigue a paginas
    let navegacion = useNavigate();

    //Relacion de atributos con el formulario
    const [empleado, setEmpleado] = useState({
        nombre: "",
        departamento: "",
        sueldo: ""
    })

    //Cada propiedad se asignana al objeto de empleado que esta definido
    const {nombre, departamento, sueldo} = empleado

    const onInputChangue = (e) => {
        //spread operator ... (expande los atributos de el objeto empleado para ser actualizado )
        setEmpleado({...empleado, [e.target.name]: e.target.value})
    }

    const onSubmit = async (e) => {
        e.preventDefault(); // Se evita que los parametros se pongan en el URL y sean parte del envio del formulario
        const urlBase = "http://localhost:8081/rh-app/empleados";
        await axios.post(urlBase, empleado);
        //Redirigimos a la pagina de inicio
        navegacion('/');
    }


    return (
        <div classname='container'>
            <div classname='container text-center' style={{ margin: "30px" }}>
                <h3>Agregar Empleado</h3>
            </div>

            <form onSubmit={(e) => onSubmit(e)}>
                <div class="mb-3">
                    <label htmlfor="nombre" class="form-label">Nombre</label>
                    <input type="nombre" class="form-control" id="nombre" name='nombre' required={true}
                    value={nombre} onChange={(e) => onInputChangue(e)} />
                </div>
                <div class="mb-3">
                    <label htmlfor="departamento" class="form-label">Departamento</label>
                    <input type="text" class="form-control" id="departamento" name='departamento' 
                    value={departamento} onChange={(e) => onInputChangue(e)}/>
                </div>
                <div class="mb-3">
                    <label htmlfor="sueldo" class="form-label">Sueldo</label>
                    <input type="number" class="form-control" id="sueldo" name='sueldo'
                    value = {sueldo} onChange ={(e) => onInputChangue(e)} />
                </div>

                <div className='text-center'>
                    <button type="submit" class="btn btn-primary me-3">Agregar</button>
                    <a href='/' className='btn btn-danger btn-sm'>Regresar</a>
                </div>
                
            </form>
        </div>
    )
}

