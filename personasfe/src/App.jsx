import logo from './assets/logo.png';
import './App.css';
import Inicio from "./pages/inicio/Inicio.jsx";
import Personas from "./pages/personas/Personas.jsx";
import Productos from "./pages/productos/Productos.jsx";
import {Link, BrowserRouter, Routes, Route, useNavigate} from 'react-router';
import {AppContext, AppProvider} from "@/AppProvider.jsx";
import {useContext, useState} from "react";
import Modal from 'react-modal';
import { backend } from '@/Utils';
import userIcon from '@/assets/user.png'

function App() {
    Modal.setAppElement('#root');
    return(
        <AppProvider>
            <BrowserRouter>
                <Header />
                <Main />
                <Footer />
            </BrowserRouter>
        </AppProvider>
  );
}

function Header() {
    const [user, setUser] = useState(initUser());
    const [visible, setVisible] = useState(false);
    const {setPersonasState,setProductosState} = useContext(AppContext);
    const  navigate = useNavigate();

    function handleLogin(user){
        let url = backend+'/usuarios/login';
        const request = new Request(url,
            {method: 'POST',headers: { 'Content-Type': 'application/json'},body: JSON.stringify(user)});
        (async ()=>{
            const response = await fetch(request);
            if (!response.ok) {alert("Error: "+response.status);return;}
            const token = await response.text();
            localStorage.setItem("token",token);
            setUser(getUser(token));
            setVisible(false);
            switch (getUser(token).rol) {
                case 'PER': navigate('/personas'); break;
                case 'PRO': navigate('/productos'); break;
                case 'ADM': navigate('/personas'); break;
            }
        })();
    }

    function initUser(){
        let token= localStorage.getItem("token");
        if(token) {
            return getUser(token);
        }
        else{
            return {id:null,rol:'',name:''};
        }
    }

    function getUser(token) {
        try {
            const parts = token.split('.');
            if (parts.length !== 3) {
                throw new Error('Invalid JWT format');
            }
            const payloadEncoded = parts[1];
            const payLoad= JSON.parse(atob(payloadEncoded));
            return {id: payLoad.id, rol: payLoad.scope[0], name: payLoad.name}
        } catch (error) {
            console.error('Error decoding JWT:', error);
            return null;
        }
    }

    function handleLogout(){
        localStorage.removeItem('token');

        setUser({id:null,rol:'',name:''});
        setPersonasState({
            personas: [],
            persona:{cedula:'',nombre:'',sexo:''}
        });
        setProductosState({
            productos: [],
            producto:{codigo:'',descripcion:'',precio:0}
        });
    }

    function handleShowLogin(){
        setVisible(true)
    }

    let publico= null, personas= null, productos= null, admin= null, logout= null;

    if(user.id===null) {
        publico = (<>
            <Link onClick={handleShowLogin}> Login</Link>
        </>);
    }
    else {
        if(user.rol==='PER') {
            personas = (<>
                <Link to="/personas">Personas</Link>
            </>);
        }
        else {
            if (user.rol === 'PRO') {
                productos = (<>
                    <Link to="/productos">Productos</Link>
                </>);
            }
            else
            if (user.rol === 'ADM') {
                admin = (<>
                    <Link to="/personas">Personas</Link>
                    <Link to="/productos">Productos</Link>
                </>);
            }
        }
        logout = (<> <Link to="/" onClick={handleLogout} title='logout'> <img src={userIcon} className="login-icon" alt="user"/>{user.name}({user.rol})</Link> </>);
    }
    return (
        <header className="header">  <img src={logo} className="logo" alt="logo"/>
                {publico}
                {personas}
                {productos}
                {admin}
                {logout}
            <Login visible={visible} setVisible={setVisible} handleLogin={handleLogin} />
        </header>
    );
}

function Login({visible, setVisible, handleLogin}){
    const [local, setLocal] = useState({id:'',password:''});

    function handleChange(event) {
        const target = event.target;
        const value = target.value;
        const name = target.name;
        let userChanged = {...local};
        userChanged[name] = value;
        setLocal(userChanged);
    }

    return (
        <Modal isOpen={visible} onRequestClose={()=>setVisible(false) } contentLabel="Login" shouldCloseOnOverlayClick={false} closeTimeoutMS={500}
               className={ {base: 'login-content',afterOpen: 'login-content--after-open',beforeClose: 'login-content--before-close'}}
               overlayClassName={{base: 'login-overlay',afterOpen: 'login-overlay--after-open',beforeClose: 'login-overlay--before-close'}}>

            <form name="formulario" id="formulario" >
                <img src={userIcon} className="login-icon"/>
                <table border="0" cellPadding="3" cellSpacing="4">
                    <tbody>
                    <tr>
                        <td colSpan="2" className="titulo">Login</td>
                    </tr>
                    <tr>
                        <td className="etiqueta">Usuario</td>
                        <td><input type="text" name="id" id="id" value={local.id} required onChange={handleChange}/> </td>
                    </tr>
                    <tr>
                        <td className="etiqueta">Clave</td>
                        <td><input type="password" name="password" id="password" value={local.password} required onChange={handleChange}/> </td>
                    </tr>
                    <tr>
                        <td className="titulo" colSpan="2">
                            <input id="login" className="boton" type="button" value="Ingresar" onClick={()=>handleLogin(local)} /> &nbsp;
                            <input id="cancel" className="boton" type="button" value="Cancelar" onClick={()=>setVisible(false)} />
                        </td>
                    </tr>
                    </tbody>
                </table>
            </form>
        </Modal>
    )
}

function Main() {
  return (
      <div className={"main"}>
          <Routes>
              <Route exact path="/" element={<Inicio />}/>
              <Route exact path="/personas" element={<Personas />}/>
              <Route exact path="/productos" element={<Productos />}/>
          </Routes>
      </div>
  );
}

function Footer() {
    return (
        <footer className="footer">
            <div>
                <strong>Sist. Personas</strong><br/>
                <small>Total Soft Inc.</small>
            </div>
            <div>
                <small> Contacto: info@sistpersonas.local</small><br/>
                <small> Créditos: Equipo de desarrollo</small>
            </div>
        </footer>
    );
}
export default App;
