package com.fresh_finds.fresh_finds.controller.response;

import java.util.List;

public class OrderListResponse {

    private List<OrderResponse> orders;
    private PaginationInfo pagination;

    public OrderListResponse() {
    }

    public OrderListResponse(List<OrderResponse> orders, PaginationInfo pagination) {
        this.orders = orders;
        this.pagination = pagination;
    }

    public List<OrderResponse> getOrders() {
        return orders;
    }

    public void setOrders(List<OrderResponse> orders) {
        this.orders = orders;
    }

    public PaginationInfo getPagination() {
        return pagination;
    }

    public void setPagination(PaginationInfo pagination) {
        this.pagination = pagination;
    }
}
