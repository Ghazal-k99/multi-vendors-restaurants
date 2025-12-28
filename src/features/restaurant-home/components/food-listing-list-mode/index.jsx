import React, { useEffect, useState } from 'react';
import { Stack } from 'react-bootstrap';
import { FoodListItem } from '../food-list-item';
import { useProductStore } from '../../store/products.js';
import './style.css';

export function FoodListingListMode({ sortBy, categoryId }) {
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

  if (loading) return <p>Loading products...</p>;

  return (
    <Stack direction='column' gap={3} className='align-items-center'>
      <Stack className='food-listing-list-container container justify-content-center align-items-center'>
        {currentProducts.map(product => <FoodListItem key={product.id} product={product} />)}
      </Stack>

      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4 gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i + 1}
              className={`btn ${i + 1 === currentPage ? 'btn-danger' : 'btn-outline-secondary'}`}
              style={{ width: '40px', height: '40px', borderRadius: '8px', border: '1px solid #dee2e6' }}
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
