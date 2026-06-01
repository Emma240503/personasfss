package progra4.personasbe.presentation.productos;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import progra4.personasbe.data.ProductoRepository;
import progra4.personasbe.logic.Producto;
import java.util.List;

@RestController("productos")
@RequestMapping("/api/productos")
public class Controller {
    @Autowired
    ProductoRepository productoRepository;

    @GetMapping
    public List<Producto> readAll() {
        return productoRepository.findAll();
    }

    @GetMapping("/{codigo}")
    public Producto read(@PathVariable String codigo) {
        try{
            return productoRepository.findById(codigo).orElseThrow();
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping
    public void create(@RequestBody Producto producto)  {
        if(productoRepository.existsById(producto.getCodigo())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        }
        else {
            productoRepository.save(producto);
        }
    }

    @PutMapping("/{codigo}")
    public void update(@PathVariable String codigo, @RequestBody Producto producto) {
        if(!productoRepository.existsById(codigo)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        else {
            productoRepository.save(producto);
        }
    }

    @DeleteMapping("/{codigo}")
    public void delete(@PathVariable String codigo) {
        if(!productoRepository.existsById(codigo)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        else {
            productoRepository.deleteById(codigo);
        }
    }
}
