package progra4.personasbe.presentation.personas;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import progra4.personasbe.data.PersonaRepository;
import progra4.personasbe.logic.Persona;
import java.util.List;

@RestController("personas")
@RequestMapping("/api/personas")
public class Controller {
    @Autowired
    PersonaRepository personaRepository;

    @GetMapping
    public List<Persona> readAll() {
        return personaRepository.findAll();
    }

    @GetMapping("/{cedula}")
    public Persona read(@PathVariable String cedula) {
        try{
            return personaRepository.findById(cedula).orElseThrow();
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping
    public void create(@RequestBody Persona persona)  {
        if(personaRepository.existsById(persona.getCedula())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        }
        else {
            personaRepository.save(persona);
        }
    }

    @PutMapping("/{cedula}")
    public void update(@PathVariable String cedula, @RequestBody Persona persona) {
        if(!personaRepository.existsById(cedula)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        else {
            personaRepository.save(persona);
        }
    }

    @DeleteMapping("/{cedula}")
    public void delete(@PathVariable String cedula) {
        if(!personaRepository.existsById(cedula)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        else {
            personaRepository.deleteById(cedula);
        }

        System.out.println(getUserId());
    }

    private String getUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return (String) ((Jwt) authentication.getPrincipal()).getClaims().get("id");
    }

}
