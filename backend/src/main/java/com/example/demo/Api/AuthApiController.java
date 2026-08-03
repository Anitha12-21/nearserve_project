package com.example.demo.Api;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Dto.DtoMapper;
import com.example.demo.Entity.Admin;
import com.example.demo.Entity.Categories;
import com.example.demo.Entity.Customer;
import com.example.demo.Entity.Provider;
import com.example.demo.Repository.AdminDashboardRepository;
import com.example.demo.Service.AdminService;
import com.example.demo.Service.CustomerService;
import com.example.demo.Service.ProviderService;

// REST layer. Reuses the existing Service classes (AdminService,
// CustomerService, ProviderService) exactly as they are today - no business
// logic, entity, or repository was changed. This controller exposes
// authentication and registration as JSON endpoints for the React frontend.
@RestController
@RequestMapping("/api")
public class AuthApiController {

    @Autowired
    private CustomerService customerService;

    @Autowired
    private ProviderService providerService;

    @Autowired
    private AdminService adminService;

    @Autowired
    private AdminDashboardRepository categoryRepository;

    // ---------- Customer ----------

    @PostMapping("/customer/register")
    public ResponseEntity<?> customerRegister(@RequestBody Customer customer) {
        Customer saved = customerService.register(customer);
        if (saved == null) {
            return ResponseEntity.badRequest().body(error("Email already exists"));
        }
        return ResponseEntity.ok(DtoMapper.toCustomerDTO(saved));
    }

    @PostMapping("/customer/login")
    public ResponseEntity<?> customerLogin(@RequestBody Map<String, String> body) {
        Customer customer = customerService.login(body.get("email"), body.get("password"));
        if (customer == null) {
            return ResponseEntity.status(401).body(error("Invalid Email or Password"));
        }
        return ResponseEntity.ok(DtoMapper.toCustomerDTO(customer));
    }

    // ---------- Provider ----------

    @PostMapping("/provider/register")
    public ResponseEntity<?> providerRegister(@RequestBody Provider provider,
                                               @RequestParam(required = false) Integer categoryid) {
        if (categoryid != null) {
            Categories category = categoryRepository.findById(categoryid).orElse(null);
            provider.setCategory(category);
        }
        provider.setStatus("Pending");
        Provider saved = providerService.register(provider);
        if (saved == null) {
            return ResponseEntity.badRequest().body(error("Email already exists"));
        }
        return ResponseEntity.ok(DtoMapper.toProviderDTO(saved));
    }

    @PostMapping("/provider/login")
    public ResponseEntity<?> providerLogin(@RequestBody Map<String, String> body) {
        Provider provider = providerService.login(body.get("email"), body.get("password"));
        if (provider == null) {
            return ResponseEntity.status(401).body(error("Invalid Email or Password"));
        }
        return ResponseEntity.ok(DtoMapper.toProviderDTO(provider));
    }

    // ---------- Admin ----------

    @PostMapping("/admin/login")
    public ResponseEntity<?> adminLogin(@RequestBody Map<String, String> body) {
        Admin admin = adminService.login(body.get("email"), body.get("password"));
        if (admin == null) {
            return ResponseEntity.status(401).body(error("Invalid Email or Password"));
        }
        Map<String, Object> resp = new HashMap<>();
        resp.put("adminid", admin.getAdminid());
        resp.put("name", admin.getName());
        resp.put("email", admin.getEmail());
        return ResponseEntity.ok(resp);
    }

    private Map<String, String> error(String message) {
        Map<String, String> m = new HashMap<>();
        m.put("error", message);
        return m;
    }
}
