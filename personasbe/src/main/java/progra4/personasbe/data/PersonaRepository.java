package progra4.personasbe.data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import progra4.personasbe.logic.Persona;

import java.util.List;

@Repository
public interface PersonaRepository extends JpaRepository<Persona, String> {
}
