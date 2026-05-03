package com.example.examen.controller;

import com.example.examen.model.Usuario;
import com.example.examen.repository.UsuarioRepository;
import com.example.examen.security.JwtUtil; // <--- Importa la clase que copiaste
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UsuarioRepository repository;

    @Autowired
    private JwtUtil jwtUtil; // <--- Inyecta el generador de tokens

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Usuario usuario) {
        Optional<Usuario> usuarioEncontrado = repository.findByUsername(usuario.getUsername());

        if (usuarioEncontrado.isPresent() && 
            usuarioEncontrado.get().getPassword().equals(usuario.getPassword())) {
            
            // Si la clave es correcta, generamos el token
            String token = jwtUtil.generarToken(usuario.getUsername());
            
            // Devolvemos el token en un formato JSON claro para React Native
            Map<String, String> response = new HashMap<>();
            response.put("token", token);
            
            return ResponseEntity.ok(response);
        }
        
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Credenciales inválidas");
    }

    @PostMapping("/registrar")
    public Usuario registrar(@RequestBody Usuario usuario) {
        return repository.save(usuario);
    }
}