import s from './Productos.module.css';
import editImage from '@/assets/edit.png';
import deleteImage from '@/assets/delete.png';
import {useEffect, useContext} from 'react';
import { AppContext } from '@/AppProvider';
import { backend } from '@/Utils';

function Productos() {
    const {productosState, setProductosState} = useContext(AppContext);
    useEffect(() => {
        if(productosState.productos.length === 0)
            handleList();
    }, []);

    function handleList(){
        const request = new Request(backend+'/productos', {method: 'GET', headers: {'Authorization': 'Bearer '+localStorage.getItem('token') }});
        (async ()=>{
            const response = await fetch(request);
            if (!response.ok) {alert("Error: "+response.status);return;}
            const productos = await response.json();
            setProductosState({...productosState, productos: productos, producto:{codigo:'',descripcion:'',precio:0}});
        })();
    }

    function handleEdit(entity){
        setProductosState({...productosState, producto: entity});
    }

    function handleClear(){
        setProductosState({...productosState, producto:{codigo:'',descripcion:'',precio:0}});
    }

    function handleChange(event) {
        const target = event.target;
        const value = target.value;
        const name = target.name;
        let productoChanged = {...(productosState.producto)};
        productoChanged[name] = value;
        setProductosState({...productosState, producto: productoChanged});
    }

    function handleSave(event){
        event.preventDefault();
        const request = new Request(backend+'/productos',{method: 'POST',headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer '+localStorage.getItem('token')},body: JSON.stringify(productosState.producto)});
        (async ()=>{
            const response = await fetch(request);
            if (!response.ok) {alert("Error: "+response.status);return;}
            handleList();
        })();
    }

    function handleDelete(entity){
        const request = new Request(backend+'/productos/'+entity.codigo,{method: 'DELETE',headers: { 'Authorization': 'Bearer '+localStorage.getItem('token')}});
        (async ()=>{
            const response = await fetch(request);
            if (!response.ok) {alert("Error: "+response.status);return;}
            handleList();
        })();
    }

    return (
        <>
            <Edit entity={productosState.producto} handleChange={handleChange} handleSave={handleSave} handleClear={handleClear}/>
            <hr/>
            <List list={productosState.productos} handleEdit={handleEdit} handleDelete={handleDelete}/>
        </>
    );
}

function Edit({entity,handleChange,handleSave,handleClear}){
  return (
      <div id="formularioDiv">
          <form onSubmit={handleSave}>
              <table border="0" cellPadding="3" cellSpacing="4">
                  <tbody>
                  <tr>
                      <td className={s.etiqueta}>Codigo</td>
                      <td><input type="text" name="codigo" id="codigo" value={entity.codigo} required onChange={handleChange}/></td>
                  </tr>
                  <tr>
                      <td className={s.etiqueta}>Descripcion</td>
                      <td><input type="text" name="descripcion" id="descripcion" value={entity.descripcion} required onChange={handleChange}/></td>
                  </tr>
                  <tr>
                      <td className={s.etiqueta}>Precio</td>
                      <td><input type="number" name="precio" id="precio" value={entity.precio} onChange={handleChange}/></td>
                  </tr>
                  <tr>
                      <td className={s.titulo} colSpan="2">
                          <input id="registrar" className={s.boton} type="submit" value="Registrar" /> &nbsp;
                          <input id="limpiar" className={s.boton} type="button" value="Limpiar" onClick={handleClear}/>
                      </td>
                  </tr>
                  </tbody>
              </table>
          </form>
      </div>
  )
}

function List({list, handleEdit,handleDelete}){
    return (
        <div id="listadoDiv">
            <table className={s.grid}>
                <thead>
                <tr>
                    <th>Codigo</th>
                    <th>Descripcion</th>
                    <th>Precio</th>
                    <th>...</th>
                    <th>...</th>
                </tr>
                </thead>
                <tbody id="listado">
                    {list.map(producto => <Item producto={producto} key={producto.codigo} handleEdit={handleEdit} handleDelete={handleDelete}/>)}
                </tbody>
            </table>
        </div>
    );
}

function Item({producto, handleEdit, handleDelete}){
    return (
        <tr>
            <td>{producto.codigo}</td>
            <td>{producto.descripcion}</td>
            <td>{producto.precio}</td>
            <td><img src={editImage} onClick={() => handleEdit(producto)}/></td>
            <td><img src={deleteImage} onClick={() => handleDelete(producto)}/></td>
        </tr>
    );
}
export default Productos;
