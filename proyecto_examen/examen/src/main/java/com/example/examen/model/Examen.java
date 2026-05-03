// ESTO VA A CAMBIAR DEPENDIENDO DE TU CARPETA DE PROYECTO
package com.example.examen.model;

// Librerías estándar: Estas se mantienen iguales para casi cualquier modelo
import jakarta.persistence.*;
import lombok.Data;

// @Entity: Indica que esta clase será una tabla en MySQL
// @Data: Genera automáticamente Getters, Setters y toString
@Entity
@Data
public class Examen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;
    private String tarea;
    private Double nota;
    private String categoria;
    private String registro;

    // Relación ManyToOne: Cada examen pertenece a un Usuario
    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;
}