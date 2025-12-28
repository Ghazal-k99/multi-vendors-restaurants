import React, { useEffect, useState } from 'react';
import { Stack } from 'react-bootstrap';
import { FoodCard } from '../food-card';
import { FoodCardSkeleton } from '../food-card-skeleton';
import { useProductStore } from '../../store/products.js';
import './style.css';

export function FoodListingCardMode({ sortBy, categoryId }) {
  const { products, loading, fetchProducts } = useProductStore();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchProducts(categoryId);
  }, [categoryId, fetchProducts]);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'Sort by Name') return a.name.localeCompare(b.name);
    if (sortBy === 'Sort by Price') return a.price - b.price;
    return 0;
  });

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Stack direction="column" gap={3} className="align-items-center">
      <Stack direction="horizontal" gap={5} className="food-list-container justify-content-center flex-wrap">
        {loading
          ? Array.from({ length: itemsPerPage }).map((_, i) => <FoodCardSkeleton key={i} />)
          : currentProducts.map(product => <FoodCard key={product.id} product={product} />)
        }
      </Stack>

      {totalPages > 1 && !loading && (
        <div className="d-flex justify-content-center mt-4 gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i + 1}
              className={`btn ${i + 1 === currentPage ? 'btn-danger' : 'btn-outline-secondary'}`}
              style={{ width: '40px', height: '40px', borderRadius: '8px' }}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </Stack>
  );
}
