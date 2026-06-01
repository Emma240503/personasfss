package progra4.personasbe.data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import progra4.personasbe.logic.Producto;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, String>{
}