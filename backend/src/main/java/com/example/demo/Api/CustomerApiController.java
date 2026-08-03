package com.example.demo.Api;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Dto.CustomerDTO;
import com.example.demo.Dto.DtoMapper;
import com.example.demo.Service.ManageCustomersService;

// New REST layer wrapping the existing ManageCustomersService, untouched.
@RestController
@RequestMapping("/api/customers")
public class CustomerApiController {

    @Autowired
    private ManageCustomersService service;

    @GetMapping
    public List<CustomerDTO> all() {
        return service.getAllCustomers().stream()
                .map(DtoMapper::toCustomerDTO)
                .toList();
    }

    @GetMapping("/{id}")
    public CustomerDTO byId(@PathVariable Integer id) {
        return DtoMapper.toCustomerDTO(service.getCustomerById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        service.deleteCustomer(id);
        return ResponseEntity.ok().build();
    }
}
