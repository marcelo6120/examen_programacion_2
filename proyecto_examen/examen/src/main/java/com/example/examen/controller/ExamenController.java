// ARCHIVO: ExamenController.java
package com.example.examen.controller;

import com.example.examen.model.Examen;
import com.example.examen.model.Usuario;
import com.example.examen.repository.ExamenRepository;
import com.example.examen.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/Examen")
@CrossOrigin(origins = "*")
public class ExamenController {

    @Autowired
    private ExamenRepository repository;

    @Autowired
    private UsuarioRepository userRepository;

    @GetMapping("/listar")
    public List<Examen> listar() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        
        return repository.findByUsuarioId(usuario.getId());
    }

    // NUEVO: Endpoint de búsqueda filtrada
    @GetMapping("/buscar")
    public List<Examen> buscar(@RequestParam String nombre) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        
        return repository.findByNombreContainingIgnoreCaseAndUsuarioId(nombre, usuario.getId());
    }

    @PostMapping("/guardar")
    public Examen guardar(@RequestBody Examen objeto) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        
        // Vinculamos el objeto al usuario autenticado
        objeto.setUsuario(usuario);
        
        return repository.save(objeto);
    }

    @DeleteMapping("/eliminar/{id}")
    public void eliminar(@PathVariable Long id) {
        repository.deleteById(id);
    }
}