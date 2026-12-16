package com.fresh_finds.fresh_finds.repository;

import com.fresh_finds.fresh_finds.repository.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
    Optional<Product> findBySlug(String slug);
    boolean existsBySlug(String slug);
    Page<Product> findByIsActiveTrue(Pageable pageable);
    long countByCategoryIdAndIsActiveTrue(Long categoryId);

    @Query("SELECT p.categoryId AS categoryId, COUNT(p) AS productCount FROM Product p "
            + "WHERE p.isActive = true AND p.categoryId IS NOT NULL GROUP BY p.categoryId")
    List<CategoryProductCount> countActiveProductsByCategory();

    interface CategoryProductCount {
        Long getCategoryId();
        Long getProductCount();
    }
}

