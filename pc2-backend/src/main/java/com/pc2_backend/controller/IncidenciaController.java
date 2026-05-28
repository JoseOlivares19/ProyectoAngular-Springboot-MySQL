package com.pc2_backend.controller;

import com.pc2_backend.entity.Incidencia;
import com.pc2_backend.service.IncidenciaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incidencias")
@CrossOrigin(origins = "*")
public class IncidenciaController {

    @Autowired
    private IncidenciaService service;

    @GetMapping
    public List<Incidencia> listar() {
        return service.listarTodos();
    }

    @PostMapping
    public Incidencia crear(@RequestBody Incidencia incidencia) {
        incidencia.setEstado("Pendiente");
        return service.guardar(incidencia);
    }

    @PutMapping("/{id}/estado")
    public ResponseEntity<Incidencia> actualizarEstado(@PathVariable Long id, @RequestBody Incidencia datos) {
        Incidencia existente = service.buscarPorId(id);
        if (existente == null) {
            return ResponseEntity.notFound().build();
        }
        existente.setEstado(datos.getEstado());
        return ResponseEntity.ok(service.guardar(existente));
    }
}