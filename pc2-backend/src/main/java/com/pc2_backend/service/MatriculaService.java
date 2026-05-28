package com.pc2_backend.service;

import com.pc2_backend.entity.Matricula;
import com.pc2_backend.repository.MatriculaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class MatriculaService {

    @Autowired
    private MatriculaRepository repository;

    public Matricula guardar(Matricula matricula) {
        return repository.save(matricula);
    }
}