import Image from "astro/components/Image.astro";
import { createEffect, createSignal, onSettled } from "solid-js"

type ImageDisplayProps = {
    images: string[]
}
export function ImageDisplay({images}: ImageDisplayProps) {
    const [pageIndex, setPageIndex] = createSignal<number | null>(null);
    onSettled(() => {
        if (images.length < 1) return;
        setPageIndex(0); 
        setInterval(() => {
            if (pageIndex() == images.length - 1) {
                setPageIndex(0);
            } else {
            setPageIndex(pageIndex => pageIndex + 1);
            }
        }, 5000)
    })
    return <div class="image-viewer section">
        {pageIndex() && <Image src={images[pageIndex()]} />}
        <div class="image-controls">
            {images.map(_ => (
                <span class="image-indicator">&middot;</span>
            ))}
            {pageIndex()}
            <button>&larr;</button>
            <button>&#9208;</button>
            <button>&rarr;</button>
        </div>
    </div>
}