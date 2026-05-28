package com.pc2_backend.service;

import com.pc2_backend.entity.Pedido;
import com.pc2_backend.repository.PedidoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PedidoService {

    @Autowired
    private PedidoRepository repository;

    public Pedido guardar(Pedido pedido) {
        return repository.save(pedido);
    }
}