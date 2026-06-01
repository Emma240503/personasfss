package progra4.personasbe.data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import progra4.personasbe.logic.Usuario;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, String> {
}
