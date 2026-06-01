package progra4.personasbe.presentation.login;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import progra4.personasbe.data.UsuarioRepository;
import progra4.personasbe.logic.Usuario;
import progra4.personasbe.security.TokenService;

import java.io.IOException;

@RestController
@RequestMapping("/api/usuarios")
@AllArgsConstructor
public class Controller {
    private final UsuarioRepository usuarioRepository;
    private final TokenService tokenService;

    @PostMapping("/register")
    public Usuario register(@RequestBody Usuario usuario) throws IOException {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        usuario.setPassword(encoder.encode(usuario.getPassword()));
        return usuarioRepository.save(usuario);
    }

    @PostMapping("/login")
    public String login(@RequestBody Usuario usuario) {
        try{
            Usuario ubd= usuarioRepository.findById(usuario.getId()).get();
            BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
            if(!encoder.matches(usuario.getPassword(), ubd.getPassword())) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
            }
            return tokenService.generateToken(ubd);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
    }
}
