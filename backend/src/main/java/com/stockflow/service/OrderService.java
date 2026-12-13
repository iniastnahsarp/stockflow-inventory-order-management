
package com.stockflow.service;
import org.springframework.transaction.annotation.Transactional;
import com.stockflow.entity.Order;
import com.stockflow.entity.Product;
import com.stockflow.repository.OrderRepository;
import com.stockflow.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public OrderService(
            OrderRepository orderRepository,
            ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    @Transactional

    public Order createOrder(Order order) {

        Product product = productRepository.findById(order.getProductId())
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        if (product.getQuantity() < order.getQuantity()) {
            throw new RuntimeException("Insufficient stock");
        }

        BigDecimal total = product.getPrice()
                .multiply(BigDecimal.valueOf(order.getQuantity()));

        order.setTotalAmount(total);

        product.setQuantity(
                product.getQuantity() - order.getQuantity());

        productRepository.save(product);

        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}
