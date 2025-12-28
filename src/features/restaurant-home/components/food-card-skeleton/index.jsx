import { Stack } from 'react-bootstrap'
import './style.css'

export function FoodCardSkeleton() {
  return (
    <Stack direction="horizontal" className="card-container skeleton">
      <Stack direction="vertical" className="food-details justify-content-between">
        <div className="skeleton-line title"></div>
        <div className="skeleton-line text"></div>
        <div className="skeleton-line text"></div>
        <div className="skeleton-line text"></div>

        <Stack direction="horizontal" className="justify-content-between">
          <div className="skeleton-line price"></div>
          <div className="skeleton-circle"></div>
        </Stack>
      </Stack>

      <div className="skeleton-image"></div>
    </Stack>
  )
}
