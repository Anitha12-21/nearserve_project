package com.example.demo.Api;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Dto.DtoMapper;
import com.example.demo.Dto.ProviderDTO;
import com.example.demo.Service.ManageProvidersService;
import com.example.demo.Service.ProviderService;

// New REST layer wrapping the existing ProviderService / ManageProvidersService,
// which remain completely untouched.
@RestController
@RequestMapping("/api/providers")
public class ProviderApiController {

    @Autowired
    private ProviderService providerService;

    @Autowired
    private ManageProvidersService manageProvidersService;

    // Customer-facing: browse providers by category
    @GetMapping("/category/{categoryid}")
    public List<ProviderDTO> byCategory(@PathVariable Integer categoryid) {
        return providerService.getProvidersByCategory(categoryid).stream()
                .map(DtoMapper::toProviderDTO)
                .toList();
    }

    // Admin-facing: all providers
    @GetMapping
    public List<ProviderDTO> all() {
        return manageProvidersService.getAllProviders().stream()
                .map(DtoMapper::toProviderDTO)
                .toList();
    }

    // Admin-facing: providers pending approval
    @GetMapping("/pending")
    public List<ProviderDTO> pending() {
        return manageProvidersService.getPendingProviders().stream()
                .map(DtoMapper::toProviderDTO)
                .toList();
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approve(@PathVariable Integer id) {
        manageProvidersService.approveProvider(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> reject(@PathVariable Integer id) {
        manageProvidersService.rejectProvider(id);
        return ResponseEntity.ok().build();
    }
}
