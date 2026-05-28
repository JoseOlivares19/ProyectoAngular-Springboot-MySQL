package com.pc2_backend.controller;

import com.pc2_backend.entity.Matricula;
import com.pc2_backend.service.MatriculaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/matriculas")
@CrossOrigin(origins = "*")
public class MatriculaController {

    @Autowired
    private MatriculaService service;

    @PostMapping
    public Matricula crear(@RequestBody Matricula matricula) {
        return service.guardar(matricula);
    }
}