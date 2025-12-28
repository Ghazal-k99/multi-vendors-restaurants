import React from 'react'
import { Stack, Placeholder } from 'react-bootstrap'
import './style.css'

export function CartItemSkeleton() {
  return (
    <Stack
      direction="horizontal"
      className="cart-item-container justify-content-between px-3 py-4 shadow-sm"
    >
      {/* LEFT SIDE */}
      <Stack direction="horizontal" gap={3} className="details-container w-100">

        {/* check icon placeholder (desktop only) */}
        <Placeholder
          animation="wave"
          className="d-none d-md-block"
          style={{ width: 30, height: 30, borderRadius: 6 }}
        />

        {/* product image */}
        <Placeholder
          animation="wave"
          className="d-none d-lg-block"
          style={{ width: 200, height: 120, borderRadius: 16 }}
        />
        <Placeholder
          animation="wave"
          className="d-lg-none"
          style={{ width: 80, height: 80, borderRadius: 16 }}
        />

        {/* product info */}
        <Stack className="justify-content-between flex-grow-1">

          {/* product name */}
          <Placeholder animation="wave">
            <Placeholder xs={7} className="mb-2" />
          </Placeholder>

          {/* discount + old price */}
          <Stack direction="horizontal" gap={3}>
            <Placeholder animation="wave">
              <Placeholder xs={3} />
            </Placeholder>
            <Placeholder animation="wave">
              <Placeholder xs={4} />
            </Placeholder>
          </Stack>

          {/* final price */}
          <Placeholder animation="wave">
            <Placeholder xs={4} />
          </Placeholder>

        </Stack>
      </Stack>

      {/* RIGHT SIDE */}
      <Stack
        direction="vertical"
        className="justify-content-between align-items-end ms-3"
      >

        {/* delete icon */}
        <Placeholder
          animation="wave"
          style={{ width: 20, height: 20, borderRadius: 4 }}
        />

        {/* quantity controls */}
        <Stack direction="horizontal" gap={2} className="align-items-center">
          <Placeholder
            animation="wave"
            style={{ width: 32, height: 32, borderRadius: 6 }}
          />
          <Placeholder
            animation="wave"
            style={{ width: 20, height: 16, borderRadius: 4 }}
          />
          <Placeholder
            animation="wave"
            style={{ width: 32, height: 32, borderRadius: 6 }}
          />
        </Stack>

      </Stack>
    </Stack>
  )
}
