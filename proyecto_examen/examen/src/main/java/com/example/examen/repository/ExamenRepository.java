// ARCHIVO: ExamenRepository.java
package com.example.examen.repository;

import com.example.examen.model.Examen;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ExamenRepository extends JpaRepository<Examen, Long> {

    // Listar solo los registros del usuario logueado
    List<Examen> findByUsuarioId(Long usuarioId);

    // NUEVO: Método para el buscador de la App
    // Busca por nombre ignorando mayúsculas y filtra por usuario
    List<Examen> findByNombreContainingIgnoreCaseAndUsuarioId(String nombre, Long usuarioId);
}