package com.pc2_backend.service;

import com.pc2_backend.entity.Incidencia;
import com.pc2_backend.repository.IncidenciaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IncidenciaService {

    @Autowired
    private IncidenciaRepository repository;

    public List<Incidencia> listarTodos() {
        return repository.findAll();
    }

    public Incidencia guardar(Incidencia incidencia) {
        return repository.save(incidencia);
    }

    public Incidencia buscarPorId(Long id) {
        return repository.findById(id).orElse(null);
    }
}