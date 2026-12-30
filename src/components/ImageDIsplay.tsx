import Image from "astro/components/Image.astro";
import { createEffect, createSignal, onSettled } from "solid-js"

type ImageDisplayProps = {
    images: string[]
}
export function ImageDisplay({ images }: ImageDisplayProps) {
    const [pageIndex, setPageIndex] = createSignal<number | null>(null);
    onSettled(() => {
        if (images.length < 1) return;
        setPageIndex(0);
        setInterval(() => {
            nextImage()
        }, 5000)
    })
    const nextImage = () => {
        if (pageIndex() == images.length - 1) {
            setPageIndex(0);
        } else {
            setPageIndex(pageIndex => pageIndex + 1);
        }
    }
        const prevImage = () => {
        if (pageIndex() == 0) {
            setPageIndex(images.length - 1);
        } else {
            setPageIndex(pageIndex => pageIndex - 1);
        }
    }

    return <div class="image-viewer section">
        {pageIndex() !== null && <img width={600} height={400} src={images[pageIndex()]} />}
        <div class="image-controls">
            <div class="image-chud">
            {images.map((val, key) => (
                    <span class={`image-indicator ${key == pageIndex() ? 'active' : ''}`}>&middot;</span>
                ))}
            </div>
            {pageIndex()}
            <button onClick={prevImage}>&larr;</button>
            <button>&#9208;</button>
            <button onClick={nextImage}>&rarr;</button>
        </div>
    </div>
}