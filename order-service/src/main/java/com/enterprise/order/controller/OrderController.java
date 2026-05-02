package com.enterprise.order.controller;

import com.enterprise.common.context.Headers;
import com.enterprise.common.response.ApiResponse;
import com.enterprise.order.entity.OrderEntity;
import com.enterprise.order.repository.OrderRepository;
import com.enterprise.order.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
    private final OrderService service;
    private final OrderRepository repository;

    public OrderController(OrderService service, OrderRepository repository) {
        this.service = service;
        this.repository = repository;
    }

    public record CreateOrderRequest(Long customerId, BigDecimal amount) {}

    @PostMapping
    public ApiResponse<OrderEntity> create(
            @RequestBody CreateOrderRequest req,
            @RequestHeader(Headers.IDEMPOTENCY_KEY) String key,
            @RequestHeader(value = Headers.TENANT_ID, defaultValue = "default") String tenant,
            @RequestHeader(value = Headers.CORRELATION_ID, required = false) String cid) {
        return ApiResponse.ok("Order accepted", service.create(req.customerId(), req.amount(), tenant, key, cid), cid);
    }

    @GetMapping
    public ApiResponse<List<OrderEntity>> all(
            @RequestHeader(value = Headers.TENANT_ID, defaultValue = "default") String tenant,
            @RequestHeader(value = Headers.CORRELATION_ID, required = false) String cid) {
        return ApiResponse.ok("Orders", repository.findAll(), cid);
    }

    @GetMapping("/{id}")
    public ApiResponse<OrderEntity> getById(
            @PathVariable Long id,
            @RequestHeader(value = Headers.CORRELATION_ID, required = false) String cid) {
        return ApiResponse.ok("Order", repository.findById(id).orElse(null), cid);
    }
}
