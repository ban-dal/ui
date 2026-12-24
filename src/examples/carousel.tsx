import {
  Carousel,
  CarouselContent,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "../index"

const rooms = [
  { name: "회의실 A", detail: "4명 · 화이트보드" },
  { name: "회의실 B", detail: "8명 · 화상 회의" },
  { name: "라운지", detail: "12명 · 빔프로젝터" },
]

export default function Example() {
  return (
    <Carousel aria-label="예약할 수 있는 장소">
      <CarouselViewport>
        <CarouselContent>
          {rooms.map(({ name, detail }) => (
            <CarouselItem key={name}>
              <div className="grid h-40 content-end gap-1 rounded-surface bg-secondary p-4">
                <strong>{name}</strong>
                <span className="text-muted">{detail}</span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </CarouselViewport>
      <CarouselPrevious />
      <CarouselIndicatorGroup getLabel={(index) => rooms[index].name} />
      <CarouselNext />
    </Carousel>
  )
}
