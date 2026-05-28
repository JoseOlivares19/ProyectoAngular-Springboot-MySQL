package com.pc2_backend.service;

import com.pc2_backend.entity.Tarea;
import com.pc2_backend.repository.TareaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TareaService {

    @Autowired
    private TareaRepository repository;

    public List<Tarea> listarTodos() {
        return repository.findAll();
    }

    public Tarea guardar(Tarea tarea) {
        return repository.save(tarea);
    }

    public Tarea buscarPorId(Long id) {
        return repository.findById(id).orElse(null);
    }

    public void eliminar(Long id) {
        repository.deleteById(id);
    }
}