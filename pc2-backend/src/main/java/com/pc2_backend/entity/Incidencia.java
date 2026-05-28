package com.pc2_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "incidencias")
@Data
public class Incidencia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String aula;
    private String equipo;
    private String tipo;
    private String descripcion;
    private String estado;
}