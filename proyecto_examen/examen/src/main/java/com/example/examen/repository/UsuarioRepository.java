package com.example.examen.repository;

import com.example.examen.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    // Método vital para el sistema de seguridad (Login)
    Optional<Usuario> findByUsername(String username);
}