
import { BrowserRouter, Route } from 'react-router';
import ListadoEmpleados from './empleados/ListadoEmpleados';
import Navegacion from './plantilla/Navegacion';
import { Routes } from 'react-router';
import AgregarEmpleado from './empleados/AgregarEmpleado';


function App() {
  return (
      <div className='container'>
        <BrowserRouter>
        <Navegacion/>
        <Routes>
          <Route exact path='/' element={<ListadoEmpleados/>}/>
          <Route exact path='/agregar' element={<AgregarEmpleado/>}/>
        </Routes>
        </BrowserRouter>
      </div>

    
  );
}

export default App;
